import { erOtherInfoFormValues, useEditEROtherInfoForm } from "@shared/hooks/useForm/EROtherInfo";
import { useFiles201Store } from "../../../store";
import { AlertName } from "../alert/SuccessAlert";
import { queryClient } from "@/services/client";
import { useEROtherInformationMutation } from "../../../api/mutation";
import Confirmation from "@shared/ui/modals/confirmation";
import { ScrollArea } from "@mantine/core";
import { Table } from "@/modules/user/Profile/components/ui/Table";
import { EMQueryName } from "../../../queries";

type FormProps = ReturnType<typeof useEditEROtherInfoForm>;

interface Props {
  form: FormProps;
}

export function UpdateEROtherInfoConfirmation({ form }: Props) {
  const store = useFiles201Store();

  const handleBack = () => {
    store.setUpdateOtherInformation(false);
    store.setEditOtherInformation(true);
  };

  const handleSubmit = () => {
    store.setUpdateOtherInformation(false);
    store.setSuccessAlert(AlertName.OtherInfo);
    queryClient.invalidateQueries({ queryKey: [EMQueryName.ERProfileById] });
    store.setRequestedOtherInformationData(erOtherInfoFormValues);
    form.reset();
    store.setError("");
  };

  const { mutate: updateOtherInfo, isPending } = useEROtherInformationMutation({
    id: store.selectedEmployeeId!,
    formData: store.formData,
    onSuccess: handleSubmit,
  });

  return (
    <Confirmation
      opened={store.isOpenUpdateOtherInformation}
      onClose={handleBack}
      isLoading={isPending}
      variant="warning"
      title="Update Information?"
      yes={{ onClick: updateOtherInfo, title: "Submit" }}
      no={{ onClick: handleBack, title: "Keep Editing" }}>
      <ScrollArea h={500} styles={{ scrollbar: { display: "block" } }}>
        <Table
          noRecordsText="No other information found"
          records={store.requestedOtherInformationData}
          columns={[
            { accessor: "title", title: "Title" },
            { accessor: "description", title: "Description" },
          ]}
        />
      </ScrollArea>
    </Confirmation>
  );
}
