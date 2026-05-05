import Confirmation from "@shared/ui/modals/confirmation";
import { queryClient } from "@/services/client";
import { ScrollArea } from "@mantine/core";
import { DateTimeUtils } from "@shared/utils/DateTimeUtils";
import {
  erEmploymentHistoryFormValues,
  useEditEREmploymentHistoryForm,
} from "@shared/hooks/useForm/EREmploymentHistories";
import { useFiles201Store } from "../../../store";
import { ModalName } from "../../../constant";
import { useEPEmploymentHistoryMutation } from "../../../api/mutation";
import { Table } from "@shared/components/user-details/ui/Table";
import { placeholder } from "shared/assets/data/placeholder.json";
import { EMQueryName } from "../../../queries";

type FormProps = ReturnType<typeof useEditEREmploymentHistoryForm>;

interface Props {
  form: FormProps;
}

export function UpdateEmploymentHistoryConfirmation({ form }: Props) {
  const store = useFiles201Store();

  const handleBack = () => {
    store.setConfirmation("");
    store.setDialog(ModalName.EmploymentHistories);
  };

  const handleSubmit = () => {
    store.setConfirmation("");
    store.setSuccessAlert(ModalName.EmploymentHistories);
    queryClient.invalidateQueries({ queryKey: [EMQueryName.ERProfileById] });
    store.setRequestEmploymentHistoryData(erEmploymentHistoryFormValues);
    form.reset();
    store.setError("");
  };

  const { mutate: updateEmploymentHistory, isPending } = useEPEmploymentHistoryMutation({
    onSuccess: handleSubmit,
    formData: store.formData,
    id: store.selectedEmployeeId!,
  });

  return (
    <Confirmation
      opened={store.openConfirmation === ModalName.EmploymentHistories}
      onClose={handleBack}
      variant="warning"
      title="Update Information"
      isLoading={isPending}
      size="xl"
      yes={{
        onClick: () => updateEmploymentHistory(),
        title: "Update",
      }}
      no={{
        onClick: handleBack,
        title: "Back",
      }}>
      <ScrollArea h={500} styles={{ scrollbar: { display: "block" } }}>
        <Table
          records={store.requestEmploymentHistoryData}
          columns={[
            { accessor: "company", title: placeholder.company.label },
            { accessor: "employeeStatus", title: placeholder.employeeStatus.label },
            { accessor: "salary", title: placeholder.salary.label },
            { accessor: "position", title: placeholder.positon.label },
            {
              accessor: "startDate",
              title: placeholder.startDate.label,
              render: (row) => (row.startDate ? DateTimeUtils.getIsoDateFullWord(row.startDate) : null),
            },
            {
              accessor: "endDate",
              title: placeholder.endDate.label,
              render: (row) => (row.endDate ? DateTimeUtils.getIsoDateFullWord(row.endDate) : null),
            },
            { accessor: "reason", title: placeholder.reasonForLeaving.label },
          ]}
        />
      </ScrollArea>
    </Confirmation>
  );
}
