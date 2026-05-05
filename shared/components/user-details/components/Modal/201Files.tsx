/**
 * @version    HRDotNet(v.2.0.0)
 * @author     Hersvin Fred De La Cruz Labastida
 */

import { Flex, ScrollArea, Stack } from "@mantine/core";
import { FileAttachment, Modal } from "@shared/components";
import ModalFooterButton from "@shared/ui/modals/footer";
import FileField from "../../ui/FileField";

export default function Update201Files() {
  const handleClose = () => {};
  return (
    <Modal
      opened={false}
      onClose={handleClose}
      header="Update 201 Files"
      footer={<ModalFooterButton handleClose={handleClose} />}>
      <Stack className="w-full h-full">
        <ScrollArea h={650} styles={{ scrollbar: { display: "block" } }}>
          <Flex className="flex flex-col w-full gap-5">
            <FileAttachment />
            <FileField variant="form" label="Resume" name="resume.pdf" onClick={() => {}} onDelete={() => {}} />
          </Flex>
        </ScrollArea>
      </Stack>
    </Modal>
  );
}
