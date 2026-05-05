import { Modal } from "@shared/components";
import { Box, Flex, Stack } from "@mantine/core";
import IncomingEvents from "../../../assets/images/eventsIncoming.svg";
import { MODAL_TYPE } from "../../../constants";
import { useDashboardStore } from "../../../store";

export default function AnouncementModal() {
  const { openDialog, setOpenDialog } = useDashboardStore();
  return (
    <Modal
      header="Events and Holiday Announcement"
      opened={openDialog === MODAL_TYPE.EVENTS}
      onClose={() => setOpenDialog("")}>
      <Stack className="justify-center h-[750px] items">
        <Flex className=" justify-center h-full">
          <Box className="w-2/3 mt-8">
            <img src={IncomingEvents} alt="" />
          </Box>
        </Flex>
      </Stack>
    </Modal>
  );
}
