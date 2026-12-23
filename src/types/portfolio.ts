export type ProjectCategory = "Android" | "Web" | "Extension";

export type ProjectStatus = "Play Store" | "Live Domain" | "Live";

export interface ProjectItem {
  slug: string;
  indexLabel: string;
  title: string;
  theme: string;
  featured?: boolean;
  category: ProjectCategory;
  status: ProjectStatus;
  summary: string;
  role: string;
  tags: string[];
  skillsUsed: string[];
  liveUrl: string;
  liveLabel: string;
  visualKind: "polytechnic" | "heavenonearth" | "docsai" | "humynex" | "hanoi";
}

export type SkillLevel =
  | "Basic to Medium"
  | "Working knowledge"
  | "Comfortable"
  | "Exploring";

export type SkillGroupName =
  | "CS Foundations & Languages"
  | "Mobile & Databases"
  | "Web & Extensions"
  | "AI, Agents & Automation";

export interface SkillItem {
  name: string;
  group: SkillGroupName;
  level: SkillLevel;
  linkedProjectSlugs: string[];
}

export interface JourneyEntry {
  id: string;
  date: string;
  title: string;
  kind: string;
  description: string;
  linkLabel?: string;
  linkHref?: string;
}

export interface AchievementItem {
  id: string;
  title: string;
  issuer: string;
  date: string;
  whyItMatters: string;
  verifyUrl?: string;
  credentialSummary: string;
}

export interface LabExperiment {
  id: string;
  title: string;
  badge: string;
  domain: string;
  summary: string;
  hardProblem: string;
}

export interface StoryDraft {
  id: string;
  title: string;
  genre: string;
  status: string;
  teaser: string;
  note: string;
}
