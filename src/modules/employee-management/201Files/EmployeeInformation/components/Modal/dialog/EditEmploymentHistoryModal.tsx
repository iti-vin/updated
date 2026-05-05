import { DatePickerInput, Modal } from "@shared/components";
import ModalFooterButton from "@shared/ui/modals/footer";
import { ScrollArea, Stack, TextInput } from "@mantine/core";
import ErrorNotification from "@shared/components/error-toast";
import { appendFormData } from "@shared/hooks/useAppendForm";
import { useEditEREmploymentHistoryForm } from "@shared/hooks/useForm/EREmploymentHistories";
import { useFiles201Store } from "../../../store";
import { ModalName } from "../../../constant";
import { Table } from "@shared/components/user-details/ui/Table";
import { placeholder } from "shared/assets/data/placeholder.json";
import { useEMProfileByIdQuery } from "../../../queries";
import { useEffect } from "react";
import { inputStyle } from "../../../utils";
import { DiscardConfirmation } from "../confirmation";

type FormProps = ReturnType<typeof useEditEREmploymentHistoryForm>;

interface Props {
  form: FormProps;
}

export function EditEmploymentHistoryModal({ form }: Props) {
  const store = useFiles201Store();

  const handleOpen = store.openDialog === ModalName.EmploymentHistories;

  const { data: existingValue } = useEMProfileByIdQuery(store.selectedEmployeeId!);

  const employmentHistory = existingValue?.personalInformation.employmentHistory;

  useEffect(() => {
    if (!handleOpen || !store.selectedEmployeeId) return;
    if (!employmentHistory) return;
    if (form.isDirty()) return;

    store.setRequestEmploymentHistoryData(employmentHistory);
  }, [handleOpen, store.selectedEmployeeId, employmentHistory]);

  if (!existingValue) return undefined;

  const employmentHistoryInfo = store.requestEmploymentHistoryData;

  const addEmploymentHistoryRow = () => {
    store.setRequestEmploymentHistoryData([
      ...store.requestEmploymentHistoryData,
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

  const handleClose = () => {
    if (form.isDirty()) {
      store.setDiscardConfirmation(ModalName.Educational);
      return;
    }
    store.setDialog("");
    store.setViewRecord(true);
    store.setError("");
  };

  const formId = "update-employment-history";

  const handleSubmit = () => {
    store.setRequestEmploymentHistoryData(employmentHistoryInfo);
    const formData = new FormData();
    appendFormData(formData, {
      employmentHistory: employmentHistoryInfo,
    });

    store.setFormData(formData);
    store.setDialog("");
    store.setConfirmation(ModalName.EmploymentHistories);
  };

  return (
    <Modal
      opened={store.openDialog === ModalName.EmploymentHistories}
      onClose={handleClose}
      header="Edit Employment History"
      formProps={{ id: formId, onSubmit: form.onSubmit(handleSubmit) }}
      footer={<ModalFooterButton formId={formId} handleClose={handleClose} labelSubmit="Update" />}>
      <Stack className="w-full h-full">
        <ScrollArea h={650} styles={{ scrollbar: { display: "block" } }}>
          <ErrorNotification errors={store.error} />
          <Table
            variant="form"
            records={employmentHistoryInfo}
            noRecordsText="No employment history found."
            columns={[
              {
                accessor: "company",
                title: placeholder.company.label,
                render: (row, index) => (
                  <TextInput
                    placeholder={placeholder.company.placeholder}
                    variant="unstyled"
                    value={row.company}
                    onChange={(event) => {
                      const next = [...store.requestEmploymentHistoryData];
                      next[index] = { ...next[index], company: event.currentTarget.value };
                      store.setRequestEmploymentHistoryData(next);
                    }}
                    classNames={inputStyle}
                  />
                ),
              },
              {
                accessor: "employeeStatus",
                title: placeholder.employeeStatus.label,
                render: (row, index) => (
                  <TextInput
                    placeholder={placeholder.employeeStatus.placeholder}
                    variant="unstyled"
                    value={row.employeeStatus}
                    onChange={(event) => {
                      const next = [...store.requestEmploymentHistoryData];
                      next[index] = { ...next[index], employeeStatus: event.currentTarget.value };
                      store.setRequestEmploymentHistoryData(next);
                    }}
                    classNames={inputStyle}
                  />
                ),
              },
              {
                accessor: "salary",
                title: placeholder.salary.label,
                render: (row, index) => (
                  <TextInput
                    placeholder={placeholder.salary.placeholder}
                    variant="unstyled"
                    value={row.salary}
                    onChange={(event) => {
                      const next = [...store.requestEmploymentHistoryData];
                      next[index] = { ...next[index], salary: event.currentTarget.value };
                      store.setRequestEmploymentHistoryData(next);
                    }}
                    classNames={inputStyle}
                  />
                ),
              },
              {
                accessor: "position",
                title: placeholder.positon.label,
                render: (row, index) => (
                  <TextInput
                    placeholder={placeholder.positon.placeholder}
                    variant="unstyled"
                    value={row.position}
                    onChange={(event) => {
                      const next = [...store.requestEmploymentHistoryData];
                      next[index] = { ...next[index], position: event.currentTarget.value };
                      store.setRequestEmploymentHistoryData(next);
                    }}
                    classNames={inputStyle}
                  />
                ),
              },
              {
                accessor: "startDate",
                title: placeholder.startDate.label,
                render: (row, index) => (
                  <DatePickerInput
                    placeholder={placeholder.startDate.placeholder}
                    value={row.startDate}
                    setValue={(iso) => {
                      const next = [...store.requestEmploymentHistoryData];
                      next[index] = { ...next[index], startDate: iso! };
                      store.setRequestEmploymentHistoryData(next);
                    }}
                    variant="unstyled"
                  />
                ),
              },
              {
                accessor: "endDate",
                title: placeholder.endDate.label,
                render: (row, index) => (
                  <DatePickerInput
                    placeholder={placeholder.endDate.placeholder}
                    value={row.endDate}
                    setValue={(iso) => {
                      const next = [...store.requestEmploymentHistoryData];
                      next[index] = { ...next[index], endDate: iso! };
                      store.setRequestEmploymentHistoryData(next);
                    }}
                    variant="unstyled"
                  />
                ),
              },
              {
                accessor: "reason",
                title: placeholder.reasonForLeaving.label,
                render: (row, index) => (
                  <TextInput
                    placeholder={placeholder.reasonForLeaving.placeholder}
                    variant="unstyled"
                    value={row.reason}
                    onChange={(event) => {
                      const next = [...store.requestEmploymentHistoryData];
                      next[index] = { ...next[index], reason: event.currentTarget.value };
                      store.setRequestEmploymentHistoryData(next);
                    }}
                    classNames={inputStyle}
                  />
                ),
              },
            ]}
            onClick={addEmploymentHistoryRow}
            label="Add Employment History"
          />
        </ScrollArea>
      </Stack>

      <DiscardConfirmation
        opened={store.isOpenDiscardConfirmation === ModalName.EmploymentHistories}
        onHandleDiscard={() => {
          form.reset();
          store.setDiscardConfirmation("");
          store.setDialog("");
          store.setViewRecord(true);
        }}
      />
    </Modal>
  );
}
