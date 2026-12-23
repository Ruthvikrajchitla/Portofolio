import { SkillGroupName, SkillItem } from "@/types/portfolio";

export const SKILL_GROUPS: SkillGroupName[] = [
  "CS Foundations & Languages",
  "Mobile & Databases",
  "Web & Extensions",
  "AI, Agents & Automation",
];

export const SKILLS: SkillItem[] = [
  {
    name: "Java",
    group: "CS Foundations & Languages",
    level: "Basic to Medium",
    linkedProjectSlugs: ["polytechnic-manager", "tower-of-hanoi"],
  },
  {
    name: "C++",
    group: "CS Foundations & Languages",
    level: "Basic to Medium",
    linkedProjectSlugs: ["tower-of-hanoi"],
  },
  {
    name: "SQL",
    group: "CS Foundations & Languages",
    level: "Basic to Medium",
    linkedProjectSlugs: ["polytechnic-manager"],
  },
  {
    name: "DSA",
    group: "CS Foundations & Languages",
    level: "Basic to Medium",
    linkedProjectSlugs: ["tower-of-hanoi"],
  },
  {
    name: "Android Studio",
    group: "Mobile & Databases",
    level: "Working knowledge",
    linkedProjectSlugs: ["polytechnic-manager", "tower-of-hanoi"],
  },
  {
    name: "Firebase",
    group: "Mobile & Databases",
    level: "Working knowledge",
    linkedProjectSlugs: ["polytechnic-manager"],
  },
  {
    name: "Google Play Store",
    group: "Mobile & Databases",
    level: "Comfortable",
    linkedProjectSlugs: ["polytechnic-manager", "tower-of-hanoi"],
  },
  {
    name: "HTML & CSS",
    group: "Web & Extensions",
    level: "Comfortable",
    linkedProjectSlugs: ["heaven-on-earth", "humynex-studio", "docs-ai"],
  },
  {
    name: "Browser Extensions",
    group: "Web & Extensions",
    level: "Working knowledge",
    linkedProjectSlugs: ["docs-ai"],
  },
  {
    name: "Domains & Hosting",
    group: "Web & Extensions",
    level: "Comfortable",
    linkedProjectSlugs: ["heaven-on-earth", "humynex-studio", "docs-ai"],
  },
  {
    name: "UI Design",
    group: "Web & Extensions",
    level: "Working knowledge",
    linkedProjectSlugs: ["heaven-on-earth", "humynex-studio", "docs-ai"],
  },
  {
    name: "AI-Assisted Building",
    group: "AI, Agents & Automation",
    level: "Comfortable",
    linkedProjectSlugs: [
      "polytechnic-manager",
      "heaven-on-earth",
      "docs-ai",
      "humynex-studio",
      "tower-of-hanoi",
    ],
  },
  {
    name: "n8n Workflows",
    group: "AI, Agents & Automation",
    level: "Working knowledge",
    linkedProjectSlugs: [],
  },
  {
    name: "AI Agents & Multi-Agent Loops",
    group: "AI, Agents & Automation",
    level: "Exploring",
    linkedProjectSlugs: [],
  },
];

export const LEARNING_NOW: string[] = [
  "Multi-agent loop orchestration",
  "Deeper DSA & problem solving in C++ / Java",
  "Game development workflows with AI",
];
