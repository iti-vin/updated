import { DateTimeUtils } from "@shared/utils/DateTimeUtils";
import { useMemo } from "react";

export const useCurrentMonthRange = () => {
  const range = useMemo(() => {
    const date = new Date();

    const firstDay = new Date(date.getFullYear(), date.getMonth(), 1);
    const lastDay = new Date(date.getFullYear(), date.getMonth() + 1, 0);

    return {
      first: DateTimeUtils.getIsoDateWithBackSlash(firstDay.toDateString()),
      last: DateTimeUtils.getIsoDateWithBackSlash(lastDay.toDateString()),
    };
  }, []);

  return range;
};
