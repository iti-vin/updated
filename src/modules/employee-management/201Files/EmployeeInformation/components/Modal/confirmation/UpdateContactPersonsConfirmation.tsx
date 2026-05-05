import { ScrollArea } from "@mantine/core";
import Confirmation from "@shared/ui/modals/confirmation";
import { queryClient } from "@/services/client";
import { erContactFormValues, useEditERContactForm } from "@shared/hooks/useForm/ERContacts";
import { useFiles201Store } from "../../../store";
import { ModalName } from "../../../constant";
import { useEPContactsMutation } from "../../../api/mutation";
import { Table } from "@shared/components/user-details/ui/Table";
import { placeholder } from "shared/assets/data/placeholder.json";
import { EMQueryName } from "../../../queries";

type FormProps = ReturnType<typeof useEditERContactForm>;

interface Props {
  form: FormProps;
}

export function UpdateContactPersonsConfirmation({ form }: Props) {
  const store = useFiles201Store();

  const handleBack = () => {
    store.setConfirmation("");
    store.setDialog(ModalName.Contacts);
  };

  const handleSubmit = () => {
    store.setConfirmation("");
    store.setSuccessAlert(ModalName.Contacts);
    queryClient.invalidateQueries({ queryKey: [EMQueryName.ERProfileById] });
    store.setRequestContactsData(erContactFormValues);
    form.reset();
    store.setError("");
  };

  const { mutate: updateContacPersons, isPending } = useEPContactsMutation({
    onSuccess: handleSubmit,
    formData: store.formData,
    id: store.selectedEmployeeId!,
  });

  return (
    <Confirmation
      opened={store.openConfirmation === ModalName.Contacts}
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
          records={store.requestContactsData}
          columns={[
            { accessor: "name", title: placeholder.name.label },
            { accessor: "address", title: placeholder.address.label },
            { accessor: "contactNo", title: placeholder.number.label },
            { accessor: "relationship", title: placeholder.relationship.label },
          ]}
        />
      </ScrollArea>
    </Confirmation>
  );
}
