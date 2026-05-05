/**
 * @version    HRDotNet(v.2.0.0)
 * @author     Hersvin Fred De La Cruz Labastida
 */

import { ScrollArea, Stack } from "@mantine/core";
import { Modal } from "@shared/components";
import { Table } from "../../ui/Table";
import ModalFooterButton from "@shared/ui/modals/footer";

export default function UpdateContacts() {
  const handleClose = () => {};
  return (
    <Modal
      opened={false}
      onClose={handleClose}
      header="Edit Contacts"
      footer={<ModalFooterButton handleClose={handleClose} />}>
      <Stack className="w-full h-full">
        <ScrollArea h={650} styles={{ scrollbar: { display: "block" } }}>
          <Table
            variant="form"
            noRecordsText="No contact found."
            records={[]}
            columns={[
              { accessor: "Name", title: "Name" },
              { accessor: "Address", title: "Address" },
              { accessor: "Number", title: "Number" },
              { accessor: "Relationship", title: "Relationship" },
            ]}
          />
        </ScrollArea>
      </Stack>
    </Modal>
  );
}
