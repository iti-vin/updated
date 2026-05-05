import { DatePickerInput, Modal } from "@shared/components";
import ModalFooterButton from "@shared/ui/modals/footer";
import { Center, Checkbox, ScrollArea, Select, Stack, TextInput } from "@mantine/core";
import ErrorNotification from "@shared/components/error-toast";
import { appendFormData } from "@shared/hooks/useAppendForm";
import { civilStatusArray, genderArray } from "@shared/utils/sharedUtils";
import { Table } from "@shared/components/user-details/ui/Table";
import { useFiles201Store } from "../../../store";
import { useEditERDependentForm } from "@shared/hooks/useForm/ERDependents";
import { ModalName } from "../../../constant";
import { useEMProfileByIdQuery } from "../../../queries";
import { useEffect } from "react";
import { inputStyle } from "../../../utils";
import { DiscardConfirmation } from "../confirmation";

type FormProps = ReturnType<typeof useEditERDependentForm>;

interface Props {
  form: FormProps;
}

export function EditDependentsModal({ form }: Props) {
  const store = useFiles201Store();

  const handleOpen = store.openDialog === ModalName.Dependents;

  const { data: existingValue } = useEMProfileByIdQuery(store.selectedEmployeeId!);

  const dependentsInfo = store.requestDependentsData;

  const dependents = existingValue?.personalInformation?.dependents;

  useEffect(() => {
    if (!handleOpen || !store.selectedEmployeeId) return;
    if (!dependents) return;
    if (form.isDirty()) return;

    store.setRequestDependentsData(dependents);
  }, [handleOpen, store.selectedEmployeeId, dependents]);

  const addDependentsRow = () => {
    store.setRequestDependentsData([
      ...store.requestDependentsData,
      {
        name: "",
        relationship: "",
        birthDate: "",
        gender: {
          id: 0,
          name: "",
        },
        civilStatus: {
          id: 0,
          name: "",
        },
        studying: false,
      },
    ]);
  };

  const handleClose = () => {
    if (form.isDirty()) {
      store.setDiscardConfirmation(ModalName.Dependents);
      return;
    }
    store.setDialog("");
    store.setViewRecord(true);
    store.setError("");
  };

  if (!existingValue) return null;

  const formId = "update-er-dependents";

  const handleSubmit = () => {
    store.setRequestDependentsData(dependentsInfo);
    const formData = new FormData();
    appendFormData(formData, {
      dependents: dependentsInfo,
    });

    store.setFormData(formData);
    store.setDialog("");
    store.setConfirmation(ModalName.Dependents);
  };

  return (
    <Modal
      header="Edit Dependents"
      opened={store.openDialog === ModalName.Dependents}
      onClose={handleClose}
      formProps={{ id: formId, onSubmit: form.onSubmit(handleSubmit) }}
      footer={<ModalFooterButton formId={formId} handleClose={handleClose} labelSubmit="Update" />}>
      <Stack className="w-full h-full">
        <ScrollArea h={650} styles={{ scrollbar: { display: "block" } }}>
          <ErrorNotification errors={store.error} />
          <Table
            variant="form"
            records={dependentsInfo}
            noRecordsText="No contacts found."
            columns={[
              {
                accessor: "name",
                title: "Name",
                render: (row, index) => (
                  <TextInput
                    placeholder="Enter name"
                    variant="unstyled"
                    value={row.name}
                    onChange={(event) => {
                      const next = [...store.requestDependentsData];
                      next[index] = { ...next[index], name: event.currentTarget.value };
                      store.setRequestDependentsData(next);
                    }}
                    classNames={inputStyle}
                  />
                ),
              },
              {
                accessor: "relationship",
                title: "RelationShip",
                render: (row, index) => (
                  <TextInput
                    placeholder="Enter relationship"
                    variant="unstyled"
                    value={row.relationship}
                    onChange={(event) => {
                      const next = [...store.requestDependentsData];
                      next[index] = { ...next[index], relationship: event.currentTarget.value };
                      store.setRequestDependentsData(next);
                    }}
                    classNames={inputStyle}
                  />
                ),
              },
              {
                accessor: "birthDate",
                title: "Date of Birth",
                render: (row, index) => (
                  <DatePickerInput
                    placeholder="Enter date of birth"
                    value={row.birthDate}
                    setValue={(iso) => {
                      const next = [...store.requestDependentsData];
                      next[index] = { ...next[index], birthDate: iso! };
                      store.setRequestDependentsData(next);
                    }}
                    variant="unstyled"
                  />
                ),
              },
              {
                accessor: "gender.name",
                title: "Gender",
                render: (row, index) => (
                  <Select
                    placeholder="Select gender"
                    variant="unstyled"
                    data={genderArray}
                    value={row.gender?.id ? String(row.gender.id) : null}
                    onChange={(value) => {
                      if (!value) return;

                      const selected = genderArray.find((item) => item.value === value);
                      if (!selected) return;

                      const next = [...store.requestDependentsData];
                      next[index] = {
                        ...next[index],
                        gender: {
                          id: Number(selected.value),
                          name: selected.label,
                        },
                      };

                      store.setRequestDependentsData(next);
                    }}
                    classNames={inputStyle}
                  />
                ),
              },
              {
                accessor: "civilStatus.name",
                title: "Civil Status",
                render: (row, index) => (
                  <Select
                    placeholder="Select civil status"
                    variant="unstyled"
                    data={civilStatusArray}
                    value={row.civilStatus?.id ? String(row.civilStatus.id) : null}
                    onChange={(value) => {
                      if (!value) return;

                      const selected = civilStatusArray.find((item) => item.value === value);
                      if (!selected) return;

                      const next = [...store.requestDependentsData];
                      next[index] = {
                        ...next[index],
                        civilStatus: {
                          id: Number(selected.value),
                          name: selected.label,
                        },
                      };

                      store.setRequestDependentsData(next);
                    }}
                    classNames={inputStyle}
                  />
                ),
              },
              {
                accessor: "studying",
                title: "Is Studying",

                render: (row, index) => (
                  <Center>
                    <Checkbox
                      checked={row.studying}
                      onChange={(event) => {
                        const next = [...store.requestDependentsData];
                        next[index] = {
                          ...next[index],
                          studying: event.currentTarget.checked,
                        };
                        store.setRequestDependentsData(next);
                      }}
                    />
                  </Center>
                ),
              },
            ]}
            onClick={addDependentsRow}
            label="Add Dependents"
          />
        </ScrollArea>
      </Stack>

      <DiscardConfirmation
        opened={store.isOpenDiscardConfirmation === ModalName.Dependents}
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
