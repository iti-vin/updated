import { useState } from "react";
import { Flex, ScrollArea, Select, Stack } from "@mantine/core";
import { FileAttachment, Modal } from "@shared/components";
import { IconChevronDown } from "@tabler/icons-react";
import FileField from "../../ui/FileField";
import ModalFooterButton from "@shared/ui/modals/footer";

export default function UpdateOtherFiles() {
  const [selectedDocument, setSelectedDocument] = useState<string>("");
  const handleClose = () => {};
  return (
    <Modal
      opened={false}
      onClose={handleClose}
      header="Update Other Files"
      footer={<ModalFooterButton handleClose={handleClose} />}>
      <Stack className="w-full h-full">
        <ScrollArea h={650} styles={{ scrollbar: { display: "block" } }}>
          <Flex className="w-full flex flex-col gap-8">
            <FileAttachment />

            <Stack gap={0}>
              <Select
                size="xs"
                placeholder="Select Document"
                value={selectedDocument}
                onChange={(value) => {
                  if (value) setSelectedDocument(value);
                }}
                data={[
                  { value: "NBI Clearance", label: "NBI Clearance" },
                  { value: "Barangay Clearance", label: "Barangay Clearance" },
                  { value: "2 valid ID", label: "2 valid ID" },
                  { value: "Diploma", label: "Diploma" },
                  { value: "Birth Certificate", label: "Birth Certificate" },
                  { value: "Certificate of Employments", label: "Certificate of Employment" },
                ]}
                className="w-1/3"
                classNames={{
                  input: "border-none rounded-none poppins leading-none text-[#6D6D6D] text-[18px] font-medium",
                  option: "text-[#6D6D6D]",
                }}
                rightSection={<IconChevronDown size={15} color="#6D6D6D" />}
              />

              <FileField name={`${selectedDocument}.pdf `} variant="form" onClick={() => {}} onDelete={() => {}} />
            </Stack>
          </Flex>
        </ScrollArea>
      </Stack>
    </Modal>
  );
}
