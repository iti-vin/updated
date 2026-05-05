import { ScrollArea } from "@mantine/core";
import Confirmation from "@shared/ui/modals/confirmation";
import { Table } from "../../ui/Table";
import { useProfileStore } from "../../../store";
import { profileContactsValues, useEditContactsForm } from "@shared/hooks/useForm/ProfileContacts";
import { AlertName } from "../alert/SuccessAlert";
import { queryClient } from "@/services/client";
import { useContactPersonsMutation } from "../../../api/mutation";

type FormProps = ReturnType<typeof useEditContactsForm>;

interface Props {
  editContactsForm: FormProps;
}

export function UpdateContactPersonsConfirmation({ editContactsForm }: Props) {
  const { ...props } = useProfileStore();

  const handleBack = () => {
    props.setUpdateContacts(false);
    props.setEditContacts(true);
  };

  const handleSubmit = () => {
    props.setUpdateContacts(false);
    props.setSuccessAlert(AlertName.ContactPersons);
    queryClient.invalidateQueries({ queryKey: ["profile"] });
    props.setRequestedContactsData(profileContactsValues);
    editContactsForm.reset();
  };

  const { mutate: updateContacPersons, isPending } = useContactPersonsMutation({
    onSuccess: handleSubmit,
    formData: props.formData,
  });

  return (
    <Confirmation
      opened={props.isOpenUpdateContacts}
      onClose={handleBack}
      variant="warning"
      title="Update Information?"
      isLoading={isPending}
      size="xl"
      yes={{
        onClick: () => updateContacPersons(),
        title: "Update",
      }}
      no={{
        onClick: handleBack,
        title: "Back",
      }}>
      <ScrollArea h={500} styles={{ scrollbar: { display: "block" } }}>
        <Table
          records={props.requestedContactsData}
          columns={[
            { accessor: "name", title: "Name" },
            { accessor: "address", title: "Address" },
            { accessor: "contactNo", title: "Number" },
            { accessor: "relationship", title: "Relationship" },
          ]}
        />
      </ScrollArea>
    </Confirmation>
  );
}
