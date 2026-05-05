import { useAttendanceStore } from "@/modules/records/Attendance/store";
import { ScrollArea, Stack } from "@mantine/core";
import { Modal } from "@shared/components";
import AttendanceList from "./components/AttendanceList";
import AttendanceDetails from "./components/AttendanceDetails";
import DetailsContainer from "../ui/DetailsContainer";
import { MODAL_TYPE } from "../../constant";
import { useAttendanceFields } from "../../hooks/useAttendanceField";

interface Props {
  onLoading: () => void;
  isLoading: boolean;
}
export default function ViewDetailsModal({ onLoading, isLoading }: Props) {
  const { setOpenDialog, openDialog } = useAttendanceStore();
  const { workDate } = useAttendanceFields();

  return (
    <Modal
      header={`Attendance: ${workDate}`}
      opened={openDialog === MODAL_TYPE.VIEW_DETAILS}
      onClose={() => setOpenDialog("")}
      onLoading={onLoading}
      isLoading={isLoading}>
      <ScrollArea className="h-full pb-4" type="never">
        <Stack className="gap-4 ">
          <DetailsContainer label="Attendance Details">
            <AttendanceDetails />
          </DetailsContainer>
          <DetailsContainer label="List of Current Applications">
            <AttendanceList />
          </DetailsContainer>
        </Stack>
      </ScrollArea>
    </Modal>
  );
}
