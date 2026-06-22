export type BlockType = "analysis" | "full" | "compact" | "checklist" | "command" | string;

export interface EditorialPolicy {
  sourceOfTruth: string;
  humanReviewRequired: boolean;
  noAutomaticJudgeName: boolean;
  sensitiveDataMinimization: boolean;
  jurisprudencePolicy: string;
}

export interface Revision {
  version: string;
  status: string;
  updatedAt: string;
  reviewer?: string;
  notes?: string;
}

export interface PromptBlock {
  id: string;
  title: string;
  type: BlockType;
  text: string;
  chars?: number;
  updatedAt?: string;
  custom?: boolean;
}

export interface Chapter {
  id: string;
  title: string;
  module: string;
  tag?: string;
  desc?: string;
  blocks: PromptBlock[];
  riskLabel?: string;
  riskKey?: "base" | "medium" | "high" | "critical" | string;
  tags?: string[];
  revision?: Revision;
  order?: number;
  area?: string;
  actType?: string | null;
}

export interface LibraryStructure {
  module: string;
  chapters: string[];
}

export interface AuditSummary {
  chapters?: number;
  blocks?: number;
  [key: string]: unknown;
}

export interface PromptLibrary {
  version: string;
  generatedAt: string;
  productName: string;
  sourceVersion?: string;
  editorialPolicy?: EditorialPolicy;
  features: string[];
  structure?: LibraryStructure[];
  auditSummary?: AuditSummary;
  chapters: Chapter[];
}

export interface ValidationResult {
  valid: boolean;
  errors: string[];
}

export interface BuiltPrompt {
  chapter: Chapter;
  block: PromptBlock;
  baseChapter: Chapter;
  text: string;
}

export interface DraftChange {
  id: string;
  createdAt: string;
  createdBy: string;
  target: "chapter_metadata" | "block";
  chapterId: string;
  blockId?: string;
  oldValue: unknown;
  newValue: unknown;
  status: "draft" | "approved" | "discarded";
}

export interface ImportComparison {
  currentVersion: string;
  importedVersion: string;
  currentChapters: number;
  importedChapters: number;
  currentBlocks: number;
  importedBlocks: number;
  addedChapterIds: string[];
  removedChapterIds: string[];
  changedChapterIds: string[];
}

export interface ImportCandidate {
  id: string;
  createdAt: string;
  filename: string;
  checksum: string;
  valid: boolean;
  validationErrors: string[];
  comparison?: ImportComparison;
}

export interface SnapshotResult {
  id: string;
  createdAt: string;
  checksum: string;
  directory: string;
  libraryPath: string;
  reportPath: string;
}
