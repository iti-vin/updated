import { DatePickerInput, Modal } from "@shared/components";
import { useProfileStore } from "../../../store";
import { useEditEmploymentHistoryForm } from "@shared/hooks/useForm/ProfileEmploymentHistory";
import { useSetTimer } from "@shared/utils/SetTimer";
import ModalFooterButton from "@shared/ui/modals/footer";
import { ScrollArea, Stack, TextInput } from "@mantine/core";
import ErrorNotification from "@shared/components/error-toast";
import { Table } from "../../ui/Table";
import { useProfileQuery } from "@shared/api/lookups";
import { appendFormData } from "@shared/hooks/useAppendForm";

type FormProps = ReturnType<typeof useEditEmploymentHistoryForm>;

interface Props {
  editEmploymentHistory: FormProps;
}

export function EditEmploymentHistoryModal({ editEmploymentHistory }: Props) {
  const { ...props } = useProfileStore();
  const { data } = useProfileQuery();
  if (!data) return undefined;

  const employmentHistoryInfo = props.requestedEmploymentHistoryData;

  const addEmploymentHistoryRow = () => {
    props.setRequestedEmploymentHistoryData([
      ...props.requestedEmploymentHistoryData,
      {
        company: "",
        employeeStatus: "",
        position: "",
        salary: "",
        startDate: "",
        endDate: "",
        reason: "",
      },
    ]);
  };

  const handleClose = () => props.setEditEmploymentHistory(false);

  const formId = "update-employment-history";

  const handleSubmit = () => {
    props.setRequestedEmploymentHistoryData(employmentHistoryInfo);
    const formData = new FormData();
    appendFormData(formData, {
      employmentHistory: employmentHistoryInfo,
    });

    props.setFormData(formData);
    props.setEditEmploymentHistory(false);
    props.setUpdateEmploymentHistory(true);
  };

  useSetTimer(() => props.setError(""), props.isOpenEditEmploymentHistory);

  return (
    <Modal
      opened={props.isOpenEditEmploymentHistory}
      onClose={handleClose}
      header="Edit Employment History"
      formProps={{ id: formId, onSubmit: editEmploymentHistory.onSubmit(handleSubmit) }}
      footer={<ModalFooterButton formId={formId} handleClose={handleClose} labelSubmit="Update" />}>
      <Stack className="w-full h-full">
        <ScrollArea h={650} styles={{ scrollbar: { display: "block" } }}>
          <ErrorNotification errors={props.error} />
          <Table
            variant="form"
            records={employmentHistoryInfo}
            noRecordsText="No employment history found."
            columns={[
              {
                accessor: "company",
                title: "Company",
                render: (row, index) => (
                  <TextInput
                    placeholder="Enter company"
                    variant="unstyled"
                    value={row.company}
                    onChange={(event) => {
                      const next = [...props.requestedEmploymentHistoryData];
                      next[index] = { ...next[index], company: event.currentTarget.value };
                      props.setRequestedEmploymentHistoryData(next);
                    }}
                  />
                ),
              },
              {
                accessor: "employeeStatus",
                title: "Employee Status",
                render: (row, index) => (
                  <TextInput
                    placeholder="Enter employee status"
                    variant="unstyled"
                    value={row.employeeStatus}
                    onChange={(event) => {
                      const next = [...props.requestedEmploymentHistoryData];
                      next[index] = { ...next[index], employeeStatus: event.currentTarget.value };
                      props.setRequestedEmploymentHistoryData(next);
                    }}
                  />
                ),
              },
              {
                accessor: "salary",
                title: "Salary",
                render: (row, index) => (
                  <TextInput
                    placeholder="Enter salary"
                    variant="unstyled"
                    value={row.salary}
                    onChange={(event) => {
                      const next = [...props.requestedEmploymentHistoryData];
                      next[index] = { ...next[index], salary: event.currentTarget.value };
                      props.setRequestedEmploymentHistoryData(next);
                    }}
                  />
                ),
              },
              {
                accessor: "position",
                title: "Position",
                render: (row, index) => (
                  <TextInput
                    placeholder="Enter position"
                    variant="unstyled"
                    value={row.position}
                    onChange={(event) => {
                      const next = [...props.requestedEmploymentHistoryData];
                      next[index] = { ...next[index], position: event.currentTarget.value };
                      props.setRequestedEmploymentHistoryData(next);
                    }}
                  />
                ),
              },
              {
                accessor: "startDate",
                title: "Start Date",
                render: (row, index) => (
                  <DatePickerInput
                    placeholder="Enter start date"
                    value={row.startDate}
                    setValue={(iso) => {
                      const next = [...props.requestedEmploymentHistoryData];
                      next[index] = { ...next[index], startDate: iso! };
                      props.setRequestedEmploymentHistoryData(next);
                    }}
                    variant="unstyled"
                  />
                ),
              },
              {
                accessor: "endDate",
                title: "End Date",
                render: (row, index) => (
                  <DatePickerInput
                    placeholder="Enter end date"
                    value={row.endDate}
                    setValue={(iso) => {
                      const next = [...props.requestedEmploymentHistoryData];
                      next[index] = { ...next[index], endDate: iso! };
                      props.setRequestedEmploymentHistoryData(next);
                    }}
                    variant="unstyled"
                  />
                ),
              },
              {
                accessor: "reason",
                title: "Reason for Living",
                render: (row, index) => (
                  <TextInput
                    placeholder="Enter reason"
                    variant="unstyled"
                    value={row.reason}
                    onChange={(event) => {
                      const next = [...props.requestedEmploymentHistoryData];
                      next[index] = { ...next[index], reason: event.currentTarget.value };
                      props.setRequestedEmploymentHistoryData(next);
                    }}
                  />
                ),
              },
            ]}
            onClick={addEmploymentHistoryRow}
            label="Add Employment History"
          />
        </ScrollArea>
      </Stack>
    </Modal>
  );
}
