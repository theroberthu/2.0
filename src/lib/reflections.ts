/**
 * Reflections: short personal pieces that sit alongside the research.
 *
 * These are first-person notes, not evidence. Anything that makes a claim about
 * a platform or a market belongs in a blog post or on /ai-commerce-2027.
 *
 * Newest first. `published` is fixed at first publication. When adding or
 * editing a piece, the sitemap follows these dates automatically.
 */
export type Reflection = {
  slug: string
  /** Page H1 and card title. */
  title: string
  /** Small label above the title. */
  period: string
  /** Card text on /reflections. */
  summary: string
  /** Search and social description. */
  description: string
  published: string
  updated: string
  readingMinutes: number
  paragraphs: string[]
}

export const REFLECTIONS_TITLE = 'Reflections'
export const REFLECTIONS_DEK =
  'A more personal companion to the research: what I am learning, what I am still unsure about, and the questions I want to keep asking.'

export const REFLECTIONS: Reflection[] = [
  {
    slug: '2026-better-questions-about-ai',
    title: '2026: Learning to Ask Better Questions About AI',
    period: 'Looking back at 2026',
    summary:
      'A convincing answer is not the same as a verified one. What 2026 taught me about evidence, context, and asking better questions.',
    description:
      'A personal look back at 2026: what I learned about AI answers, evidence, context and uncertainty, and how I am approaching 2027.',
    published: '2026-12-22',
    updated: '2026-12-22',
    readingMinutes: 2,
    paragraphs: [
      'At the beginning of 2026, I was intrigued by browser-based AI agents but unsure whether I had the foundation to use them well. That tension stayed with me throughout the year. I became less interested in treating each new capability as an answer and more interested in asking what it could reliably help me do.',
      'One thing became clear: a convincing answer is not the same as a verified one. AI can make an idea sound complete before the evidence is complete. I learned to pay closer attention to what is known, what is inferred, and what still needs to be checked.',
      'That applies to recommendations as much as it does to summaries. A mention is not necessarily an endorsement, and a snapshot is not the whole picture. The useful question is not only "What did the model say?" but also "What supports it, and what might change the answer?"',
      'Context matters, too. An AI system can only work with the context it has. A summary or handoff can make work easier to continue, but it can also flatten uncertainty or make a proposed step sound completed. Carrying the right context forward, and checking the result, remains a human responsibility.',
      "I also spent time thinking about the questions I was asking. It is easy to assume that a problem I understand personally is one everyone else shares. AI can help frame possibilities, but it cannot turn that assumption into evidence. Better questions have to leave room for other people's needs and for answers that challenge the original idea.",
      "In writing about AI and commerce, I kept coming back to a few simple questions: What changed? Who is affected? What might someone do differently? I wanted to bring a calm, curious voice to those questions rather than force certainty where it didn't exist.",
      "Looking ahead to 2027, I don't have a final answer to the question I started with in January. I do have a better way to approach it: be specific about the question, pay attention to the evidence, keep track of uncertainty, and be willing to revise. The most useful thing AI gave me this year wasn't a shortcut around judgment. It was more reason to practice it.",
    ],
  },
]
