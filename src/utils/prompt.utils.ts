import { Prompt, PromptInputs } from "../types";

/**
 * Replaces all [PLACEHOLDER] markers in a prompt with user-provided values.
 */
export function replacePlaceholders(prompt: Prompt, inputs: PromptInputs): string {
  let result = prompt.prompt;

  Object.entries(inputs).forEach(([key, value]) => {
    result = result.replaceAll(`[${key}]`, value.trim());
  });

  return result;
}

/**
 * Checks if all required placeholders have been filled.
 */
export function areRequiredPlaceholdersFilled(
  prompt: Prompt,
  inputs: PromptInputs
): boolean {
  return prompt.placeholders
    .filter((p) => p.required)
    .every((p) => {
      const value = inputs[p.key];
      return value !== undefined && value.trim().length > 0;
    });
}
