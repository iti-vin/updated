/**
 * @version    HRDotNet(v.2.0.0)
 * @author     Hersvin Fred De La Cruz Labastida
 */

import { ScrollArea, Stack } from "@mantine/core";
import { Modal } from "@shared/components";
import { Table } from "../../ui/Table";
import ModalFooterButton from "@shared/ui/modals/footer";

export default function UpdateDependents() {
  const handleClose = () => {};
  return (
    <Modal
      opened={false}
      onClose={handleClose}
      header="Edit Dependents"
      footer={<ModalFooterButton handleClose={handleClose} />}>
      <Stack className="w-full h-full">
        <ScrollArea h={650} styles={{ scrollbar: { display: "block" } }}>
          <Table
            variant="form"
            records={[]}
            noRecordsText="No dependents found."
            columns={[
              { accessor: "name", title: "Name" },
              { accessor: "relationship", title: "Relationship" },
              { accessor: "dateofBirth", title: "Date of Birth" },
              { accessor: "gender", title: "Gender" },
              { accessor: "civilStatus", title: "Civil Status" },
              { accessor: "isStudying", title: "Is Studying" },
            ]}
            onClick={() => {}}
            label="Add Dependents"
          />
        </ScrollArea>
      </Stack>
    </Modal>
  );
}
