import ModalFooterButton from "@shared/ui/modals/footer";
import { Modal } from "@shared/components";
import { ScrollArea, Stack, TextInput } from "@mantine/core";
import ErrorNotification from "@shared/components/error-toast";
import { appendFormData } from "@shared/hooks/useAppendForm";
import { useFiles201Store } from "../../../store";
import { Table } from "@/modules/user/Profile/components/ui/Table";
import { erOtherInfoValues, useEditEROtherInfoForm } from "@shared/hooks/useForm/EROtherInfo";
import { DiscardConfirmation, DiscardName } from "../confirmation/DiscardConfirmation";
import { EMProfileByIdResponse } from "../../../models/response/emProfileById.types";
import { useEffect } from "react";
import { useEMProfileByIdQuery } from "../../../queries";
import { inputStyle } from "../../../utils";

type FormProps = ReturnType<typeof useEditEROtherInfoForm>;

interface Props {
  form: FormProps;
  items: EMProfileByIdResponse;
}

export function EditOtherInfoModal({ ...props }: Props) {
  const store = useFiles201Store();

  const handleOpen = store.isOpenEditOtherInformation;

  const { data: profileItem } = useEMProfileByIdQuery(store.selectedEmployeeId!);

  const otherInfoValue = profileItem?.recordInformation.otherInformation;

  useEffect(() => {
    if (!handleOpen || !store.selectedEmployeeId) return;
    if (!otherInfoValue) return;

    store.setRequestedOtherInformationData(otherInfoValue);
  }, [handleOpen, store.selectedEmployeeId, otherInfoValue]);

  if (!profileItem) return undefined;

  const otherInfo = store.requestedOtherInformationData ?? [];

  const addOtherInfoRow = () => {
    store.setRequestedOtherInformationData([...(store.requestedOtherInformationData ?? []), erOtherInfoValues]);
  };

  const formId = "update-other-info";

  const handleClose = () => {
    if (props.form.isDirty()) {
      store.setDiscardConfirmation(DiscardName.OtherInfo);
      return;
    }
    store.setEditOtherInformation(false);
    store.setViewRecord(true);
    store.setError("");
  };

  const handleSubmit = () => {
    store.setRequestedOtherInformationData(otherInfo);
    const formData = new FormData();

    appendFormData(formData, { Information: otherInfo });
    store.setFormData(formData);
    store.setEditOtherInformation(false);
    store.setUpdateOtherInformation(true);
  };

  return (
    <Modal
      opened={store.isOpenEditOtherInformation}
      onClose={handleClose}
      header="Edit Other Information"
      formProps={{ id: formId, onSubmit: props.form.onSubmit(handleSubmit) }}
      footer={<ModalFooterButton formId={formId} handleClose={handleClose} labelSubmit="Update" />}>
      <Stack className="w-full h-full">
        <ScrollArea h={650} styles={{ scrollbar: { display: "block" } }}>
          <ErrorNotification errors={store.error} />
          <Table
            variant="form"
            records={otherInfo}
            noRecordsText="No other information found."
            columns={[
              {
                accessor: "title",
                title: "Title",
                render: (row, index) => (
                  <TextInput
                    variant="unstyled"
                    placeholder="Enter title"
                    value={row.title}
                    onChange={(e) => {
                      const next = [...store.requestedOtherInformationData];
                      next[index] = { ...next[index], title: e.currentTarget.value };
                      store.setRequestedOtherInformationData(next);
                    }}
                    classNames={inputStyle}
                  />
                ),
              },
              {
                accessor: "description",
                title: "Description",
                render: (row, index) => (
                  <TextInput
                    placeholder="Enter description"
                    variant="unstyled"
                    value={row.description}
                    onChange={(e) => {
                      const next = [...store.requestedOtherInformationData];
                      next[index] = { ...next[index], description: e.currentTarget.value };
                      store.setRequestedOtherInformationData(next);
                    }}
                    classNames={inputStyle}
                  />
                ),
              },
            ]}
            onClick={addOtherInfoRow}
            label="Add Other Information"
          />
        </ScrollArea>
      </Stack>

      <DiscardConfirmation
        opened={store.isOpenDiscardConfirmation === DiscardName.OtherInfo}
        onHandleDiscard={() => {
          props.form.reset();
          store.setDiscardConfirmation("");
          store.setEditOtherInformation(false);
          store.setViewRecord(true);
        }}
      />
    </Modal>
  );
}
