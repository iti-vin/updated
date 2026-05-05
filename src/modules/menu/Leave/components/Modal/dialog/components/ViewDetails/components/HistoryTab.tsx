import useLeaveStore from "@/modules/menu/Leave/store/LeaveStore";
import HistoryItem from "@shared/ui/display/HistoryItem";
export default function HistoryTab() {
  const { singleItem } = useLeaveStore();

  return <HistoryItem editLog={singleItem.editLog!} applicationName="Leave" />;
}
