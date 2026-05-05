import { profileDependentsFormValues, useEditDependentsForm } from "@shared/hooks/useForm/ProfileDependents";
import Confirmation from "@shared/ui/modals/confirmation";
import { useProfileStore } from "../../../store";
import { AlertName } from "../alert/SuccessAlert";
import { queryClient } from "@/services/client";
import { useDependentsMutation } from "../../../api/mutation";
import { ScrollArea } from "@mantine/core";
import { Table } from "../../ui/Table";
import { DateTimeUtils } from "@shared/utils/DateTimeUtils";

type FormProps = ReturnType<typeof useEditDependentsForm>;

interface Props {
  editDependentsForm: FormProps;
}

export function UpdateDependentsConfirmation({ editDependentsForm }: Props) {
  const { ...props } = useProfileStore();

  const handleBack = () => {
    props.setUpdateDependents(false);
    props.setEditDependents(true);
  };

  const handleSubmit = () => {
    props.setUpdateDependents(false);
    props.setSuccessAlert(AlertName.Dependents);
    queryClient.invalidateQueries({ queryKey: ["profile"] });
    props.setRequestedDependentsData(profileDependentsFormValues);
    editDependentsForm.reset();
  };

  const { mutate: updateDependents, isPending } = useDependentsMutation({
    onSuccess: handleSubmit,
    formData: props.formData,
  });

  return (
    <Confirmation
      opened={props.isOpenUpdateDependents}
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
          records={props.requestedDependentsData}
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
