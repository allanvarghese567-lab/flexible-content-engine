interface Props {
  contentTypeId: string;
}

const youtubeSamplePlan = [
  { week: 1, day: "Mon", title: "I Tested 5 AI Side Hustles So You Don’t Waste Time", format: "List", purpose: "Foundation + Trust" },
  { week: 1, day: "Thu", title: "The AI Side Hustle Nobody Talks About", format: "Story", purpose: "Curiosity + Authority" },
  { week: 2, day: "Mon", title: "How to Make Your First $100 with AI (Step-by-Step)", format: "Explainer", purpose: "Value + SEO" },
  { week: 2, day: "Thu", title: "I Spent $0 and Made Money with This AI Method", format: "Case Study", purpose: "Social Proof" },
];

const kdpSamplePlan = [
  { week: 1, day: "Mon", title: "Validate Book Idea & Keywords", format: "Research", purpose: "Foundation" },
  { week: 1, day: "Thu", title: "Complete Full Outline", format: "Planning", purpose: "Structure" },
  { week: 2, day: "Mon", title: "Write Chapters 1–4", format: "Writing", purpose: "Core Content" },
  { week: 2, day: "Thu", title: "Write Chapters 5–8 + Conclusion", format: "Writing", purpose: "Core Content" },
  { week: 3, day: "Mon", title: "Title, Description & Cover Brief", format: "Packaging", purpose: "Conversion" },
  { week: 3, day: "Thu", title: "Upload + 14-Day Launch Plan", format: "Launch", purpose: "Distribution" },
];

export function PlanPreview({ contentTypeId }: Props) {
  const isYoutube = contentTypeId === "youtube";
  const isKdp = contentTypeId === "kdp_book";
  const plan = isYoutube ? youtubeSamplePlan : isKdp ? kdpSamplePlan : [];

  if (plan.length === 0) {
    return (
      <div>
        <h3 className="text-xs font-medium text-muted uppercase tracking-wider mb-3">
          Plan Preview
        </h3>
        <p className="text-sm text-muted">No sample plan for this content type yet.</p>
      </div>
    );
  }

  return (
    <div>
      <h3 className="text-xs font-medium text-muted uppercase tracking-wider mb-3">
        Sample {isYoutube ? "Launch" : "Publishing"} Plan
      </h3>

      <div className="overflow-x-auto rounded-lg border border-border">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-border bg-white/5 text-left text-xs text-muted">
              <th className="px-3 py-2 font-medium">Week</th>
              <th className="px-3 py-2 font-medium">Day</th>
              <th className="px-3 py-2 font-medium">Title</th>
              <th className="px-3 py-2 font-medium">Format</th>
              <th className="px-3 py-2 font-medium">Purpose</th>
            </tr>
          </thead>
          <tbody>
            {plan.map((item, i) => (
              <tr
                key={i}
                className="border-b border-border/60 last:border-0 hover:bg-white/[0.03]"
              >
                <td className="px-3 py-2.5 text-muted">{item.week}</td>
                <td className="px-3 py-2.5 text-muted">{item.day}</td>
                <td className="px-3 py-2.5 font-medium leading-snug">{item.title}</td>
                <td className="px-3 py-2.5">
                  <span className="inline-block rounded px-1.5 py-0.5 text-xs bg-white/10 text-muted">
                    {item.format}
                  </span>
                </td>
                <td className="px-3 py-2.5 text-muted">{item.purpose}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
