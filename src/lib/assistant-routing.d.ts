export type ProjectLookupRecord = {
  slug: string;
  title: string;
  assistantKeywords?: string[];
};

export function findProjectForQuestion<T extends ProjectLookupRecord>(
  question: string,
  projects: readonly T[]
): T | undefined;

export function projectPath(project: Pick<ProjectLookupRecord, "slug">): string;

export function isCuratedTopic(question: string): boolean;

export function isCodeFlowFollowUp(question: string, previousAnswer?: string): boolean;
