import { profileOtherInfoFormValues, useEditOtherInfoForm } from "@shared/hooks/useForm/ProfileOtherInfo";
import { useProfileStore } from "../../../store";
import { AlertName } from "../alert/SuccessAlert";
import { queryClient } from "@/services/client";
import { useOtherInfoMutation } from "../../../api/mutation";
import Confirmation from "@shared/ui/modals/confirmation";
import { Table } from "../../ui/Table";
import { ScrollArea } from "@mantine/core";

type FormProps = ReturnType<typeof useEditOtherInfoForm>;

interface Props {
  editOtherInfoForm: FormProps;
}

export function UpdateOtherInfoConfirmation({ editOtherInfoForm }: Props) {
  const { ...props } = useProfileStore();

  const handleBack = () => {
    props.setUpdateOtherInfo(false);
    props.setEditOtherInfo(true);
  };

  const handleSubmit = () => {
    props.setUpdateOtherInfo(false);
    props.setSuccessAlert(AlertName.OthersInfo);
    queryClient.invalidateQueries({ queryKey: ["profile"] });
    props.setRequestedOtherInfoData(profileOtherInfoFormValues);
    editOtherInfoForm.reset();
    props.setRequestedOtherInfoData([{ title: "", description: "" }]);
  };

  const { mutate: updateOtherInfo, isPending } = useOtherInfoMutation({
    onSuccess: handleSubmit,
    formData: props.formData,
  });

  return (
    <Confirmation
      opened={props.isOpenUpdateOtherInfo}
      onClose={handleBack}
      variant="warning"
      title="Update Information"
      isLoading={isPending}
      size="xl"
      yes={{ onClick: () => updateOtherInfo(), title: "Update" }}
      no={{
        onClick: handleBack,
        title: "Back",
      }}>
      <ScrollArea h={500} styles={{ scrollbar: { display: "block" } }}>
        <Table
          records={props.requestedOtherInfoData}
          noRecordsText="No other information found."
          columns={[
            { accessor: "title", title: "Title" },
            { accessor: "description", title: "Description" },
          ]}
        />
      </ScrollArea>
    </Confirmation>
  );
}
