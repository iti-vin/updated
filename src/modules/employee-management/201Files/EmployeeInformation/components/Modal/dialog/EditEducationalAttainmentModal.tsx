import { Modal } from "@shared/components";
import ModalFooterButton from "@shared/ui/modals/footer";
import { ScrollArea, Select, Stack, TextInput } from "@mantine/core";
import ErrorNotification from "@shared/components/error-toast";
import { appendFormData } from "@shared/hooks/useAppendForm";
import { attainmentArray, attainmentStatusArray } from "@shared/utils/sharedUtils";
import { LookUpResponseValues } from "@shared/assets/types/Global";
import { useEditEREducationForm } from "@shared/hooks/useForm/EREducational";
import { useFiles201Store } from "../../../store";
import { ModalName } from "../../../constant";
import { Table } from "@shared/components/user-details/ui/Table";
import { placeholder } from "shared/assets/data/placeholder.json";
import { useEMProfileByIdQuery } from "../../../queries";
import { useEffect } from "react";
import { inputStyle } from "../../../utils";
import { DiscardConfirmation } from "../confirmation";

type FormProps = ReturnType<typeof useEditEREducationForm>;

interface Props {
  form: FormProps;
}

export function EditEducationalAttainmentModal({ form }: Props) {
  const store = useFiles201Store();

  const handleOpen = store.openDialog === ModalName.Educational;

  const { data: existingValue } = useEMProfileByIdQuery(store.selectedEmployeeId!);

  const educationalAttainments = existingValue?.personalInformation?.educationalAttainments;

  useEffect(() => {
    if (!handleOpen || !store.selectedEmployeeId) return;
    if (!educationalAttainments) return;
    if (form.isDirty()) return;

    store.setRequestEducationalData(educationalAttainments);
  }, [handleOpen, store.selectedEmployeeId, educationalAttainments]);

  const educationInfo = store.requestEducationalData;

  const addEducationRow = () => {
    store.setRequestEducationalData([
      ...store.requestEducationalData,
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

  const handleClose = () => {
    if (form.isDirty()) {
      store.setDiscardConfirmation(ModalName.Educational);
      return;
    }
    store.setDialog("");
    store.setViewRecord(true);
    store.setError("");
  };

  const handleSubmit = () => {
    store.setRequestEducationalData(educationInfo);
    const formData = new FormData();
    appendFormData(formData, { Education: educationInfo });

    store.setFormData(formData);
    store.setDialog("");
    store.setConfirmation(ModalName.Educational);
  };

  if (!existingValue) return null;

  const formId = "update-educatioal-attainment";

  return (
    <Modal
      opened={store.openDialog === ModalName.Educational}
      onClose={handleClose}
      header="Edit Educational Attainment"
      formProps={{ id: formId, onSubmit: form.onSubmit(handleSubmit) }}
      footer={<ModalFooterButton formId={formId} handleClose={handleClose} labelSubmit="Update" />}>
      <Stack className="w-full h-full">
        <ScrollArea h={650} styles={{ scrollbar: { display: "block" } }}>
          <ErrorNotification errors={store.error} />
          <Table
            variant="form"
            records={educationInfo}
            noRecordsText="No educational attainment found."
            columns={[
              {
                accessor: "course",
                title: placeholder.course.label,
                render: (row, index) => (
                  <TextInput
                    placeholder={placeholder.course.placeholder}
                    variant="unstyled"
                    value={row.course}
                    onChange={(event) => {
                      const next = [...store.requestEducationalData];
                      next[index] = { ...next[index], course: event.currentTarget.value };
                      store.setRequestEducationalData(next);
                    }}
                    classNames={inputStyle}
                  />
                ),
              },
              {
                accessor: "school",
                title: placeholder.school.label,
                render: (row, index) => (
                  <TextInput
                    placeholder={placeholder.school.placeholder}
                    variant="unstyled"
                    value={row.school}
                    onChange={(event) => {
                      const next = [...store.requestEducationalData];
                      next[index] = { ...next[index], school: event.currentTarget.value };
                      store.setRequestEducationalData(next);
                    }}
                    classNames={inputStyle}
                  />
                ),
              },
              {
                accessor: "address",
                title: placeholder.address.label,
                render: (row, index) => (
                  <TextInput
                    placeholder={placeholder.address.placeholder}
                    variant="unstyled"
                    value={row.address}
                    onChange={(event) => {
                      const next = [...store.requestEducationalData];
                      next[index] = { ...next[index], address: event.currentTarget.value };
                      store.setRequestEducationalData(next);
                    }}
                    classNames={inputStyle}
                  />
                ),
              },
              {
                accessor: "attainment",
                title: placeholder.attainment.label,
                render: (row, index) => (
                  <Select
                    placeholder={placeholder.attainment.placeholder}
                    variant="unstyled"
                    data={attainmentArray}
                    value={row.attainment?.id ? String(row.attainment.id) : null}
                    onChange={(value) => {
                      if (!value) return;

                      const selected = attainmentArray.find((x) => x.value === value);
                      if (!selected) return;

                      const next = [...store.requestEducationalData];
                      next[index] = {
                        ...next[index],
                        attainment: {
                          id: Number(selected.value),
                          name: selected.label,
                        },
                      };

                      store.setRequestEducationalData(next);
                    }}
                    classNames={inputStyle}
                  />
                ),
              },

              {
                accessor: "attainmentStatus",
                title: placeholder.attainmentStatus.label,
                render: (row, index) => (
                  <Select
                    placeholder={placeholder.attainmentStatus.placeholder}
                    variant="unstyled"
                    data={attainmentStatusArray}
                    value={row.attainmentStatus?.id ? String(row.attainmentStatus.id) : null}
                    onChange={(value) => {
                      if (!value) return;

                      const selected = attainmentStatusArray.find((x) => x.value === value);
                      if (!selected) return;

                      const next = [...store.requestEducationalData];
                      next[index] = {
                        ...next[index],
                        attainmentStatus: {
                          id: Number(selected.value),
                          name: selected.label,
                        },
                      };

                      store.setRequestEducationalData(next);
                    }}
                    classNames={inputStyle}
                  />
                ),
              },
              {
                accessor: "yearFrom",
                title: placeholder.yearFrom.label,
                render: (row, index) => (
                  <TextInput
                    placeholder={placeholder.yearFrom.placeholder}
                    variant="unstyled"
                    value={row.yearFrom}
                    onChange={(event) => {
                      const next = [...store.requestEducationalData];
                      next[index] = { ...next[index], yearFrom: event.currentTarget.value };
                      store.setRequestEducationalData(next);
                    }}
                    classNames={inputStyle}
                  />
                ),
              },
              {
                accessor: "yearTo",
                title: placeholder.yearTo.label,
                render: (row, index) => (
                  <TextInput
                    placeholder={placeholder.yearTo.placeholder}
                    variant="unstyled"
                    value={row.yearTo}
                    onChange={(event) => {
                      const next = [...store.requestEducationalData];
                      next[index] = { ...next[index], yearTo: event.currentTarget.value };
                      store.setRequestEducationalData(next);
                    }}
                    classNames={inputStyle}
                  />
                ),
              },
            ]}
            onClick={addEducationRow}
            label="Add Educational Attainment"
          />
        </ScrollArea>
      </Stack>

      <DiscardConfirmation
        opened={store.isOpenDiscardConfirmation === ModalName.Educational}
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
