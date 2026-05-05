import {
  profileEducationalFormValues,
  useEditEducationalForm,
} from "@shared/hooks/useForm/ProfileEducationalAttainment";
import { useProfileStore } from "../../../store";
import { AlertName } from "../alert/SuccessAlert";
import { queryClient } from "@/services/client";
import { useEducationalMutation } from "../../../api/mutation";
import Confirmation from "@shared/ui/modals/confirmation";
import { ScrollArea } from "@mantine/core";
import { Table } from "../../ui/Table";

type FormProps = ReturnType<typeof useEditEducationalForm>;

interface Props {
  editEducationalForm: FormProps;
}

export function UpdateEducationalConfirmation({ editEducationalForm }: Props) {
  const { ...props } = useProfileStore();

  const handleBack = () => {
    props.setUpdateEducationalAttainment(false);
    props.setEditEducationalAttainment(true);
  };

  const handleSubmit = () => {
    props.setUpdateEducationalAttainment(false);
    props.setSuccessAlert(AlertName.EducationalAttainment);
    queryClient.invalidateQueries({ queryKey: ["profile"] });
    editEducationalForm.reset();
    props.setRequestedEducationalData(profileEducationalFormValues);
  };

  const { mutate: updateEducational, isPending } = useEducationalMutation({
    onSuccess: handleSubmit,
    formData: props.formData,
  });

  return (
    <Confirmation
      opened={props.isOpenUpdateEducationalAttainment}
      onClose={handleBack}
      variant="warning"
      title="Update Information"
      isLoading={isPending}
      size="xl"
      yes={{
        onClick: () => updateEducational(),
        title: "Update",
      }}
      no={{
        onClick: handleBack,
        title: "Back",
      }}>
      <ScrollArea h={500} styles={{ scrollbar: { display: "block" } }}>
        <Table
          noRecordsText="No educational attainment found."
          records={props.requestedEducationalData}
          columns={[
            { accessor: "course", title: "Course" },
            { accessor: "school", title: "School" },
            { accessor: "address", title: "Address" },
            { accessor: "attainment.name", title: "Attainment" },
            { accessor: "attainmentStatus.name", title: "Attainment Status" },
            { accessor: "yearFrom", title: "Year From" },
            { accessor: "yearTo", title: "Year To" },
          ]}
        />
      </ScrollArea>
    </Confirmation>
  );
}
