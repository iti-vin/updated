import { useOfficialBusinessStore } from "@/modules/menu/OfficialBusiness/store";
import HistoryItem from "@shared/ui/display/HistoryItem";
import { DateTimeUtils } from "@shared/utils/DateTimeUtils";

export default function History() {
  const { singleItem } = useOfficialBusinessStore();

  const dateRange = singleItem.filing.dateRange;

  const dateFiled = DateTimeUtils.toDateRangeHalftMonthWord(dateRange.dateFrom, dateRange.dateTo);

  return <HistoryItem editLog={singleItem.editLog} applicationName="Official Business" dateFiled={dateFiled} />;
}
