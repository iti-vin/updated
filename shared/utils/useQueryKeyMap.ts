type PanelKey = "REQUEST" | "REVIEWAL" | "APPROVAL" | "FILINGS";

export const queryKeyMap = (BASE_KEY: string): Record<PanelKey, [string, string]> => ({
  REQUEST: [BASE_KEY, "request"],
  REVIEWAL: [BASE_KEY, "reviewal"],
  APPROVAL: [BASE_KEY, "approval"],
  FILINGS: [BASE_KEY, "filings"],
});
