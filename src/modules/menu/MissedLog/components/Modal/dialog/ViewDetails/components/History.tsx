import { useMissedLogStore } from "@/modules/menu/MissedLog/store/main";
import HistoryItem from "@shared/ui/display/HistoryItem";

export default function History() {
  const { singleItem } = useMissedLogStore();

  return <HistoryItem editLog={singleItem.editLog} applicationName="Missed Log" />;
}
