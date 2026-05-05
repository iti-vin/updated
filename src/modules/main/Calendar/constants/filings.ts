export const sourceFilings: Record<string, string> = {
  OB: "Official Business",
  OT: "Overtime",
  OFF: "Offset",
  ML: "Missed Log",
  DEFAULT: "DEFAULT",
};

export type FilterKey = "RD" | "WS" | "ML" | "LV" | "OT" | "OFF" | "OB" | "COS" | "CTO" | "HD" | "ETR" | "DEFAULT";
