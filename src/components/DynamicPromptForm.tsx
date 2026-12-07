import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Prompt, PromptInputs } from "../types";
import { useEffect } from "react";
import { replacePlaceholders } from "../utils/prompt.utils";

interface Props {
  prompt: Prompt;
  onGenerate: (finalPrompt: string) => void;
}

function createSchema(prompt: Prompt) {
  const shape: Record<string, z.ZodTypeAny> = {};
  prompt.placeholders.forEach((field) => {
    let schema = z.string().trim();
    if (field.required) schema = schema.min(1, `${field.label} is required`);
    if (field.minLength)
      schema = schema.min(field.minLength, `Min ${field.minLength} characters`);
    shape[field.key] = schema;
  });
  return z.object(shape);
}

export function DynamicPromptForm({ prompt, onGenerate }: Props) {
  const schema = createSchema(prompt);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<PromptInputs>({
    resolver: zodResolver(schema),
    mode: "onChange",
  });

  useEffect(() => {
    reset();
  }, [prompt.id, reset]);

  const onSubmit = (data: PromptInputs) => {
    const final = replacePlaceholders(prompt, data);
    onGenerate(final);
  };

  return (
    <div>
      <div className="mb-6">
        <h2 className="text-xl font-semibold">{prompt.title}</h2>
        <p className="text-sm text-muted mt-1">{prompt.description}</p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
        {prompt.placeholders.map((field) => {
          const inputId = `field-${field.key}`;
          return (
            <div key={field.key}>
              <label
                htmlFor={inputId}
                className="block text-sm font-medium mb-1.5"
              >
                {field.label}
                {field.required && <span className="text-red-400 ml-1">*</span>}
              </label>
              <input
                id={inputId}
                {...register(field.key)}
                placeholder={field.example}
                className={`w-full bg-surface border rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-1 ${
                  errors[field.key]
                    ? "border-red-500 focus:ring-red-500"
                    : "border-border focus:ring-accent"
                }`}
              />
              {field.description && (
                <p className="text-xs text-muted mt-1">{field.description}</p>
              )}
              {errors[field.key] && (
                <p className="text-xs text-red-400 mt-1">
                  {errors[field.key]?.message as string}
                </p>
              )}
            </div>
          );
        })}

        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full bg-accent text-black font-medium py-2.5 rounded-lg hover:bg-accent/90 transition disabled:opacity-50"
        >
          {isSubmitting ? "Generating..." : "Generate Prompt"}
        </button>
      </form>
    </div>
  );
}
