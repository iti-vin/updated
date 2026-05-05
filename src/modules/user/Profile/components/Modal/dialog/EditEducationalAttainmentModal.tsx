import { useEditEducationalForm } from "@shared/hooks/useForm/ProfileEducationalAttainment";
import { useProfileStore } from "../../../store";
import { useSetTimer } from "@shared/utils/SetTimer";
import { Modal } from "@shared/components";
import ModalFooterButton from "@shared/ui/modals/footer";
import { ScrollArea, Select, Stack, TextInput } from "@mantine/core";
import ErrorNotification from "@shared/components/error-toast";
import { Table } from "../../ui/Table";
import { useProfileQuery } from "@shared/api/lookups";
import { appendFormData } from "@shared/hooks/useAppendForm";
import { attainmentArray, attainmentStatusArray } from "@shared/utils/sharedUtils";
import { LookUpResponseValues } from "@shared/assets/types/Global";

type FormProps = ReturnType<typeof useEditEducationalForm>;

interface Props {
  editEducationalForm: FormProps;
}

export function EditEducationalAttainmentModal({ editEducationalForm }: Props) {
  const { ...props } = useProfileStore();

  const { data } = useProfileQuery();
  if (!data) return undefined;

  const educationInfo = props.requestedEducationalData;

  const addEducationRow = () => {
    props.setRequestedEducationalData([
      ...props.requestedEducationalData,
      {
        school: "",
        course: "",
        yearFrom: "",
        yearTo: "",
        address: "",
        attainment: LookUpResponseValues,
        attainmentStatus: LookUpResponseValues,
      },
    ]);
  };

  const handleClose = () => props.setEditEducationalAttainment(false);

  const handleSubmit = () => {
    props.setRequestedEducationalData(educationInfo);
    const formData = new FormData();
    appendFormData(formData, { educationInformation: educationInfo });

    props.setFormData(formData);
    props.setEditEducationalAttainment(false);
    props.setUpdateEducationalAttainment(true);
  };

  useSetTimer(() => props.setError(""), props.isOpenEditEducationalAttainment);

  const formId = "update-educatioal-attainment";

  return (
    <Modal
      opened={props.isOpenEditEducationalAttainment}
      onClose={handleClose}
      header="Edit Educational Attainment"
      formProps={{ id: formId, onSubmit: editEducationalForm.onSubmit(handleSubmit) }}
      footer={<ModalFooterButton formId={formId} handleClose={handleClose} labelSubmit="Update" />}>
      <Stack className="w-full h-full">
        <ScrollArea h={650} styles={{ scrollbar: { display: "block" } }}>
          <ErrorNotification errors={props.error} />
          <Table
            variant="form"
            records={educationInfo}
            noRecordsText="No educational attainment found."
            columns={[
              {
                accessor: "course",
                title: "Course",
                render: (row, index) => (
                  <TextInput
                    placeholder="Enter course"
                    variant="unstyled"
                    value={row.course}
                    onChange={(event) => {
                      const next = [...props.requestedEducationalData];
                      next[index] = { ...next[index], course: event.currentTarget.value };
                      props.setRequestedEducationalData(next);
                    }}
                  />
                ),
              },
              {
                accessor: "school",
                title: "School",
                render: (row, index) => (
                  <TextInput
                    placeholder="Enter school"
                    variant="unstyled"
                    value={row.school}
                    onChange={(event) => {
                      const next = [...props.requestedEducationalData];
                      next[index] = { ...next[index], school: event.currentTarget.value };
                      props.setRequestedEducationalData(next);
                    }}
                  />
                ),
              },
              {
                accessor: "address",
                title: "Address",
                render: (row, index) => (
                  <TextInput
                    placeholder="Enter address"
                    variant="unstyled"
                    value={row.address}
                    onChange={(event) => {
                      const next = [...props.requestedEducationalData];
                      next[index] = { ...next[index], address: event.currentTarget.value };
                      props.setRequestedEducationalData(next);
                    }}
                  />
                ),
              },
              {
                accessor: "attainment",
                title: "Attainment",
                render: (row, index) => (
                  <Select
                    placeholder="Select attainment"
                    variant="unstyled"
                    data={attainmentArray}
                    value={row.attainment?.id ? String(row.attainment.id) : null}
                    onChange={(value) => {
                      if (!value) return;

                      const selected = attainmentArray.find((x) => x.value === value);
                      if (!selected) return;

                      const next = [...props.requestedEducationalData];
                      next[index] = {
                        ...next[index],
                        attainment: {
                          id: Number(selected.value),
                          name: selected.label,
                        },
                      };

                      props.setRequestedEducationalData(next);
                    }}
                  />
                ),
              },

              {
                accessor: "attainmentStatus",
                title: "Attainment Status",
                render: (row, index) => (
                  <Select
                    placeholder="Select attainment status"
                    variant="unstyled"
                    data={attainmentStatusArray}
                    value={row.attainmentStatus?.id ? String(row.attainmentStatus.id) : null}
                    onChange={(value) => {
                      if (!value) return;

                      const selected = attainmentStatusArray.find((x) => x.value === value);
                      if (!selected) return;

                      const next = [...props.requestedEducationalData];
                      next[index] = {
                        ...next[index],
                        attainmentStatus: {
                          id: Number(selected.value),
                          name: selected.label,
                        },
                      };

                      props.setRequestedEducationalData(next);
                    }}
                  />
                ),
              },
              {
                accessor: "yearFrom",
                title: "Year From",
                render: (row, index) => (
                  <TextInput
                    placeholder="Enter year from"
                    variant="unstyled"
                    value={row.yearFrom}
                    onChange={(event) => {
                      const next = [...props.requestedEducationalData];
                      next[index] = { ...next[index], yearFrom: event.currentTarget.value };
                      props.setRequestedEducationalData(next);
                    }}
                  />
                ),
              },
              {
                accessor: "yearTo",
                title: "Year To",
                render: (row, index) => (
                  <TextInput
                    placeholder="Enter year to"
                    variant="unstyled"
                    value={row.yearTo}
                    onChange={(event) => {
                      const next = [...props.requestedEducationalData];
                      next[index] = { ...next[index], yearTo: event.currentTarget.value };
                      props.setRequestedEducationalData(next);
                    }}
                  />
                ),
              },
            ]}
            onClick={addEducationRow}
            label="Add Educational Attainment"
          />
        </ScrollArea>
      </Stack>
    </Modal>
  );
}
