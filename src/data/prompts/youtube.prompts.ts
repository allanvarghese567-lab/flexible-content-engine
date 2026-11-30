import { Prompt } from "../../types";

export const youtubePrompts: Prompt[] = [
  {
    id: "niche_score",
    contentTypeId: "youtube",
    title: "PROMPT 1 / NICHE SCORE",
    description: "Scores a niche idea on estimated RPM, competition & ideas before you start",
    stage: "Niche Validation",
    isSystem: true,
    placeholders: [
      {
        key: "NICHE",
        label: "Niche",
        required: true,
        type: "string",
        example: "faceless personal finance",
        minLength: 3,
        description: "The specific niche you want to evaluate",
      },
    ],
    prompt: `I want to start a faceless YouTube channel in the niche: [NICHE]. Before I invest any time or money, score how worth pursuing it really is.
Rate it on 5 factors, 1 to 10, with a short reason for each:
1. Monetization ceiling: CPM range, sponsor categories, affiliate potential.
2. Audience size & search demand: is there enough steady volume for 2 to 3 videos a week?
3. Competition: are the top channels beatable or locked in?
4. Longevity: evergreen or trend dependent?
5. Production difficulty for a solo faceless creator.
Then give me a total out of 50, a one line verdict on whether to enter, the single biggest risk of building here, and one underserved angle a new channel could realistically own within 6 months of consistent posting.`,
  },
  {
    id: "competitor_dna",
    contentTypeId: "youtube",
    title: "PROMPT 2 / COMPETITOR DNA",
    description: "Reverse engineers a top channel's formula so you can build a better version",
    stage: "Competitor Research",
    isSystem: true,
    placeholders: [
      {
        key: "CHANNEL NAME / URL",
        label: "Channel Name or URL",
        required: true,
        type: "string",
        example: "https://www.youtube.com/@MrBeast",
        minLength: 3,
      },
    ],
    prompt: `Analyze this YouTube channel: [CHANNEL NAME / URL]
Reverse engineer exactly why it works so I can build a sharper competitor. Be specific, not surface level.
Content format: average video length, the structure from open to close, pacing, and whether production stays consistent or varies.
Title formula: study the top 10 videos by views and find the exact repeating pattern. What emotional trigger, what format, and what words keep showing up.
Thumbnail strategy: color palette, faces vs objects, text overlay style, the dominant emotion, and how consistent the visual brand is.
Finish by naming one clear content gap: a topic, angle, or format this audience wants but is not getting. That gap is my entry point. Deliver it all as a structured channel DNA report.`,
  },
  // Add remaining 8 prompts following the same pattern...
];
