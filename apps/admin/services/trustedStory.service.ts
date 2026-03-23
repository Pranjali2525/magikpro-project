import { TrustedStoryFormData } from "@/types/trustedStory.types";

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api";
const API_URL = `${API_BASE_URL}/admin/trusted-stories`;

const getToken = () => {
  return (
    localStorage.getItem("token") ||
    document.cookie.replace(
      /(?:(?:^|.*;\s*)adminToken\s*\=\s*([^;]*).*$)|^.*$/,
      "$1"
    )
  );
};

const parseJsonResponse = async (response: Response) => {
  const contentType = response.headers.get("content-type") || "";

  if (contentType.includes("application/json")) {
    return response.json();
  }

  const rawBody = await response.text();
  const shortBody = rawBody.slice(0, 120).replace(/\s+/g, " ").trim();
  throw new Error(
    `Trusted stories API returned non-JSON (${response.status}) from ${response.url}. ` +
      `Response starts with: ${shortBody || "<empty>"}`
  );
};

const requestJson = async (url: string, init?: RequestInit) => {
  try {
    const response = await fetch(url, init);
    return parseJsonResponse(response);
  } catch (error) {
    if (error instanceof TypeError) {
      throw new Error(
        `Trusted stories API is unreachable at ${url}. Check API server and network.`
      );
    }
    throw error;
  }
};

export const trustedStoryService = {
  getStories: async (brandId: string) => {
    return requestJson(`${API_URL}?brandId=${brandId}`, {
      headers: {
        Authorization: `Bearer ${getToken()}`,
        Accept: "application/json",
      },
    });
  },

  createStory: async (data: FormData) => {
    return requestJson(API_URL, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${getToken()}`,
        Accept: "application/json",
      },
      body: data,
    });
  },

  updateStory: async (id: string, data: FormData) => {
    return requestJson(`${API_URL}/${id}`, {
      method: "PUT",
      headers: {
        Authorization: `Bearer ${getToken()}`,
        Accept: "application/json",
      },
      body: data,
    });
  },

  deleteStory: async (id: string) => {
    return requestJson(`${API_URL}/${id}`, {
      method: "DELETE",
      headers: {
        Authorization: `Bearer ${getToken()}`,
        Accept: "application/json",
      },
    });
  },

  buildPayload: (data: TrustedStoryFormData, file: File | null) => {
    const payload = new FormData();
    payload.append("brandId", data.brandId);
    payload.append("customerName", data.customerName);
    payload.append("location", data.location || "");
    payload.append("quote", data.quote || "");
    payload.append("mediaType", data.mediaType);
    payload.append("displayOrder", String(data.displayOrder ?? 0));
    payload.append("active", String(data.active ?? true));

    const mediaUrl = (data.mediaUrl || "").trim();
    if (mediaUrl) {
      payload.append("mediaUrl", mediaUrl);
    }

    if (file && data.mediaType === "image") {
      payload.append("media", file);
    }

    return payload;
  },
};
