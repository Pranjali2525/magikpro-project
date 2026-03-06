export interface Announcement {
  _id: string;
  message: string;
  link?: string;
  backgroundColor: string;
  textColor: string;
  isMarquee: boolean;
}

export interface AnnouncementResponse {
  success: boolean;
  announcements: Announcement[];
}