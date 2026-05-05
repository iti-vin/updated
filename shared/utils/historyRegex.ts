export const parseEditedReasonLines = (reason: string): string[] => {
  if (!reason) return [];

  const attachmentMatch = reason.match(/,\s*([A-Z][a-zA-Z]+,\s[A-Za-z\s]+modified the attachment)$/);

  const attachmentEntry = attachmentMatch?.[1].trim() ?? null;
  const baseReason = attachmentEntry ? reason.slice(0, reason.lastIndexOf(attachmentMatch![0])).trim() : reason;

  const fieldLines = baseReason
    .split(/,\s*(?=[A-Za-z][A-Za-z\s.]*:\s*(?:from\s+"|Added\s+"|Removed\s+"))/)
    .map((line) => line.trim())
    .filter(Boolean);

  return attachmentEntry ? [...fieldLines, attachmentEntry] : fieldLines;
};
