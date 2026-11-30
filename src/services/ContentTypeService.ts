import { ContentTypeConfig, Prompt, ContentPlan, PlanType } from "../types";
import { getAllContentTypes, getContentTypeConfig } from "../config/contentTypes";
import { youtubePrompts } from "../data/prompts/youtube.prompts";

export class ContentTypeService {
  getAllContentTypes(): ContentTypeConfig[] {
    return getAllContentTypes();
  }

  getContentType(id: string): ContentTypeConfig | undefined {
    return getContentTypeConfig(id);
  }

  getPromptsForContentType(contentTypeId: string): Prompt[] {
    // In a real app this would come from a repository
    if (contentTypeId === "youtube") {
      return youtubePrompts;
    }
    return [];
  }

  getPlanTypes(contentTypeId: string): PlanType[] {
    const config = this.getContentType(contentTypeId);
    return config?.planTypes || [];
  }

  getChecklist(contentTypeId: string) {
    const config = this.getContentType(contentTypeId);
    return config?.checklist || [];
  }

  replacePlaceholders(prompt: Prompt, inputs: Record<string, string>): string {
    let result = prompt.prompt;
    Object.entries(inputs).forEach(([key, value]) => {
      result = result.replaceAll(`[${key}]`, value.trim());
    });
    return result;
  }
}
