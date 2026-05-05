import { ScrollArea, Stack, TextInput } from "@mantine/core";
import { Modal } from "@shared/components";
import ModalFooterButton from "@shared/ui/modals/footer";
import ErrorNotification from "@shared/components/error-toast";
import { appendFormData } from "@shared/hooks/useAppendForm";
import { useEditERContactForm } from "@shared/hooks/useForm/ERContacts";
import { useFiles201Store } from "../../../store";
import { ModalName } from "../../../constant";
import { Table } from "@shared/components/user-details/ui/Table";
import { useEMProfileByIdQuery } from "../../../queries";
import { useEffect } from "react";
import { inputStyle } from "../../../utils";
import { DiscardConfirmation } from "../confirmation";

type EditContactsFormValues = ReturnType<typeof useEditERContactForm>;

interface Props {
  form: EditContactsFormValues;
}

export function EditContactPersonsModal({ form }: Props) {
  const store = useFiles201Store();
  const contactPersonInfo = store.requestContactsData;

  const { data: existingValue } = useEMProfileByIdQuery(store.selectedEmployeeId!);

  const openModal = store.openDialog === ModalName.Contacts;
  const contacts = existingValue?.personalInformation.contactPersons;

  useEffect(() => {
    if (!openModal || !store.selectedEmployeeId) return;
    if (!contacts) return;
    if (form.isDirty()) return;

    store.setRequestContactsData(contacts);
  }, [openModal, store.selectedEmployeeId, contacts]);

  if (!existingValue) return undefined;

  const addContactsRow = () => {
    store.setRequestContactsData([
      ...store.requestContactsData,
      {
        name: "",
        address: "",
        contactNo: "",
        relationship: "",
      },
    ]);
  };

  const handleClose = () => {
    if (form.isDirty()) {
      store.setDiscardConfirmation(ModalName.Contacts);
      return;
    }
    store.setDialog("");
    store.setViewRecord(true);
    store.setError("");
  };

  const handleSubmit = () => {
    store.setRequestContactsData(contactPersonInfo);
    const formData = new FormData();
    appendFormData(formData, { Contacts: contactPersonInfo });

    store.setFormData(formData);
    store.setDialog("");
    store.setConfirmation(ModalName.Contacts);
  };

  const formId = "update-contacts-person";

  return (
    <Modal
      opened={store.openDialog === ModalName.Contacts}
      onClose={handleClose}
      header="Edit Contacts"
      formProps={{ id: formId, onSubmit: form.onSubmit(handleSubmit) }}
      footer={<ModalFooterButton formId={formId} handleClose={handleClose} labelSubmit="Update" />}>
      <Stack className="w-full h-full">
        <ScrollArea h={650} styles={{ scrollbar: { display: "block" } }}>
          <ErrorNotification errors={store.error} />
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
                      const next = [...store.requestContactsData];
                      next[index] = { ...next[index], name: event.currentTarget.value };
                      store.setRequestContactsData(next);
                    }}
                    classNames={inputStyle}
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
                      const next = [...store.requestContactsData];
                      next[index] = { ...next[index], address: event.currentTarget.value };
                      store.setRequestContactsData(next);
                    }}
                    classNames={inputStyle}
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
                      const next = [...store.requestContactsData];
                      next[index] = { ...next[index], contactNo: event.currentTarget.value };
                      store.setRequestContactsData(next);
                    }}
                    classNames={inputStyle}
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
                      const next = [...store.requestContactsData];
                      next[index] = { ...next[index], relationship: event.currentTarget.value };
                      store.setRequestContactsData(next);
                    }}
                    classNames={inputStyle}
                  />
                ),
              },
            ]}
            onClick={addContactsRow}
            label="Add Contacts"
          />
        </ScrollArea>
      </Stack>

      <DiscardConfirmation
        opened={store.isOpenDiscardConfirmation === ModalName.Contacts}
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
