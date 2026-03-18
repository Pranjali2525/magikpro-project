"use client";

import { useEffect, useRef, useState } from "react";
import {
  Bell,
  Megaphone,
  PackageX,
  Percent,
  Star,
  ShoppingCart,
  X,
  UserRound,
  UserRoundCheck
} from "lucide-react";
import { useRouter } from "next/navigation";
import { useAdminNotifications } from "./useAdminNotifications";
import { formatRelativeTime } from "./utils";
import type { AdminNotificationType } from "./types";

export default function NotificationBell() {
  const router = useRouter();
  const [isOpen, setIsOpen] = useState(false);
  const [, setRelativeTick] = useState(0);
  const wrapperRef = useRef<HTMLDivElement>(null);
  const { notifications, unreadCount, markAllAsRead, markAsRead, dismissNotification } = useAdminNotifications();

  useEffect(() => {
    const interval = window.setInterval(() => {
      setRelativeTick((prev) => prev + 1);
    }, 60000);

    return () => window.clearInterval(interval);
  }, []);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (wrapperRef.current && !wrapperRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleOpenToggle = () => {
    const next = !isOpen;
    setIsOpen(next);
    if (next && unreadCount > 0) {
      markAllAsRead();
    }
  };

  const handleNotificationClick = (id: string, link: string) => {
    markAsRead(id);
    setIsOpen(false);
    router.push(link);
  };

  const handleNotificationDismiss = (event: React.MouseEvent<HTMLButtonElement>, id: string) => {
    event.stopPropagation();
    dismissNotification(id);
  };

  const handleNotificationKeyDown = (
    event: React.KeyboardEvent<HTMLDivElement>,
    id: string,
    link: string
  ) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      handleNotificationClick(id, link);
    }
  };

  const getTypeIcon = (type: AdminNotificationType) => {
    switch (type) {
      case "order":
        return <ShoppingCart className="w-4 h-4 text-blue-600" />;
      case "lead":
        return <UserRound className="w-4 h-4 text-emerald-600" />;
      case "stock":
        return <PackageX className="w-4 h-4 text-rose-600" />;
      case "followup":
        return <UserRoundCheck className="w-4 h-4 text-amber-600" />;
      case "promo":
        return <Percent className="w-4 h-4 text-violet-600" />;
      case "announcement":
        return <Megaphone className="w-4 h-4 text-cyan-600" />;
      case "review":
        return <Star className="w-4 h-4 text-amber-600" />;
      default:
        return <Bell className="w-4 h-4 text-gray-600" />;
    }
  };

  const getTypeLabel = (type: AdminNotificationType) => {
    switch (type) {
      case "order":
        return "Order";
      case "lead":
        return "Lead";
      case "stock":
        return "Stock";
      case "followup":
        return "Follow-up";
      case "promo":
        return "Promo";
      case "announcement":
        return "Announcement";
      case "review":
        return "Review";
      default:
        return "Alert";
    }
  };

  const getTypeColor = (type: AdminNotificationType) => {
    switch (type) {
      case "order":
        return {
          iconBg: "bg-blue-100",
          badge: "bg-blue-100 text-blue-700"
        };
      case "lead":
        return {
          iconBg: "bg-emerald-100",
          badge: "bg-emerald-100 text-emerald-700"
        };
      case "stock":
        return {
          iconBg: "bg-rose-100",
          badge: "bg-rose-100 text-rose-700"
        };
      case "followup":
        return {
          iconBg: "bg-amber-100",
          badge: "bg-amber-100 text-amber-700"
        };
      case "promo":
        return {
          iconBg: "bg-violet-100",
          badge: "bg-violet-100 text-violet-700"
        };
      case "announcement":
        return {
          iconBg: "bg-cyan-100",
          badge: "bg-cyan-100 text-cyan-700"
        };
      case "review":
        return {
          iconBg: "bg-amber-100",
          badge: "bg-amber-100 text-amber-700"
        };
      default:
        return {
          iconBg: "bg-gray-100",
          badge: "bg-gray-100 text-gray-700"
        };
    }
  };

  return (
    <div className="relative" ref={wrapperRef}>
      <button
        onClick={handleOpenToggle}
        className={`relative p-2.5 rounded-xl border transition-all duration-200 cursor-pointer ${
          isOpen
            ? "bg-blue-50 border-blue-200 text-blue-600 shadow-sm"
            : "bg-white border-gray-200 text-gray-600 hover:bg-gray-50 hover:border-gray-300"
        }`}
        aria-label="Open notifications"
      >
        <Bell className="w-5 h-5" />
        {unreadCount > 0 && (
          <span className="absolute -top-1 -right-1 min-w-5 h-5 px-1 bg-red-500 text-white text-[10px] font-semibold rounded-full ring-2 ring-white shadow-sm inline-flex items-center justify-center leading-none">
            {unreadCount > 9 ? "9+" : unreadCount}
          </span>
        )}
      </button>

      {isOpen && (
        <div className="absolute right-0 mt-2 w-120 max-w-[calc(100vw-1rem)] bg-white rounded-2xl shadow-xl border border-gray-100 z-50 overflow-hidden">
          <div className="px-4 py-3 bg-linear-to-r from-blue-50 to-indigo-50 border-b border-gray-100 flex items-center justify-between">
            <div>
              <h3 className="text-sm font-semibold text-gray-800">Notifications</h3>
              <p className="text-xs text-gray-500 mt-0.5">Auto updates every few seconds</p>
            </div>

            <div>
              {unreadCount > 0 ? (
                <span className="text-xs bg-blue-600 text-white px-2.5 py-1 rounded-full font-medium">
                  {unreadCount} new
                </span>
              ) : (
                <span className="inline-flex items-center gap-2 text-sm text-gray-600 font-semibold">
                  <span>Live</span>
                  <span className="relative inline-flex h-3 w-3">
                    <span className="absolute inline-flex h-full w-full rounded-full bg-red-500 opacity-75 animate-ping" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-red-500" />
                  </span>
                </span>
              )}
            </div>
          </div>

          <div className="max-h-96 overflow-y-auto bg-white">
            {notifications.length === 0 ? (
              <div className="px-6 py-10 text-center">
                <div className="w-12 h-12 mx-auto rounded-full bg-gray-100 flex items-center justify-center mb-3">
                  <Bell className="w-5 h-5 text-gray-400" />
                </div>
                <p className="text-sm font-medium text-gray-600">No notifications yet</p>
                <p className="text-xs text-gray-400 mt-1">New leads and orders will appear here in real time.</p>
              </div>
            ) : (
              notifications.map((notification) => {
                const typeColor = getTypeColor(notification.type);

                return (
                  <div
                    key={notification.id}
                    role="button"
                    tabIndex={0}
                    onClick={() => handleNotificationClick(notification.id, notification.link)}
                    onKeyDown={(event) => handleNotificationKeyDown(event, notification.id, notification.link)}
                    className={`group relative w-full text-left px-4 py-3.5 border-b border-gray-50 hover:bg-gray-100 transition-colors cursor-pointer outline-none focus-visible:ring-2 focus-visible:ring-blue-500/40 ${
                      !notification.read ? "bg-blue-50/40" : ""
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      <div className={`mt-0.5 w-8 h-8 rounded-lg flex items-center justify-center ${
                        typeColor.iconBg
                      }`}>
                        {getTypeIcon(notification.type)}
                      </div>

                      <div className="flex-1 min-w-0 pr-10">
                        <div className="flex items-start justify-between gap-2">
                          <div className="flex items-center gap-2 min-w-0">
                            <p className="text-sm font-semibold text-gray-700 truncate">{notification.title}</p>
                            <span className={`text-[10px] px-1.5 py-0.5 rounded-full font-medium shrink-0 ${
                              typeColor.badge
                            }`}>
                              {getTypeLabel(notification.type)}
                            </span>
                          </div>
                          <p className="text-xs text-gray-400 whitespace-nowrap shrink-0">{formatRelativeTime(notification.createdAt)}</p>
                        </div>
                        <p className="text-xs text-gray-500 mt-1 line-clamp-2">{notification.message}</p>
                      </div>

                      <button
                        type="button"
                        onClick={(event) => handleNotificationDismiss(event, notification.id)}
                        className="absolute top-1/2 -translate-y-1/2 right-2 w-5 h-5 inline-flex items-center justify-center text-gray-400 opacity-0 pointer-events-none group-hover:opacity-100 group-hover:pointer-events-auto group-focus-within:opacity-100 group-focus-within:pointer-events-auto hover:text-rose-600 transition-all"
                        aria-label="Dismiss notification"
                        title="Dismiss"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>
      )}
    </div>
  );
}
