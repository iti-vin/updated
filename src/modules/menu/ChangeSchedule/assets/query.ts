import { createModuleQueryKeys } from "@/hooks/queries";
import { Panel } from "@shared/assets/types/Global";

export const cosQueryKeys = createModuleQueryKeys("cos", {
  details: (id: number, type: Panel) => ["cos", "details", id!, type!] as const,
});
