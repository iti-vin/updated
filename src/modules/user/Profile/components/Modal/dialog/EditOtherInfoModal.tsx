import { useEditOtherInfoForm } from "@shared/hooks/useForm/ProfileOtherInfo";
import { useProfileStore } from "../../../store";
import ModalFooterButton from "@shared/ui/modals/footer";
import { Modal } from "@shared/components";
import { ScrollArea, Stack, TextInput } from "@mantine/core";
import ErrorNotification from "@shared/components/error-toast";
import { Table } from "../../ui/Table";
import { useProfileQuery } from "@shared/api/lookups";
import { appendFormData } from "@shared/hooks/useAppendForm";

type FormProps = ReturnType<typeof useEditOtherInfoForm>;

interface Props {
  editOtherInfoForm: FormProps;
}

export function EditOtherInfoModal({ editOtherInfoForm }: Props) {
  const { ...props } = useProfileStore();
  const { data } = useProfileQuery();

  if (!data) return undefined;

  const otherInfo = props.requestedOtherInfoData;

  const addOtherInfoRow = () => {
    props.setRequestedOtherInfoData([...props.requestedOtherInfoData, { title: "", description: "" }]);
  };

  const formId = "update-other-info";

  const handleClose = () => props.setEditOtherInfo(false);

  const handleSubmit = () => {
    props.setRequestedOtherInfoData(otherInfo);
    const formData = new FormData();

    appendFormData(formData, { otherInformation: otherInfo });
    props.setFormData(formData);
    props.setEditOtherInfo(false);
    props.setUpdateOtherInfo(true);
  };

  return (
    <Modal
      opened={props.isOpenEditOtherInfo}
      onClose={handleClose}
      header="Edit Other Information"
      formProps={{ id: formId, onSubmit: editOtherInfoForm.onSubmit(handleSubmit) }}
      footer={<ModalFooterButton formId={formId} handleClose={handleClose} labelSubmit="Update" />}>
      <Stack className="w-full h-full">
        <ScrollArea h={650} styles={{ scrollbar: { display: "block" } }}>
          <ErrorNotification errors={props.error} />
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
                      const next = [...props.requestedOtherInfoData];
                      next[index] = { ...next[index], title: e.currentTarget.value };
                      props.setRequestedOtherInfoData(next);
                    }}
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
                      const next = [...props.requestedOtherInfoData];
                      next[index] = { ...next[index], description: e.currentTarget.value };
                      props.setRequestedOtherInfoData(next);
                    }}
                  />
                ),
              },
            ]}
            onClick={addOtherInfoRow}
            label="Add Other Information"
          />
        </ScrollArea>
      </Stack>
    </Modal>
  );
}
