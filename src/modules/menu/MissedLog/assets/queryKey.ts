import { createModuleQueryKeys } from "@/hooks/queries";
import { Panel } from "@shared/assets/types/Global";

export const mlQueryKeys = createModuleQueryKeys("missedLog", {
    details: (id: number, type: Panel) => ["missedLog", "details", id!, type!] as const
});
