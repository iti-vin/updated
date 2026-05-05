import { createModuleQueryKeys } from "@/hooks/queries";

export const processTkQueryKeys = createModuleQueryKeys("processTimekeeping", {
  details: (id: number) => ["processTk", "details", id!] as const,
});
