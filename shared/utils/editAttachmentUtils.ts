export type AttachmentInput = File[] | { name?: string; path?: string }[] | string | null | undefined;

export interface AttachmentDiffResult {
  summary: string | null;
  added: string[];
  removed: string[];
  unchanged: string[];
  hasChanges: boolean;
}

export const normalizeAttachmentNames = (value: AttachmentInput): string[] => {
  if (!value) return [];

  if (Array.isArray(value) && value.length > 0 && value[0] instanceof File) {
    return (value as File[]).map((f) => f.name);
  }

  if (Array.isArray(value)) {
    return (value as { name?: string; path?: string }[]).map((f) => f.name ?? f.path ?? String(f));
  }

  if (typeof value === "string") {
    try {
      const parsed = JSON.parse(value);
      if (Array.isArray(parsed)) {
        return parsed.map((f: { name?: string; path?: string }) => f.name ?? f.path ?? String(f));
      }
    } catch {
      return [value];
    }
  }

  return [];
};

export const diffAttachments = (oldValue: AttachmentInput, newValue: AttachmentInput): AttachmentDiffResult => {
  const oldNames = normalizeAttachmentNames(oldValue);
  const newNames = normalizeAttachmentNames(newValue);

  const added = newNames.filter((n) => !oldNames.includes(n));
  const removed = oldNames.filter((n) => !newNames.includes(n));
  const unchanged = newNames.filter((n) => oldNames.includes(n));

  const hasChanges = added.length > 0 || removed.length > 0;

  const formatList = (label: string, files: string[]) =>
    files.length > 0 ? `${label}\n${files.map((f) => `• ${f}`).join("\n")}` : null;

  const sections = [formatList("Added New File:", added), formatList("Removed File:", removed)].filter(Boolean);

  return {
    summary: hasChanges ? `Attachment:\n${sections.join("\n")}` : null,
    added,
    removed,
    unchanged,
    hasChanges,
  };
};
