import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";

const schema = z.object({
  name: z.string().min(2, "Name is required"),
  description: z.string().min(5, "Description is required"),
  pricing: z.string().min(2, "Pricing info is required"),
  url: z.string().url("Must be a valid URL").optional().or(z.literal("")),
});

type FormValues = z.infer<typeof schema>;

interface Props {
  isOpen: boolean;
  onClose: () => void;
  onAdd: (tool: FormValues) => void;
}

export function AddToolModal({ isOpen, onClose, onAdd }: Props) {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      name: "",
      description: "",
      pricing: "Free",
      url: "",
    },
  });

  if (!isOpen) return null;

  const onSubmit = (data: FormValues) => {
    onAdd(data);
    reset();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60">
      <div className="bg-surface border border-border rounded-xl w-full max-w-md mx-4 shadow-xl">
        <div className="flex items-center justify-between px-5 py-4 border-b border-border">
          <h2 className="font-semibold">Add New Tool</h2>
          <button onClick={onClose} className="text-muted hover:text-white text-lg">
            ✕
          </button>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="p-5 space-y-4">
          <div>
            <label className="block text-sm font-medium mb-1">Name *</label>
            <input
              {...register("name")}
              placeholder="e.g. Notion"
              className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-accent"
            />
            {errors.name && (
              <p className="text-xs text-red-400 mt-1">{errors.name.message}</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">Description *</label>
            <input
              {...register("description")}
              placeholder="What is this tool used for?"
              className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-accent"
            />
            {errors.description && (
              <p className="text-xs text-red-400 mt-1">{errors.description.message}</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">Pricing *</label>
            <input
              {...register("pricing")}
              placeholder="Free / Free tier / Paid"
              className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-accent"
            />
            {errors.pricing && (
              <p className="text-xs text-red-400 mt-1">{errors.pricing.message}</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">URL (optional)</label>
            <input
              {...register("url")}
              placeholder="https://..."
              className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-accent"
            />
            {errors.url && (
              <p className="text-xs text-red-400 mt-1">{errors.url.message}</p>
            )}
          </div>

          <div className="flex justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-sm border border-border rounded-lg hover:bg-white/5"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              className="px-4 py-2 text-sm bg-accent text-black font-medium rounded-lg hover:bg-accent/90 disabled:opacity-50"
            >
              {isSubmitting ? "Adding..." : "Add Tool"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
