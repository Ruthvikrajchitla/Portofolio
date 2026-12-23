import { LabExperiment, StoryDraft } from "@/types/portfolio";

export const LAB_EXPERIMENTS: LabExperiment[] = [
  {
    id: "lab-ai-agents",
    title: "AI Agents & Multi-Agent Loop Orchestration",
    badge: "Exploring",
    domain: "AI Systems · Orchestration",
    summary:
      "Experimenting with multi-agent task loops—where specialized agent steps plan, execute, verify outputs, and iterate on complex workflows.",
    hardProblem:
      "Core focus: keeping agent loops deterministic, bounded, and verifiable when chaining multiple tool calls.",
  },
  {
    id: "lab-game-ai",
    title: "Game Development with AI & Spatial Concepts",
    badge: "Exploring",
    domain: "Games · Interactive",
    summary:
      "Exploring game mechanics, puzzle design, and experimental concepts like Phone-Only AR Laser Tag alongside building playable prototypes with AI.",
    hardProblem:
      "Core focus: translating fast AI-assisted prototypes into responsive, fun gameplay loops.",
  },
];

export const STORY_DRAFT: StoryDraft = {
  id: "reverse-crime-thriller",
  title: "Reverse Crime Thriller (Working Draft)",
  genre: "Creative Writing · Fiction",
  status: "Writing in progress",
  teaser:
    "An investigation told backward from the final piece of evidence—where every step toward the beginning makes the motive harder to justify.",
  note: "Plot outline and twist kept private offline.",
};
