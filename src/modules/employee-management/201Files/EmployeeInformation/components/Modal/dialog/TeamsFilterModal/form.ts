import { useForm } from "@mantine/form";
import { useFiles201Store } from "../../../../store";

export interface FilterFormProps {
  RequestBranchId: number | null;
  DivisionId: number | null;
  DeptId: number | null;
  SectionId: number | null;
  PositionId: number | null;
  DesignationId: number | null;
}

export const filterFormValues: FilterFormProps = {
  RequestBranchId: null,
  DivisionId: null,
  DeptId: null,
  SectionId: null,
  PositionId: null,
  DesignationId: null,
};

export const useTeamsFilterForm = () => {
  const store = useFiles201Store();

  return useForm<FilterFormProps>({
    mode: "uncontrolled",
    initialValues: {
      RequestBranchId: store.selectedBranchRecord?.[0]?.id ?? null,
      DivisionId: store.selectedDivisionRecord?.[0]?.id ?? null,
      DeptId: store.selectedDepartmentRecord?.[0]?.id ?? null,
      SectionId: store.selectedSectionRecord?.[0]?.id ?? null,
      PositionId: store.selectedPositionLevelRecord?.[0]?.id ?? null,
      DesignationId: store.selectedDesignationRecord?.[0]?.id ?? null,
    },
  });
};
