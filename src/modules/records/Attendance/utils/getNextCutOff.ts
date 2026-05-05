import { PaymentFrequencyName } from "@shared/assets/types/Global";
import dayjs from "dayjs";

type SemiMonthlyConfig = {
  firstCutoffEnd: number;
};

interface IDateRange {
  dateFrom: string;
  dateTo: string;
}

export function getNextCutoff(
  range: IDateRange,
  frequency: string,
  direction: "prev" | "next",
  config?: SemiMonthlyConfig
): IDateRange {
  const from = dayjs(range.dateFrom);

  if (frequency === PaymentFrequencyName.SemiMonthly) {
    const cutoff = config?.firstCutoffEnd ?? 15;
    const isFirstHalf = from.date() <= cutoff;

    if (direction === "prev") {
      if (!isFirstHalf) {
        return {
          dateFrom: from.date(1).format("YYYY-MM-DD"),
          dateTo: from.date(cutoff).format("YYYY-MM-DD"),
        };
      } else {
        const prevMonth = from.subtract(1, "month");
        return {
          dateFrom: prevMonth.date(cutoff + 1).format("YYYY-MM-DD"),
          dateTo: prevMonth.endOf("month").format("YYYY-MM-DD"),
        };
      }
    }

    if (direction === "next") {
      if (isFirstHalf) {
        return {
          dateFrom: from.date(cutoff + 1).format("YYYY-MM-DD"),
          dateTo: from.endOf("month").format("YYYY-MM-DD"),
        };
      } else {
        const nextMonth = from.add(1, "month");
        return {
          dateFrom: nextMonth.date(1).format("YYYY-MM-DD"),
          dateTo: nextMonth.date(cutoff).format("YYYY-MM-DD"),
        };
      }
    }
  }

  return range;
}
