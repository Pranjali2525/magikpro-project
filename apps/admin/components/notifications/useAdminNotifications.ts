"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { orderService } from "../../services/order.service";
import { leadService } from "../../services/lead.service";
import { productService } from "../../services/product.service";
import { promoServices } from "../../services/promo.service";
import { brandService } from "../../services/brand.service";
import type { Order } from "../../types/order.types";
import type { Lead } from "../../types/lead.types";
import type { Product } from "../../types/product.types";
import type { Announcement, PromoCode } from "../../types/promo.types";
import type { AdminNotification } from "./types";

const POLL_INTERVAL_MS = 15000;
const MAX_NOTIFICATIONS = 20;
const STORAGE_KEY = "admin-notifications-v2";
const DISMISSED_STORAGE_KEY = "admin-notifications-dismissed-v1";
const NOTIFICATION_TTL_MS = 5 * 24 * 60 * 60 * 1000;
const CLEANUP_INTERVAL_MS = 60 * 1000;
const FOLLOW_UP_DUE_WINDOW_MS = 24 * 60 * 60 * 1000;
const PROMO_EXPIRY_WINDOW_MS = 48 * 60 * 60 * 1000;
const STOCK_REMINDER_INTERVAL_MS = 8 * 60 * 60 * 1000;
const extractReviewSignal = (notificationId: string): { productId: any; count: number } | null => {
  const match = /^review-(.+?)-(\d+)$/.exec(notificationId);
  if (!match) return null;

  return {
    productId: match[1],
    count: Number(match[2]) || 0
  };
};

type BrandLite = {
  _id: string;
  name: string;
};

type AnnouncementWithBrand = Announcement & {
  brandName?: string;
};

const isWithinNotificationTTL = (createdAt: string) => {
  const createdTime = new Date(createdAt).getTime();
  if (Number.isNaN(createdTime)) return false;
  return Date.now() - createdTime <= NOTIFICATION_TTL_MS;
};

const pruneExpiredNotifications = (items: AdminNotification[]) => {
  return items
    .filter((item) => isWithinNotificationTTL(item.createdAt))
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
    .slice(0, MAX_NOTIFICATIONS);
};

const extractStockProductId = (notificationId: string): string | null => {
  const match = /^stock-(.+?)(?:-reminder-\d+)?$/.exec(notificationId);
  return match?.[1] || null;
};

const loadStoredNotifications = (): AdminNotification[] => {
  if (typeof window === "undefined") {
    return [];
  }

  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];

    const parsed = JSON.parse(raw) as AdminNotification[];
    if (!Array.isArray(parsed)) return [];

    const normalized = parsed
      .filter(
        (item) =>
          item &&
          typeof item.id === "string" &&
          typeof item.createdAt === "string" &&
          typeof item.title === "string" &&
          typeof item.message === "string" &&
          typeof item.link === "string"
      );

    // As requested: remove the latest order notification for now.
    const latestOrderIndex = normalized
      .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
      .findIndex((item) => item.type === "order");
    if (latestOrderIndex === -1) {
      return pruneExpiredNotifications(normalized);
    }

    return pruneExpiredNotifications(normalized.filter((_, index) => index !== latestOrderIndex));
  } catch {
    return [];
  }
};

const loadDismissedNotificationIds = (): Set<string> => {
  if (typeof window === "undefined") {
    return new Set();
  }

  try {
    const raw = localStorage.getItem(DISMISSED_STORAGE_KEY);
    if (!raw) return new Set();

    const parsed = JSON.parse(raw) as string[];
    if (!Array.isArray(parsed)) return new Set();

    return new Set(parsed.filter((item) => typeof item === "string"));
  } catch {
    return new Set();
  }
};

