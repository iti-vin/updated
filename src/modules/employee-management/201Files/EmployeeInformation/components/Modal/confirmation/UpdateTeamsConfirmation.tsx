import Confirmation from "@shared/ui/modals/confirmation";
import { ScrollArea } from "@mantine/core";
import { useFiles201Store } from "../../../store";
import { ModalName } from "../../../constant";
import { Table } from "@shared/components/user-details/ui/Table";
import { placeholder } from "shared/assets/data/placeholder.json";
import { useEditERTeamsForm } from "@shared/hooks/useForm/ERTeams";
import { queryClient } from "@/services/client";
import { useERTeamsMutation } from "../../../api/mutation";
import { toTitleCase } from "@shared/utils/sharedUtils";
import { EMQueryName } from "../../../queries";

type FormProps = ReturnType<typeof useEditERTeamsForm>;

interface Props {
  form: FormProps;
}

export function UpdateTeamsConfirmation({ form }: Props) {
  const store = useFiles201Store();

  const handleBack = () => {
    store.setConfirmation("");
    store.setDialog(ModalName.Teams);
  };

  const handleSubmit = () => {
    store.setConfirmation("");
    store.setSuccessAlert(ModalName.Teams);
    store.setRequestedTeamsData([]);
    store.setRemovedTeamIds([]);
    queryClient.invalidateQueries({ queryKey: [EMQueryName.ERProfileById] });
    form.reset();
    store.setError("");
  };

  const { mutate: updateTeams, isPending } = useERTeamsMutation({
    onSuccess: handleSubmit,
    formData: store.formData,
    id: store.selectedEmployeeId!,
  });

  return (
    <Confirmation
      opened={store.openConfirmation === ModalName.Teams}
      onClose={handleBack}
      variant="warning"
      title="Update Information"
      isLoading={isPending}
      size="xl"
      yes={{
        onClick: () => updateTeams(),
        title: "Update",
      }}
      no={{
        onClick: handleBack,
        title: "Back",
      }}>
      <ScrollArea h={500} styles={{ scrollbar: { display: "block" } }}>
        <Table
          records={store.requestedTeamsData || []}
          columns={[
            { accessor: "member.name", title: placeholder.employeeName.label, render: (row) => row.member.name },
            { accessor: "member.code", title: placeholder.employeeCode.label },
            {
              accessor: "company.name",
              title: placeholder.company.label,
              render: (row) => (row.company.name ? toTitleCase(row.company.name) : ""),
            },
            {
              accessor: "branch.name",
              title: placeholder.branch.label,
              render: (row) => (row.branch.name ? toTitleCase(row.branch.name) : ""),
            },
            {
              accessor: "department.name",
              title: placeholder.department.label,
              render: (row) => (row.department.name ? toTitleCase(row.department.name) : ""),
            },
          ]}
        />
      </ScrollArea>
    </Confirmation>
  );
}
