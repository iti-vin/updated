import { createModuleQueryKeys } from "@/hooks/queries";
import { Panel } from "@shared/assets/types/Global";

export const offQueryKeys = createModuleQueryKeys("offset", {
  details: (id: number, type: Panel) => ["offset", "details", id!, type!] as const,
});
