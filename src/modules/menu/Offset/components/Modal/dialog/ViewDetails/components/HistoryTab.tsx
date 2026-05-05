import { useOffsetStore } from "@/modules/menu/Offset/store";
import HistoryItem from "@shared/ui/display/HistoryItem";
import { DateTimeUtils } from "@shared/utils/DateTimeUtils";

export default function History() {
  const { singleItem } = useOffsetStore();

  return (
    <HistoryItem
      editLog={singleItem.editLog!}
      applicationName="Offset"
      dateFiled={DateTimeUtils.dateDefaultToHalfMonthWord(singleItem.filing.dateFiled)}
    />
  );
}
