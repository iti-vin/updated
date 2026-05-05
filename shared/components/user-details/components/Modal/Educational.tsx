/**
 * @version    HRDotNet(v.2.0.0)
 * @author     Hersvin Fred De La Cruz Labastida
 */

import { ScrollArea, Stack } from "@mantine/core";
import { Modal } from "@shared/components";

import { Table } from "../../ui/Table";
import ModalFooterButton from "@shared/ui/modals/footer";

export default function UpdateEducational() {
  const records: any[] = [];
  const handleClose = () => {};
  return (
    <Modal
      opened={false}
      onClose={handleClose}
      header="Edit Educational Attaintment"
      footer={<ModalFooterButton handleClose={handleClose} />}>
      <Stack className="w-full h-full">
        <ScrollArea h={650} styles={{ scrollbar: { display: "block" } }}>
          <Table
            variant="form"
            records={records}
            noRecordsText="No education record found."
            columns={[
              { accessor: "company", title: "Company" },
              { accessor: "status", title: "Employee Status" },
              { accessor: "salary", title: "Salary" },
              { accessor: "position", title: "Position" },
              { accessor: "startDate", title: "Start Date" },
              { accessor: "endDate", title: "End Date" },
              { accessor: "reason", title: "Reason for Leaving" },
              { accessor: "", title: "Action" },
            ]}
            onClick={() => {}}
            label="Add Educational Attainment"
          />
        </ScrollArea>
      </Stack>
    </Modal>
  );
}