export function useAdminNotifications() {
  const [dismissedNotificationIds, setDismissedNotificationIds] = useState<Set<string>>(
    loadDismissedNotificationIds
  );
  const dismissedNotificationIdsRef = useRef<Set<string>>(dismissedNotificationIds);
  const [notifications, setNotifications] = useState<AdminNotification[]>(() => {
    return loadStoredNotifications().filter((notification) => !dismissedNotificationIds.has(notification.id));
  });
  const initialNotificationsRef = useRef<AdminNotification[]>(notifications);
  const hasCompletedInitialSyncRef = useRef(false);
  const knownOrderIdsRef = useRef<Set<string>>(new Set());
  const knownLeadIdsRef = useRef<Set<string>>(new Set());
  const knownOutOfStockReminderAtRef = useRef<Map<string, number>>(new Map());
  const knownFollowUpAlertKeysRef = useRef<Set<string>>(new Set());
  const knownPromoAlertKeysRef = useRef<Set<string>>(new Set());
  const knownAnnouncementAlertKeysRef = useRef<Set<string>>(new Set());
  const knownProductReviewCountRef = useRef<Map<string, number>>(new Map());

  useEffect(() => {
    for (const notification of initialNotificationsRef.current) {
      if (notification.id.startsWith("order-")) {
        knownOrderIdsRef.current.add(notification.id.replace("order-", ""));
      }
      if (notification.id.startsWith("lead-")) {
        knownLeadIdsRef.current.add(notification.id.replace("lead-", ""));
      }
      if (notification.id.startsWith("stock-")) {
        const productId = extractStockProductId(notification.id);
        const createdAt = new Date(notification.createdAt).getTime();
        if (productId && !Number.isNaN(createdAt)) {
          const previous = knownOutOfStockReminderAtRef.current.get(productId) || 0;
          if (createdAt > previous) {
            knownOutOfStockReminderAtRef.current.set(productId, createdAt);
          }
        }
      }
      if (notification.id.startsWith("followup-")) {
        knownFollowUpAlertKeysRef.current.add(notification.id);
      }
      if (notification.id.startsWith("promo-")) {
        knownPromoAlertKeysRef.current.add(notification.id);
      }
      if (notification.id.startsWith("announcement-")) {
        knownAnnouncementAlertKeysRef.current.add(notification.id);
      }
      if (notification.id.startsWith("review-")) {
        const signal = extractReviewSignal(notification.id);
        if (signal) {
          const previous = knownProductReviewCountRef.current.get(signal.productId) || 0;
          if (signal.count > previous) {
            knownProductReviewCountRef.current.set(signal.productId, signal.count);
          }
        }
      }
    }

  }, []);

  useEffect(() => {
    const persisted = pruneExpiredNotifications(notifications).filter(
      (notification) => !dismissedNotificationIdsRef.current.has(notification.id)
    );
    localStorage.setItem(STORAGE_KEY, JSON.stringify(persisted));
  }, [notifications]);

  useEffect(() => {
    dismissedNotificationIdsRef.current = dismissedNotificationIds;
    localStorage.setItem(
      DISMISSED_STORAGE_KEY,
      JSON.stringify(Array.from(dismissedNotificationIdsRef.current))
    );
  }, [dismissedNotificationIds]);

  const mergeNotifications = useCallback((incoming: AdminNotification[]) => {
    if (incoming.length === 0) return;

    setNotifications((prev) => {
      const dismissed = dismissedNotificationIdsRef.current;
      const filteredIncoming = incoming.filter((notification) => !dismissed.has(notification.id));
      if (filteredIncoming.length === 0) {
        return prev;
      }

      const deduped = new Map<string, AdminNotification>();

      // Keep latest copy by id and preserve read state for already-seen notifications.
      for (const notification of [...filteredIncoming, ...prev]) {
        if (dismissed.has(notification.id)) {
          continue;
        }

        const existing = deduped.get(notification.id);
        if (!existing) {
          deduped.set(notification.id, notification);
          continue;
        }

        const keepReadState = existing.read || notification.read;
        const latest =
          new Date(notification.createdAt).getTime() > new Date(existing.createdAt).getTime()
            ? notification
            : existing;

        deduped.set(notification.id, { ...latest, read: keepReadState });
      }

      const merged = Array.from(deduped.values())
        .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());

      return pruneExpiredNotifications(merged);
    });
  }, []);

  const mapOrderNotification = useCallback((order: Order): AdminNotification => {
    const customerName = order.customer?.name || "Customer";

    return {
      id: `order-${order._id}`,
      type: "order",
      title: "New order received",
      message: `${customerName} placed order ${order.orderNumber}`,
      createdAt: order.createdAt,
      read: false,
      link: "/orders"
    };
  }, []);

  const mapLeadNotification = useCallback((lead: Lead): AdminNotification => {
    return {
      id: `lead-${lead._id}`,
      type: "lead",
      title: "New lead captured",
      message: `${lead.name} submitted a ${lead.type} enquiry`,
      createdAt: lead.createdAt,
      read: false,
      link: "/leads"
    };
  }, []);

  const mapOutOfStockNotification = useCallback((product: Product, reminderAt: number): AdminNotification => {
    return {
      id: `stock-${product._id}-reminder-${reminderAt}`,
      type: "stock",
      title: "Product out of stock",
      message: `${product.name} is now out of stock`,
      createdAt: new Date(reminderAt).toISOString(),
      read: false,
      link: "/products"
    };
  }, []);

  const mapFollowUpNotification = useCallback((lead: Lead, isOverdue: boolean): AdminNotification => {
    const followUpDate = lead.nextFollowUp ? new Date(lead.nextFollowUp) : new Date();
    const dateLabel = followUpDate.toLocaleString();

    return {
      id: `followup-${isOverdue ? "overdue" : "due"}-${lead._id}-${lead.nextFollowUp || followUpDate.toISOString()}`,
      type: "followup",
      title: isOverdue ? "Lead follow-up overdue" : "Lead follow-up due soon",
      message: `${lead.name} follow-up ${isOverdue ? "was due" : "is due"} at ${dateLabel}`,
      createdAt: new Date().toISOString(),
      read: false,
      link: "/leads"
    };
  }, []);

  const mapPromoExpiryNotification = useCallback((promo: PromoCode): AdminNotification => {
    return {
      id: `promo-expiry-${promo._id}-${promo.endDate}`,
      type: "promo",
      title: "Promo expiring soon",
      message: `Promo code ${promo.code} will expire soon`,
      createdAt: promo.endDate,
      read: false,
      link: "/promotions"
    };
  }, []);

  const mapPromoUsageNotification = useCallback(
    (promo: PromoCode, isExhausted: boolean): AdminNotification => {
      return {
        id: `promo-${isExhausted ? "usage-full" : "usage-near"}-${promo._id}`,
        type: "promo",
        title: isExhausted ? "Promo usage limit reached" : "Promo usage limit near",
        message: isExhausted
          ? `Promo code ${promo.code} reached its usage limit`
          : `Promo code ${promo.code} is near usage limit (${promo.usedCount}/${promo.usageLimit})`,
        createdAt: new Date().toISOString(),
        read: false,
        link: "/promotions"
      };
    },
    []
  );

  const mapAnnouncementScheduleNotification = useCallback(
    (announcement: AnnouncementWithBrand): AdminNotification => {
      return {
        id: `announcement-start-${announcement._id}-${announcement.startDate || ""}`,
        type: "announcement",
        title: "Announcement scheduled",
        message: `${announcement.brandName || "A brand"} announcement is scheduled to start soon`,
        createdAt: announcement.startDate || new Date().toISOString(),
        read: false,
        link: "/promotions"
      };
    },
    []
  );

  const mapAnnouncementStateNotification = useCallback(
    (announcement: AnnouncementWithBrand, state: "ended" | "inactive"):
      AdminNotification => {
      if (state === "ended") {
        return {
          id: `announcement-end-${announcement._id}-${announcement.endDate || ""}`,
          type: "announcement",
          title: "Announcement ended",
          message: `${announcement.brandName || "A brand"} announcement end date has passed`,
          createdAt: announcement.endDate || new Date().toISOString(),
          read: false,
          link: "/promotions"
        };
      }

      return {
        id: `announcement-inactive-${announcement._id}`,
        type: "announcement",
        title: "Announcement inactive",
        message: `${announcement.brandName || "A brand"} announcement is in schedule but currently inactive`,
        createdAt: new Date().toISOString(),
        read: false,
        link: "/promotions"
      };
    },
    []
  );

  const mapReviewNotification = useCallback((product: Product, currentCount: number, delta: number): AdminNotification => {
    return {
      id: `review-${product._id}-${currentCount}`,
      type: "review",
      title: "New product review",
      message:
        delta > 1
          ? `${product.name} received ${delta} new reviews`
          : `${product.name} received a new review`,
      createdAt: new Date().toISOString(),
      read: false,
      link: "/products"
    };
  }, []);

  const syncNotifications = useCallback(async () => {
    try {
      const [ordersResult, leadsResult, productsResult, promosResult, brandsResult] = await Promise.allSettled([
        orderService.getOrders({ page: 1, limit: 8 }),
        leadService.getLeads({ page: 1, limit: 50 }),
        productService.getProducts(undefined, undefined, undefined),
        promoServices.getPromos({ page: 1, limit: 50 }),
        brandService.getBrands()
      ]);

      const ordersResponse = ordersResult.status === "fulfilled" ? ordersResult.value : null;
      const leadsResponse = leadsResult.status === "fulfilled" ? leadsResult.value : null;
      const productsResponse = productsResult.status === "fulfilled" ? productsResult.value : null;
      const promosResponse = promosResult.status === "fulfilled" ? promosResult.value : null;
      const brandsResponse = brandsResult.status === "fulfilled" ? brandsResult.value : null;

      const orders: Order[] = ordersResponse?.success ? ordersResponse.orders || [] : [];
      const leads: Lead[] = leadsResponse?.success ? leadsResponse.leads || [] : [];
      const products: Product[] = productsResponse?.success ? productsResponse.products || [] : [];
      const promos: PromoCode[] = promosResponse?.success ? promosResponse.promos || [] : [];
      const brands: BrandLite[] = brandsResponse?.success ? brandsResponse.brands || [] : [];

      let announcements: AnnouncementWithBrand[] = [];
      if (brands.length > 0) {
        const announcementResults = await Promise.allSettled(
          brands.map((brand) => promoServices.getAnnouncements(brand._id))
        );

        announcements = announcementResults.flatMap((result, index) => {
          if (result.status !== "fulfilled" || !result.value?.success) {
            return [];
          }

          const brandName = brands[index]?.name;
          const list: Announcement[] = result.value.announcements || [];
          return list.map((item) => ({ ...item, brandName }));
        });
      }

      const newOrderNotifications: AdminNotification[] = [];
      const newLeadNotifications: AdminNotification[] = [];
      const stockNotifications: AdminNotification[] = [];
      const followUpNotifications: AdminNotification[] = [];
      const promoNotifications: AdminNotification[] = [];
      const announcementNotifications: AdminNotification[] = [];
      const reviewNotifications: AdminNotification[] = [];
      const now = Date.now();

      for (const order of orders) {
        if (!knownOrderIdsRef.current.has(order._id)) {
          knownOrderIdsRef.current.add(order._id);
          if (hasCompletedInitialSyncRef.current) {
            newOrderNotifications.push(mapOrderNotification(order));
          }
        }
      }

      for (const lead of leads) {
        if (lead.status === "new" && !knownLeadIdsRef.current.has(lead._id)) {
          knownLeadIdsRef.current.add(lead._id);
          if (hasCompletedInitialSyncRef.current) {
            newLeadNotifications.push(mapLeadNotification(lead));
          }
        }
      }

      const currentOutOfStockReminderAt = new Map<string, number>();
      for (const product of products) {
        if (product.stock <= 0) {
          const lastReminderAt = knownOutOfStockReminderAtRef.current.get(product._id) || 0;

          if (!hasCompletedInitialSyncRef.current) {
            currentOutOfStockReminderAt.set(product._id, lastReminderAt || now);
            continue;
          }

          if (lastReminderAt === 0 || now - lastReminderAt >= STOCK_REMINDER_INTERVAL_MS) {
            stockNotifications.push(mapOutOfStockNotification(product, now));
            currentOutOfStockReminderAt.set(product._id, now);
          } else {
            currentOutOfStockReminderAt.set(product._id, lastReminderAt);
          }
        }
      }
      knownOutOfStockReminderAtRef.current = currentOutOfStockReminderAt;

      const currentFollowUpAlertKeys = new Set<string>();
      for (const lead of leads) {
        if (!lead.nextFollowUp) continue;
        if (lead.status === "converted" || lead.status === "lost") continue;

        const followUpTime = new Date(lead.nextFollowUp).getTime();
        if (Number.isNaN(followUpTime)) continue;

        const diffMs = followUpTime - now;
        const isOverdue = diffMs < 0;
        const isDueSoon = !isOverdue && diffMs <= FOLLOW_UP_DUE_WINDOW_MS;
        if (!isOverdue && !isDueSoon) continue;

        const id = `followup-${isOverdue ? "overdue" : "due"}-${lead._id}-${lead.nextFollowUp}`;
        currentFollowUpAlertKeys.add(id);

        if (!knownFollowUpAlertKeysRef.current.has(id) && hasCompletedInitialSyncRef.current) {
          followUpNotifications.push(mapFollowUpNotification(lead, isOverdue));
        }
      }
      knownFollowUpAlertKeysRef.current = currentFollowUpAlertKeys;

      const currentPromoAlertKeys = new Set<string>();
      for (const promo of promos) {
        if (promo.status === "active") {
          const endTime = new Date(promo.endDate).getTime();
          if (!Number.isNaN(endTime)) {
            const expiryDiff = endTime - now;
            if (expiryDiff > 0 && expiryDiff <= PROMO_EXPIRY_WINDOW_MS) {
              const expiryId = `promo-expiry-${promo._id}-${promo.endDate}`;
              currentPromoAlertKeys.add(expiryId);
              if (!knownPromoAlertKeysRef.current.has(expiryId) && hasCompletedInitialSyncRef.current) {
                promoNotifications.push(mapPromoExpiryNotification(promo));
              }
            }
          }
        }

        if (promo.usageLimit && promo.usageLimit > 0) {
          const ratio = promo.usedCount / promo.usageLimit;
          if (promo.usedCount >= promo.usageLimit) {
            const fullId = `promo-usage-full-${promo._id}`;
            currentPromoAlertKeys.add(fullId);
            if (!knownPromoAlertKeysRef.current.has(fullId) && hasCompletedInitialSyncRef.current) {
              promoNotifications.push(mapPromoUsageNotification(promo, true));
            }
          } else if (ratio >= 0.9) {
            const nearId = `promo-usage-near-${promo._id}`;
            currentPromoAlertKeys.add(nearId);
            if (!knownPromoAlertKeysRef.current.has(nearId) && hasCompletedInitialSyncRef.current) {
              promoNotifications.push(mapPromoUsageNotification(promo, false));
            }
          }
        }
      }
      knownPromoAlertKeysRef.current = currentPromoAlertKeys;

      const currentAnnouncementAlertKeys = new Set<string>();
      for (const announcement of announcements) {
        const startTime = announcement.startDate ? new Date(announcement.startDate).getTime() : NaN;
        const endTime = announcement.endDate ? new Date(announcement.endDate).getTime() : NaN;

        if (!Number.isNaN(startTime)) {
          const startDiff = startTime - now;
          if (startDiff > 0 && startDiff <= FOLLOW_UP_DUE_WINDOW_MS) {
            const startId = `announcement-start-${announcement._id}-${announcement.startDate || ""}`;
            currentAnnouncementAlertKeys.add(startId);
            if (!knownAnnouncementAlertKeysRef.current.has(startId) && hasCompletedInitialSyncRef.current) {
              announcementNotifications.push(mapAnnouncementScheduleNotification(announcement));
            }
          }
        }

        if (!Number.isNaN(endTime) && endTime < now) {
          const endedId = `announcement-end-${announcement._id}-${announcement.endDate || ""}`;
          currentAnnouncementAlertKeys.add(endedId);
          if (!knownAnnouncementAlertKeysRef.current.has(endedId) && hasCompletedInitialSyncRef.current) {
            announcementNotifications.push(mapAnnouncementStateNotification(announcement, "ended"));
          }
        }

        const isInScheduleWindow =
          (!Number.isNaN(startTime) ? startTime <= now : true) &&
          (!Number.isNaN(endTime) ? endTime >= now : true);

        if (isInScheduleWindow && !announcement.isActive) {
          const inactiveId = `announcement-inactive-${announcement._id}`;
          currentAnnouncementAlertKeys.add(inactiveId);
          if (
            !knownAnnouncementAlertKeysRef.current.has(inactiveId) &&
            hasCompletedInitialSyncRef.current
          ) {
            announcementNotifications.push(mapAnnouncementStateNotification(announcement, "inactive"));
          }
        }
      }
      knownAnnouncementAlertKeysRef.current = currentAnnouncementAlertKeys;

      for (const product of products) {
        const currentCount = Number((product as Product & { reviewCount?: number }).reviewCount || 0);
        if (currentCount < 0) continue;

        const previousCount = knownProductReviewCountRef.current.get(product._id);
        if (previousCount === undefined) {
          knownProductReviewCountRef.current.set(product._id, currentCount);
          continue;
        }

        if (currentCount > previousCount) {
          const delta = currentCount - previousCount;
          if (hasCompletedInitialSyncRef.current) {
            reviewNotifications.push(mapReviewNotification(product, currentCount, delta));
          }
          knownProductReviewCountRef.current.set(product._id, currentCount);
        }
      }

      const incoming = [
        ...newOrderNotifications,
        ...newLeadNotifications,
        ...stockNotifications,
        ...followUpNotifications,
        ...promoNotifications,
        ...announcementNotifications,
        ...reviewNotifications
      ].sort(
        (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
      );

      mergeNotifications(incoming);

      // First sync builds baseline only; from next sync onwards, only real new events are added.
      hasCompletedInitialSyncRef.current = true;
    } catch {
      // Silent fail keeps the navbar stable even if notification APIs are temporarily down.
    }
  }, [
    mapAnnouncementScheduleNotification,
    mapAnnouncementStateNotification,
    mapFollowUpNotification,
    mapLeadNotification,
    mapOrderNotification,
    mapOutOfStockNotification,
    mapPromoExpiryNotification,
    mapPromoUsageNotification,
    mapReviewNotification,
    mergeNotifications
  ]);

  useEffect(() => {
    const initialTimer = window.setTimeout(() => {
      void syncNotifications();
    }, 0);

    const intervalId = window.setInterval(syncNotifications, POLL_INTERVAL_MS);
    const cleanupIntervalId = window.setInterval(() => {
      setNotifications((prev) => pruneExpiredNotifications(prev));
    }, CLEANUP_INTERVAL_MS);

    return () => {
      window.clearTimeout(initialTimer);
      window.clearInterval(intervalId);
      window.clearInterval(cleanupIntervalId);
    };
  }, [syncNotifications]);

  const unreadCount = useMemo(
    () => notifications.filter((notification) => !notification.read).length,
    [notifications]
  );

  const markAllAsRead = useCallback(() => {
    setNotifications((prev) => prev.map((notification) => ({ ...notification, read: true })));
  }, []);

  const markAsRead = useCallback((id: string) => {
    setNotifications((prev) =>
      prev.map((notification) =>
        notification.id === id ? { ...notification, read: true } : notification
      )
    );
  }, []);

  const dismissNotification = useCallback((id: string) => {
    setDismissedNotificationIds((prev) => {
      if (prev.has(id)) {
        return prev;
      }

      const next = new Set(prev);
      next.add(id);
      return next;
    });

    setNotifications((prev) => prev.filter((notification) => notification.id !== id));
  }, []);

  return {
    notifications,
    unreadCount,
    markAllAsRead,
    markAsRead,
    dismissNotification
  };
}
