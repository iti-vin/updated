import Confirmation from "@shared/ui/modals/confirmation";
import { queryClient } from "@/services/client";
import { ScrollArea } from "@mantine/core";
import { DateTimeUtils } from "@shared/utils/DateTimeUtils";
import { erDependentsFormValues, useEditERDependentForm } from "@shared/hooks/useForm/ERDependents";
import { useFiles201Store } from "../../../store";
import { ModalName } from "../../../constant";
import { useEPDependentsMutation } from "../../../api/mutation";
import { Table } from "@shared/components/user-details/ui/Table";
import { EMQueryName } from "../../../queries";

type FormProps = ReturnType<typeof useEditERDependentForm>;

interface Props {
  form: FormProps;
}

export function UpdateDependentsConfirmation({ form }: Props) {
  const store = useFiles201Store();

  const handleBack = () => {
    store.setConfirmation("");
    store.setDialog(ModalName.Dependents);
  };

  const handleSubmit = () => {
    store.setConfirmation("");
    store.setSuccessAlert(ModalName.Dependents);
    queryClient.invalidateQueries({ queryKey: [EMQueryName.ERProfileById] });
    store.setRequestDependentsData(erDependentsFormValues);
    form.reset();
    store.setError("");
  };

  const { mutate: updateDependents, isPending } = useEPDependentsMutation({
    onSuccess: handleSubmit,
    formData: store.formData,
    id: store.selectedEmployeeId!,
  });

  return (
    <Confirmation
      opened={store.openConfirmation === ModalName.Dependents}
      onClose={handleBack}
      variant="warning"
      title="Update Information?"
      isLoading={isPending}
      size="xl"
      yes={{
        onClick: () => updateDependents(),
        title: "Update",
      }}
      no={{
        onClick: handleBack,
        title: "Back",
      }}>
      <ScrollArea h={500} styles={{ scrollbar: { display: "block" } }}>
        <Table
          records={store.requestDependentsData}
          columns={[
            { accessor: "name", title: "Name" },
            { accessor: "relationship", title: "Relationship" },
            {
              accessor: "birthDate",
              title: "Date of Birth",
              render: (row) => (row.birthDate ? DateTimeUtils.getIsoDateFullWord(row.birthDate) : null),
            },
            { accessor: "gender.name", title: "Gender" },
            { accessor: "civilStatus.name", title: "Civil Status" },
            { accessor: "studying", title: "Is Studying", render: (row) => (row.studying ? "Yes" : "No") },
          ]}
        />
      </ScrollArea>
    </Confirmation>
  );
}
