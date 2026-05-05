import { ScrollArea, Stack, TextInput } from "@mantine/core";
import { Modal } from "@shared/components";
import { Table } from "../../ui/Table";
import ModalFooterButton from "@shared/ui/modals/footer";
import { useProfileStore } from "../../../store";
import { useSetTimer } from "@shared/utils/SetTimer";
import { useEditContactsForm } from "@shared/hooks/useForm/ProfileContacts";
import ErrorNotification from "@shared/components/error-toast";
import { useProfileQuery } from "@shared/api/lookups";
import { appendFormData } from "@shared/hooks/useAppendForm";

type EditContactsFormValues = ReturnType<typeof useEditContactsForm>;

interface Props {
  editContactsForm: EditContactsFormValues;
}

export function EditContactPersonsModal({ editContactsForm }: Props) {
  const { ...props } = useProfileStore();

  const { data } = useProfileQuery();
  if (!data) return undefined;

  const contactPersonInfo = props.requestedContactsData;

  const addContactsRow = () => {
    props.setRequestedContactsData([
      ...props.requestedContactsData,
      {
        name: "",
        address: "",
        contactNo: "",
        relationship: "",
      },
    ]);
  };

  const handleClose = () => props.setEditContacts(false);

  const handleSubmit = () => {
    props.setRequestedContactsData(contactPersonInfo);
    const formData = new FormData();
    appendFormData(formData, { contactPerson: contactPersonInfo });

    props.setFormData(formData);
    props.setEditContacts(false);
    props.setUpdateContacts(true);
  };

  useSetTimer(() => props.setError(""), props.isOpenEditContacts);

  const formId = "update-contacts-person";

  return (
    <Modal
      opened={props.isOpenEditContacts}
      onClose={handleClose}
      header="Edit Contacts"
      formProps={{ id: formId, onSubmit: editContactsForm.onSubmit(handleSubmit) }}
      footer={<ModalFooterButton formId={formId} handleClose={handleClose} labelSubmit="Update" />}>
      <Stack className="w-full h-full">
        <ScrollArea h={650} styles={{ scrollbar: { display: "block" } }}>
          <ErrorNotification errors={props.error} />
          <Table
            variant="form"
            records={contactPersonInfo}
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
                      const next = [...props.requestedContactsData];
                      next[index] = { ...next[index], name: event.currentTarget.value };
                      props.setRequestedContactsData(next);
                    }}
                  />
                ),
              },
              {
                accessor: "address",
                title: "Address",
                render: (row, index) => (
                  <TextInput
                    placeholder="Enter addres"
                    variant="unstyled"
                    value={row.address}
                    onChange={(event) => {
                      const next = [...props.requestedContactsData];
                      next[index] = { ...next[index], address: event.currentTarget.value };
                      props.setRequestedContactsData(next);
                    }}
                  />
                ),
              },
              {
                accessor: "contactNo",
                title: "Number",
                render: (row, index) => (
                  <TextInput
                    placeholder="Enter contact number"
                    variant="unstyled"
                    value={row.contactNo}
                    onChange={(event) => {
                      const next = [...props.requestedContactsData];
                      next[index] = { ...next[index], contactNo: event.currentTarget.value };
                      props.setRequestedContactsData(next);
                    }}
                  />
                ),
              },
              {
                accessor: "relationship",
                title: "Relationship",
                render: (row, index) => (
                  <TextInput
                    placeholder="Enter relationship"
                    variant="unstyled"
                    value={row.relationship}
                    onChange={(event) => {
                      const next = [...props.requestedContactsData];
                      next[index] = { ...next[index], relationship: event.currentTarget.value };
                      props.setRequestedContactsData(next);
                    }}
                  />
                ),
              },
            ]}
            onClick={addContactsRow}
            label="Add Contacts"
          />
        </ScrollArea>
      </Stack>
    </Modal>
  );
}
