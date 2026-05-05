import { CosServices } from "@/modules/menu/ChangeSchedule/services/api";
import { CTOServices } from "@/modules/menu/CompensatoryTimeOff/services/api";
import { LeaveServices } from "@/modules/menu/Leave/services";
import { MissedLogServices } from "@/modules/menu/MissedLog/services";
import { OfficialBusinessServices } from "@/modules/menu/OfficialBusiness/services/api";
import { OffsetServices } from "@/modules/menu/Offset/services/api";
import { OvertimeServices } from "@/modules/menu/Overtime/services/api";
import { normalizeLeaveName } from "@shared/utils/useLeaveNames";
import { useQuery } from "@tanstack/react-query";

export const useRequestViewDetailsById = (id: number, sourceName?: string) => {
  const normalizedSource = normalizeLeaveName(sourceName);
  return useQuery({
    queryKey: ["request-details", id, normalizedSource],
    queryFn: async () => {
      if (!id || !normalizedSource) return null;

      const apiMap: Record<string, (id: number) => Promise<any>> = {
        "Missed Log": MissedLogServices.getAllMyMissedLogById,
        "Official Business": OfficialBusinessServices.getAllMyOBById,
        Overtime: OvertimeServices.getMyOTById,
        Offset: OffsetServices.getMyOFFById,
        Leave: LeaveServices.getMyLeaveById,
        "Change of Schedule": CosServices.getMyCOSById,
        "Compensatory Time Off": CTOServices.getMyCTOById,
      };

      const apiFunction = apiMap[normalizedSource];

      if (!apiFunction) {
        console.warn(`No API function for source: ${normalizedSource}`);
        return null;
      }

      return await apiFunction(id);
    },
    staleTime: 1000 * 60 * 5,
  });
};
