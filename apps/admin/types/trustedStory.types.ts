export interface TrustedStory {
  _id: string;
  brandId: {
    _id: string;
    name: string;
    slug: string;
    logo?: string;
  } | string;
  customerName: string;
  location?: string;
  quote?: string;
  mediaUrl: string;
  mediaType: "video" | "image";
  displayOrder: number;
  active: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface TrustedStoryFormData {
  brandId: string;
  customerName: string;
  location?: string;
  quote?: string;
  mediaType: "video" | "image";
  displayOrder?: number;
  active?: boolean;
  mediaUrl?: string;
}
