export type AdminNotificationType =
  | "order"
  | "lead"
  | "stock"
  | "followup"
  | "promo"
  | "announcement"
  | "review";

export interface AdminNotification {
  id: string;
  type: AdminNotificationType;
  title: string;
  message: string;
  createdAt: string;
  read: boolean;
  link: string;
}
