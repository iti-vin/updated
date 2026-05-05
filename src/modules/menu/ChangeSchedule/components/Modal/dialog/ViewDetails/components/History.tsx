import { useChangeOfScheduleStore } from "@/modules/menu/ChangeSchedule/store";
import HistoryItem from "@shared/ui/display/HistoryItem";

export default function History() {
  const { viewItems } = useChangeOfScheduleStore();

  return <HistoryItem editLog={viewItems.editLog!} applicationName="Change of Schedule" />;
}
