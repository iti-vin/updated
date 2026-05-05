import { useOvertimeStore } from "@/modules/menu/Overtime/store";
import HistoryItem from "@shared/ui/display/HistoryItem";
import { DateTimeUtils } from "@shared/utils/DateTimeUtils";

export default function History() {
  const { singleItem } = useOvertimeStore();

  return (
    <HistoryItem
      editLog={singleItem.editLog!}
      applicationName="Overtime"
      dateFiled={DateTimeUtils.dateDefaultToHalfMonthWord(singleItem.filing.dateFiled)}
    />
  );
}
