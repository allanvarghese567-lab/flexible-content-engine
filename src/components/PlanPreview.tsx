interface Props {
  contentTypeId: string;
}

const samplePlan = [
  { week: 1, day: "Mon", title: "I Tested 5 AI Side Hustles So You Don’t Waste Time", format: "List", purpose: "Foundation + Trust" },
  { week: 1, day: "Thu", title: "The AI Side Hustle Nobody Talks About", format: "Story", purpose: "Curiosity + Authority" },
  { week: 2, day: "Mon", title: "How to Make Your First $100 with AI", format: "Explainer", purpose: "Value + SEO" },
  { week: 2, day: "Thu", title: "I Spent $0 and Made Money with This AI Method", format: "Case Study", purpose: "Social Proof" },
];

export function PlanPreview({ contentTypeId }: Props) {
  if (contentTypeId !== "youtube") {
    return (
      <div>
        <h3 className="text-xs font-medium text-muted uppercase tracking-wider mb-3">Plan Preview</h3>
        <p className="text-sm text-muted">No sample plan for this content type yet.</p>
      </div>
    );
  }

  return (
    <div>
      <h3 className="text-xs font-medium text-muted uppercase tracking-wider mb-3">
        Sample Launch Plan
      </h3>
      <div className="space-y-3">
        {samplePlan.map((item, i) => (
          <div key={i} className="border border-border rounded-lg p-3 text-sm">
            <div className="flex justify-between text-xs text-muted mb-1">
              <span>Week {item.week} · {item.day}</span>
              <span>{item.format}</span>
            </div>
            <div className="font-medium leading-snug">{item.title}</div>
            <div className="text-xs text-muted mt-1">{item.purpose}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
