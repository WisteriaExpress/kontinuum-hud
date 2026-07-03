export type CanonStatus = "canon" | "working" | "candidate" | "inspiration" | "deprecated";
export type ReportLevel = "info" | "warning" | "critical" | "unknown";
export type EpisodeStatus = "available" | "metadata-only" | "locked";
export type CharacterType = "person" | "robot" | "system" | "animal";

export interface Episode {
  id: string;
  number: number;
  title: string;
  knowledgeLayer: string;
  summary: string;
  status: EpisodeStatus;
  mysteryTrace: string;
  sections: Record<string, string>;
  relatedCharacters: string[];
  relatedCanon: string[];
  relatedLocations: string[];
  relatedGallery: string[];
}

export interface Character {
  id: string;
  name: string;
  type: CharacterType;
  canonStatus: CanonStatus;
  role: string;
  shortDescription: string;
  hudStatus: { unit: string; role: string; status: string; note: string };
  canonRules: string[];
  quotes: string[];
  relatedEpisodes: string[];
  relatedCanon: string[];
  image: string;
}

export interface BugReport {
  id: string;
  createdAt: string;
  status: "new" | "triage" | "accepted" | "needs-info" | "in-progress" | "fixed" | "rejected" | "duplicate" | "archived";
  priority: "low" | "medium" | "high" | "critical";
  category: string;
  title: string;
  description: string;
  location: { route: string; module?: string; relatedId?: string };
  reporter: { name?: string; contact?: string };
  context: { appVersion: string; browser?: string; screenSize?: string; userAgent?: string };
  canonRisk: boolean;
  attachments: string[];
  hudResponse: { received: boolean; message: string };
}

export interface OperatorNote {
  id: string;
  createdAt: string;
  updatedAt?: string;
  entityType: "episode" | "character" | "canon" | "general";
  entityId: string;
  entityTitle: string;
  category: "observation" | "canon" | "todo" | "question" | "piza";
  title: string;
  body: string;
  tags: string[];
  pinned: boolean;
}
