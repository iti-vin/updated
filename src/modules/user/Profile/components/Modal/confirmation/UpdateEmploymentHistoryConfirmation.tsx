import Confirmation from "@shared/ui/modals/confirmation";
import { useProfileStore } from "../../../store";
import { AlertName } from "../alert/SuccessAlert";
import { queryClient } from "@/services/client";
import {
  profileEmploymentHistoryFormValues,
  useEditEmploymentHistoryForm,
} from "@shared/hooks/useForm/ProfileEmploymentHistory";
import { useEmploymentHistoryMutation } from "../../../api/mutation";
import { ScrollArea } from "@mantine/core";
import { Table } from "../../ui/Table";
import { DateTimeUtils } from "@shared/utils/DateTimeUtils";

type FormProps = ReturnType<typeof useEditEmploymentHistoryForm>;

interface Props {
  editEmploymentHistory: FormProps;
}

export function UpdateEmploymentHistoryConfirmation({ editEmploymentHistory }: Props) {
  const { ...props } = useProfileStore();

  const handleBack = () => {
    props.setUpdateEmploymentHistory(false);
    props.setEditEmploymentHistory(true);
  };

  const handleSubmit = () => {
    props.setUpdateEmploymentHistory(false);
    props.setSuccessAlert(AlertName.EmploymentHistory);
    queryClient.invalidateQueries({ queryKey: ["profile"] });
    props.setRequestedEmploymentHistoryData(profileEmploymentHistoryFormValues);
    editEmploymentHistory.reset();
  };

  const { mutate: updateEmploymentHistory, isPending } = useEmploymentHistoryMutation({
    onSuccess: handleSubmit,
    formData: props.formData,
  });

  return (
    <Confirmation
      opened={props.isOpenUpdateEmploymentHistory}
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
          records={props.requestedEmploymentHistoryData}
          columns={[
            { accessor: "company", title: "Company" },
            { accessor: "employeeStatus", title: "Employee Status" },
            { accessor: "salary", title: "Salary" },
            { accessor: "position", title: "Position" },
            {
              accessor: "startDate",
              title: "Start Date",
              render: (row) => (row.startDate ? DateTimeUtils.getIsoDateFullWord(row.startDate) : null),
            },
            {
              accessor: "endDate",
              title: "End Date",
              render: (row) => (row.endDate ? DateTimeUtils.getIsoDateFullWord(row.endDate) : null),
            },
            { accessor: "reason", title: "Reason for Living" },
          ]}
        />
      </ScrollArea>
    </Confirmation>
  );
}
