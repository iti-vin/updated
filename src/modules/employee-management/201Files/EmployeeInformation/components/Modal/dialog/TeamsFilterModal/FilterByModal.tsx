import { Modal } from "@shared/components";
import ModalFooterButton from "@shared/ui/modals/footer";
import { ModalName } from "../../../../constant";
import { useTeamsFilterForm } from "./form";
import { queryClient } from "@/services/client";
import { Table } from "@shared/components/user-details/ui/Table";
import { EMQueryName } from "../../../../queries";
import { useFiles201Store } from "../../../../store";
import { FilterPill } from "../../../../ui";

type FilterType = "Branch" | "Division" | "Department" | "Section" | "Position Group" | "Designation";

type FormProps = ReturnType<typeof useTeamsFilterForm>;

interface Props {
  form: FormProps;
}
export function FilterByModal({ form }: Props) {
  const store = useFiles201Store();

  const handleClose = () => {
    store.setDialog(ModalName.Teams);
  };

  const handleOpenModal = (type: string) => {
    store.setDialog("");

    switch (type) {
      case "Branch":
        store.setBranchList(true);
        break;
      case "Division":
        store.setDivisionList(true);
        break;
      case "Department":
        store.setDepartmentList(true);
        break;
      case "Section":
        store.setSectionList(true);
        break;
      case "Position Group":
        store.setPositionLevelList(true);
        break;
      case "Designation":
        store.setDesignationList(true);
        break;
    }
  };

  const records: { filterBy: FilterType }[] = [
    { filterBy: "Branch" },
    { filterBy: "Division" },
    { filterBy: "Department" },
    { filterBy: "Section" },
    { filterBy: "Position Group" },
    { filterBy: "Designation" },
  ];

  const filterValueMap: Record<FilterType, string | undefined> = {
    Branch: store.selectedBranchRecord?.[0]?.name,
    Division: store.selectedDivisionRecord?.[0]?.name,
    Department: store.selectedDepartmentRecord?.[0]?.name,
    Section: store.selectedSectionRecord?.[0]?.name,
    "Position Group": store.selectedPositionLevelRecord?.[0]?.name,
    Designation: store.selectedDesignationRecord?.[0]?.name,
  };

  const formId = "filter-teams";

  const handleSubmit = async () => {
    await queryClient.refetchQueries({
      queryKey: [EMQueryName.EMTeams],
    });

    store.setDialog(ModalName.Teams);
  };

  const handleRemovePill = (type: FilterType) => {
    switch (type) {
      case "Branch":
        store.setSelectedBranchRecord([]);
        form.setFieldValue("RequestBranchId", null);
        break;
      case "Division":
        store.setSelectedDivisionRecord([]);
        form.setFieldValue("DivisionId", null);
        break;
      case "Department":
        store.setSelectedDepartmentRecord([]);
        form.setFieldValue("DeptId", null);
        break;
      case "Section":
        store.setSelectedSectionRecord([]);
        form.setFieldValue("SectionId", null);
        break;
      case "Position Group":
        store.setSelectedPositionLevelRecord([]);
        form.setFieldValue("PositionId", null);
        break;
      case "Designation":
        store.setSelectedDesignationRecord([]);
        form.setFieldValue("DesignationId", null);
        break;
    }
  };

  return (
    <Modal
      size="md"
      header="Filter By"
      onClose={handleClose}
      opened={store.openDialog === ModalName.FilterBy}
      formProps={{ id: formId, onSubmit: form.onSubmit(handleSubmit) }}
      footer={<ModalFooterButton formId={formId} labelSubmit="Update" handleClose={handleClose} />}>
      <Table
        variant="form"
        records={records}
        columns={[
          { accessor: "filterBy", title: "Filter By" },
          {
            accessor: "filterValue",
            title: "Filter Value",
            render: (row) => (
              <div onClick={() => handleOpenModal(row.filterBy)}>
                <FilterPill
                  value={filterValueMap[row.filterBy] || "All"}
                  onRemove={() => handleRemovePill(row.filterBy)}
                />
              </div>
            ),
          },
        ]}
      />
    </Modal>
  );
}
