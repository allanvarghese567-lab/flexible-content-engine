import { Prompt } from "../../types";

export const kdpPrompts: Prompt[] = [
  {
    id: "kdp_niche_validator",
    contentTypeId: "kdp_book",
    title: "PROMPT 1 / NICHE VALIDATOR",
    description: "Scores a book idea on demand, competition, and monetization potential",
    stage: "Idea Validation",
    isSystem: true,
    placeholders: [
      {
        key: "BOOK IDEA",
        label: "Book Idea / Niche",
        required: true,
        type: "string",
        example: "AI side hustles for beginners",
        minLength: 5,
        description: "The core topic or niche of the book",
      },
    ],
    prompt: `I want to publish a KDP book about: [BOOK IDEA]. Before I invest time writing it, score how worth pursuing it really is.

Rate it on 5 factors, 1 to 10, with a short reason for each:
1. Market demand: search volume, trend direction, and evergreen potential.
2. Competition level: are the top books beatable or heavily entrenched?
3. Monetization ceiling: typical royalty range, series potential, and upsell opportunities.
4. Audience clarity: is there a specific reader avatar who will buy this?
5. Production difficulty for a solo AI-assisted author.

Then give me a total out of 50, a one-line verdict on whether to write it, the single biggest risk, and one underserved angle a new book could realistically own.`,
  },
  {
    id: "kdp_competitor_analysis",
    contentTypeId: "kdp_book",
    title: "PROMPT 2 / COMPETITOR ANALYSIS",
    description: "Reverse engineers top competing books to find content gaps",
    stage: "Idea Validation",
    isSystem: true,
    placeholders: [
      {
        key: "BOOK TITLE OR ASIN",
        label: "Competitor Book Title or ASIN",
        required: true,
        type: "string",
        example: "The 4-Hour Workweek",
        minLength: 3,
      },
    ],
    prompt: `Analyze this KDP / Amazon book: [BOOK TITLE OR ASIN]

Reverse engineer exactly why it performs well so I can build a sharper competitor. Be specific.

Cover:
- Structure: chapter count, average chapter length, and overall flow from introduction to conclusion.
- Positioning: who it targets and what unique promise it makes.
- Title & subtitle formula: what emotional triggers and keywords are used.
- Description style: how the sales page is written and what objections it handles.
- Content gaps: what readers still want that this book does not fully deliver.

Finish by naming one clear angle or format a new book could own within 90 days of publishing.`,
  },
  {
    id: "kdp_book_outline",
    contentTypeId: "kdp_book",
    title: "PROMPT 3 / BOOK OUTLINE",
    description: "Creates a detailed chapter-by-chapter outline",
    stage: "Outline",
    isSystem: true,
    placeholders: [
      {
        key: "BOOK TOPIC",
        label: "Book Topic",
        required: true,
        type: "string",
        example: "Building passive income with AI tools",
        minLength: 5,
      },
      {
        key: "TARGET READER",
        label: "Target Reader",
        required: true,
        type: "string",
        example: "Beginners who want practical AI income methods",
        minLength: 5,
      },
    ],
    prompt: `Create a complete book outline for a KDP book on: [BOOK TOPIC]
Target reader: [TARGET READER]

Requirements:
- 8 to 12 chapters
- Each chapter must have a clear title and 3–5 bullet points of what it covers
- Include an Introduction and a Conclusion
- Make the flow logical and progressive (beginner → advanced)
- End with a short note on a possible series expansion

Deliver the outline in a clean, scannable format.`,
  },
  {
    id: "kdp_title_generator",
    contentTypeId: "kdp_book",
    title: "PROMPT 4 / TITLE GENERATOR",
    description: "Produces high-converting book titles and subtitles",
    stage: "Packaging",
    isSystem: true,
    placeholders: [
      {
        key: "BOOK CONCEPT",
        label: "Book Concept",
        required: true,
        type: "string",
        example: "A practical guide to making money with AI tools",
        minLength: 8,
      },
    ],
    prompt: `Write 10 high-converting KDP book titles + subtitles for this concept: [BOOK CONCEPT]

Rules:
- Mix of benefit-driven, curiosity, and authority styles
- Each title 3–8 words, subtitle 6–12 words
- At least 3 titles must include a number
- Avoid generic phrases like "The Ultimate Guide" unless heavily differentiated

Then pick the single strongest title + subtitle combination and explain in one sentence why it will convert better than the others.`,
  },
  {
    id: "kdp_chapter_writer",
    contentTypeId: "kdp_book",
    title: "PROMPT 5 / CHAPTER WRITER",
    description: "Writes a complete, readable chapter",
    stage: "Writing",
    isSystem: true,
    placeholders: [
      {
        key: "CHAPTER TITLE",
        label: "Chapter Title",
        required: true,
        type: "string",
        example: "How to Validate an AI Side Hustle in 7 Days",
        minLength: 5,
      },
      {
        key: "CHAPTER SUMMARY",
        label: "Chapter Summary / Key Points",
        required: true,
        type: "string",
        example: "Cover validation steps, tools to use, and common mistakes",
        minLength: 10,
      },
    ],
    prompt: `Write a complete chapter for a KDP book.

Chapter Title: [CHAPTER TITLE]
Key points to cover: [CHAPTER SUMMARY]

Requirements:
- 1,200–1,800 words
- Clear, practical, and easy to read
- Use short paragraphs and subheadings where helpful
- Include at least one actionable framework or step-by-step section
- End with a short transition into the next chapter

Write in a confident but accessible tone. No fluff.`,
  },
  {
    id: "kdp_book_description",
    contentTypeId: "kdp_book",
    title: "PROMPT 6 / BOOK DESCRIPTION",
    description: "Writes a high-converting Amazon book description",
    stage: "Packaging",
    isSystem: true,
    placeholders: [
      {
        key: "BOOK TITLE",
        label: "Book Title",
        required: true,
        type: "string",
        example: "AI Income Systems",
        minLength: 3,
      },
      {
        key: "MAIN BENEFIT",
        label: "Main Benefit",
        required: true,
        type: "string",
        example: "Build real income streams using AI tools without technical skills",
        minLength: 10,
      },
    ],
    prompt: `Write a high-converting Amazon KDP book description for:
Title: [BOOK TITLE]
Main benefit: [MAIN BENEFIT]

Structure:
1. Strong opening hook (1–2 sentences)
2. Clear promise / transformation
3. Bullet points of what the reader will learn or get
4. Soft social proof or authority angle
5. Strong closing call to action

Use simple HTML formatting that works on Amazon (bold, line breaks, lists). Keep it scannable and benefit-focused.`,
  },
  {
    id: "kdp_cover_brief",
    contentTypeId: "kdp_book",
    title: "PROMPT 7 / COVER BRIEF",
    description: "Creates a precise cover design brief",
    stage: "Packaging",
    isSystem: true,
    placeholders: [
      {
        key: "BOOK TITLE",
        label: "Book Title",
        required: true,
        type: "string",
        example: "AI Income Systems",
        minLength: 3,
      },
      {
        key: "SUBTITLE",
        label: "Subtitle",
        required: true,
        type: "string",
        example: "Practical Ways to Build Income with Artificial Intelligence",
        minLength: 5,
      },
    ],
    prompt: `Create a complete cover design brief for a KDP book.

Title: [BOOK TITLE]
Subtitle: [SUBTITLE]

Include:
- Overall style direction (modern, minimal, bold, etc.)
- Color palette suggestion (2–3 colors with hex if possible)
- Primary visual element or concept
- Typography guidance (title vs subtitle hierarchy)
- Mood / emotion the cover should trigger
- What to avoid (common amateur mistakes)

Write it so a designer can execute without further questions.`,
  },
  {
    id: "kdp_keyword_research",
    contentTypeId: "kdp_book",
    title: "PROMPT 8 / KEYWORD RESEARCH",
    description: "Finds backend keywords and category opportunities",
    stage: "Packaging",
    isSystem: true,
    placeholders: [
      {
        key: "BOOK TOPIC",
        label: "Book Topic",
        required: true,
        type: "string",
        example: "AI side hustles",
        minLength: 3,
      },
    ],
    prompt: `Generate a keyword and category research report for a KDP book about: [BOOK TOPIC]

Provide:
1. 7 strong backend keywords (exact phrases)
2. 5 long-tail keyword phrases with lower competition
3. 3 recommended Amazon categories (be as specific as possible)
4. 2–3 underserved keyword angles a new book could target

Keep everything practical and ready to paste into KDP.`,
  },
  {
    id: "kdp_series_planner",
    contentTypeId: "kdp_book",
    title: "PROMPT 9 / SERIES PLANNER",
    description: "Plans a multi-book series roadmap",
    stage: "Outline",
    isSystem: true,
    placeholders: [
      {
        key: "CORE TOPIC",
        label: "Core Series Topic",
        required: true,
        type: "string",
        example: "AI-powered income systems",
        minLength: 5,
      },
    ],
    prompt: `Create a series plan for KDP books around: [CORE TOPIC]

Requirements:
- Propose a 4–6 book series
- Give each book a working title and one-sentence premise
- Show the logical progression for the reader
- Suggest which book should be published first and why
- Note any lead magnet or free companion idea that could support the series

Keep it realistic for a solo AI-assisted author.`,
  },
  {
    id: "kdp_launch_plan",
    contentTypeId: "kdp_book",
    title: "PROMPT 10 / LAUNCH PLAN",
    description: "Builds a 14-day launch strategy",
    stage: "Launch",
    isSystem: true,
    placeholders: [
      {
        key: "BOOK TITLE",
        label: "Book Title",
        required: true,
        type: "string",
        example: "AI Income Systems",
        minLength: 3,
      },
    ],
    prompt: `Create a practical 14-day launch plan for the KDP book: [BOOK TITLE]

Include:
- Pre-launch actions (days -3 to 0)
- Launch week daily actions
- Post-launch momentum actions
- Review generation strategy
- Simple promotion ideas that do not require a big audience

Make it realistic for a first-time or low-profile author using AI tools.`,
  },
];
