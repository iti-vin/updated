import Confirmation from "@shared/ui/modals/confirmation";
import { queryClient } from "@/services/client";
import { ScrollArea } from "@mantine/core";
import { useFiles201Store } from "../../../store";
import { ModalName } from "../../../constant";
import { Table } from "@shared/components/user-details/ui/Table";
import { erEducationalFormValues, useEditEREducationForm } from "@shared/hooks/useForm/EREducational";
import { useEPEducationalMutation } from "../../../api/mutation";
import { placeholder } from "shared/assets/data/placeholder.json";
import { EMQueryName } from "../../../queries";

type FormProps = ReturnType<typeof useEditEREducationForm>;

interface Props {
  form: FormProps;
}

export function UpdateEducationalConfirmation({ form }: Props) {
  const store = useFiles201Store();

  const handleBack = () => {
    store.setConfirmation("");
    store.setDialog(ModalName.Educational);
  };

  const handleSubmit = () => {
    store.setConfirmation("");
    store.setSuccessAlert(ModalName.Educational);
    queryClient.invalidateQueries({ queryKey: [EMQueryName.ERProfileById] });
    store.setRequestEducationalData(erEducationalFormValues);
    form.reset();
    store.setError("");
  };

  const { mutate: updateDependents, isPending } = useEPEducationalMutation({
    onSuccess: handleSubmit,
    formData: store.formData,
    id: store.selectedEmployeeId!,
  });

  return (
    <Confirmation
      opened={store.openConfirmation === ModalName.Educational}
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
          records={store.requestEducationalData}
          columns={[
            { accessor: "course", title: placeholder.course.label },
            { accessor: "school", title: placeholder.school.label },
            {
              accessor: "address",
              title: placeholder.address.label,
            },
            { accessor: "attainment.name", title: placeholder.attainment.label },
            { accessor: "attainmentStatus.name", title: placeholder.attainmentStatus.label },
            { accessor: "yearFrom", title: placeholder.yearFrom.label },
            { accessor: "yearTo", title: placeholder.yearTo.label },
          ]}
        />
      </ScrollArea>
    </Confirmation>
  );
}
