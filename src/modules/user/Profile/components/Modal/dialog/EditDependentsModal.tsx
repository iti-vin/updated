import { DatePickerInput, Modal } from "@shared/components";
import { useEditDependentsForm } from "@shared/hooks/useForm/ProfileDependents";
import { useProfileStore } from "../../../store";
import ModalFooterButton from "@shared/ui/modals/footer";
import { Center, Checkbox, ScrollArea, Select, Stack, TextInput } from "@mantine/core";
import ErrorNotification from "@shared/components/error-toast";
import { Table } from "../../ui/Table";
import { useProfileQuery } from "@shared/api/lookups";
import { appendFormData } from "@shared/hooks/useAppendForm";
import { civilStatusArray, genderArray } from "@shared/utils/sharedUtils";
import { LookUpResponseValues } from "@shared/assets/types/Global";

type FormProps = ReturnType<typeof useEditDependentsForm>;

interface Props {
  editDependentsForm: FormProps;
}

export function EditDependentsModal({ editDependentsForm }: Props) {
  const { ...props } = useProfileStore();

  const { data } = useProfileQuery();
  if (!data) return undefined;

  const dependentsInfo = props.requestedDependentsData;

  const addDependentsRow = () => {
    props.setRequestedDependentsData([
      ...props.requestedDependentsData,
      {
        name: "",
        relationship: "",
        birthDate: "",
        gender: LookUpResponseValues,
        civilStatus: LookUpResponseValues,
        studying: false,
      },
    ]);
  };

  const handleClose = () => props.setEditDependents(false);

  const formId = "update-dependents";

  const handleSubmit = () => {
    props.setRequestedDependentsData(dependentsInfo);
    const formData = new FormData();
    appendFormData(formData, {
      dependents: dependentsInfo,
    });

    props.setFormData(formData);
    props.setEditDependents(false);
    props.setUpdateDependents(true);
  };

  return (
    <Modal
      header="Edit Dependents"
      opened={props.isOpenEditDependents}
      onClose={handleClose}
      formProps={{ id: formId, onSubmit: editDependentsForm.onSubmit(handleSubmit) }}
      footer={<ModalFooterButton formId={formId} handleClose={handleClose} labelSubmit="Update" />}>
      <Stack className="w-full h-full">
        <ScrollArea h={650} styles={{ scrollbar: { display: "block" } }}>
          <ErrorNotification errors={props.error} />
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
                      const next = [...props.requestedDependentsData];
                      next[index] = { ...next[index], name: event.currentTarget.value };
                      props.setRequestedDependentsData(next);
                    }}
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
                      const next = [...props.requestedDependentsData];
                      next[index] = { ...next[index], relationship: event.currentTarget.value };
                      props.setRequestedDependentsData(next);
                    }}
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
                      const next = [...props.requestedDependentsData];
                      next[index] = { ...next[index], birthDate: iso! };
                      props.setRequestedDependentsData(next);
                    }}
                    variant="unstyled"
                  />
                ),
              },
              {
                accessor: "gender",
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

                      const next = [...props.requestedDependentsData];
                      next[index] = {
                        ...next[index],
                        gender: {
                          id: Number(selected.value),
                          name: selected.label,
                        },
                      };

                      props.setRequestedDependentsData(next);
                    }}
                  />
                ),
              },
              {
                accessor: "civilStatus",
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

                      const next = [...props.requestedDependentsData];
                      next[index] = {
                        ...next[index],
                        civilStatus: {
                          id: Number(selected.value),
                          name: selected.label,
                        },
                      };

                      props.setRequestedDependentsData(next);
                    }}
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
                        const next = [...props.requestedDependentsData];
                        next[index] = {
                          ...next[index],
                          studying: event.currentTarget.checked,
                        };
                        props.setRequestedDependentsData(next);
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
    </Modal>
  );
}
