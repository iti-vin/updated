import { createModuleQueryKeys } from "@/hooks/queries";
import { Panel } from "@shared/assets/types/Global";

export const obQueryKeys = createModuleQueryKeys("officialBusiness", {
  details: (id: number, type: Panel) => ["officialBusiness", "details", id!, type!] as const,
});
