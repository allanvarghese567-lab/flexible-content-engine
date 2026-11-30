import { ContentTypeConfig } from "../../types";
import { youtubeContentType } from "./youtube";
import { kdpBookContentType } from "./kdp_book";

export const systemContentTypes: ContentTypeConfig[] = [
  youtubeContentType,
  kdpBookContentType,
];

export function getContentTypeConfig(id: string): ContentTypeConfig | undefined {
  return systemContentTypes.find((ct) => ct.id === id);
}

export function getAllContentTypes(): ContentTypeConfig[] {
  return systemContentTypes;
}
