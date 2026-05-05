/**
 * @version    HRDotNet(v.2.0.0)
 * @author     Hersvin Fred De La Cruz Labastida
 */

import { ScrollArea, Stack } from "@mantine/core";
import { Modal } from "@shared/components";
import { Table } from "../../ui/Table";
import ModalFooterButton from "@shared/ui/modals/footer";
import { useFiles201Store } from "@/modules/employee-management/201Files/EmployeeInformation/store";

export default function OtherInformation() {
  const { isOpenEditOtherInformation } = useFiles201Store();
  const handleClose = () => {};
  return (
    <Modal
      opened={isOpenEditOtherInformation}
      onClose={handleClose}
      header="Edit Other Information"
      footer={<ModalFooterButton handleClose={handleClose} />}>
      <Stack className="w-full h-full">
        <ScrollArea h={650} styles={{ scrollbar: { display: "block" } }}>
          <Table
            variant="form"
            records={[]}
            columns={[
              { accessor: "title", title: "Title" },
              { accessor: "description", title: "Description" },
            ]}
            onClick={() => {}}
            label="Add Other Information"
          />
        </ScrollArea>
      </Stack>
    </Modal>
  );
}
