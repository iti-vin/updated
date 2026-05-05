import { useCTOStore } from "@/modules/menu/CompensatoryTimeOff/store";
import HistoryItem from "@shared/ui/display/HistoryItem";

export default function History() {
  const { singleItem } = useCTOStore();
  return <HistoryItem editLog={singleItem.editLog!} applicationName="CTO" />;
}
