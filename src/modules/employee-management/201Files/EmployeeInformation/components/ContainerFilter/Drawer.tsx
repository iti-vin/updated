import { useState } from "react";
import { Stack } from "@mantine/core";
import { Drawer } from "@shared/components";
import DrawerFooterButtons from "@shared/ui/drawer/footer";
import { useFiles201Store } from "@/modules/employee-management/201Files/EmployeeInformation/store";
import { placeholder } from "shared/assets/data/placeholder.json";
import { ClearableTextInput } from "@shared/components/clearable-input-field";
import DrawerFieldLabelWithClear from "@shared/ui/display/LabelWithClear";
import MultiplePillField from "@shared/components/select-fields/multiple-pill/multiple-pill";
import { FieldType } from "@shared/components/input-fields/text-input";
import { DateRangePickerInput } from "@shared/components";
import { DateTimeUtils } from "@shared/utils/DateTimeUtils";
import { BranchItems, useBranchStore } from "@shared/api/lookups/branch";
import { BranchListModal } from "@shared/modules/maintenance/Branches";
import { useEMProfileFilterForm } from "./Form";

type FormProps = ReturnType<typeof useEMProfileFilterForm>;

interface Props {
  filterForm: FormProps;
}

type BranchItem = {
  id: number;
  name: string;
};

type DepartmentItem = {
  id: number;
  name: string;
};

type DivisionItem = {
  id: number;
  name: string;
};

type PositionItem = {
  id: number;
  name: string;
};

export default function EMProfileFilterDrawer({ filterForm }: Props) {
  const store = useFiles201Store();

  const [openBranches, setOpenBranches] = useState(false);
  const { selectedBranch, setSelectedBranch, selectedBranches, setSelectedBranches } = useBranchStore();

  const [selectedDepartments, setSelectedDepartments] = useState<DepartmentItem[]>([]);
  const [selectedDivisions, setSelectedDivisions] = useState<DivisionItem[]>([]);
  const [selectedPositions, setSelectedPositions] = useState<PositionItem[]>([]);
  const [selectedEmploymentStatuses, setSelectedEmploymentStatuses] = useState<{ id: number; name: string }[]>([]);

  const submitFilter = (values: typeof filterForm.values) => {
    const formattedValues = {
      ...values,
      BranchIds: selectedBranch.length > 0 ? selectedBranch.map((b) => b.id) : null,
      DepartmentIds: selectedDepartments.length > 0 ? selectedDepartments.map((d) => d.id) : null,
      DivisionIds: selectedDivisions.length > 0 ? selectedDivisions.map((d) => d.id) : null,
      PositionIds: selectedPositions.length > 0 ? selectedPositions.map((p) => p.id) : null,
      EmploymentStatusIds: selectedEmploymentStatuses.length > 0 ? selectedEmploymentStatuses.map((e) => e.id) : null,
    };

    store.setStoredFilters({ ...store.storedFilters, ...formattedValues });
    store.setOpenDrawer(false);
  };

  const clearAllFilter = () => {
    filterForm.reset();
    setSelectedBranches([]);
    setSelectedBranch([]);
    setSelectedDepartments([]);
    setSelectedDivisions([]);
    setSelectedPositions([]);
    setSelectedEmploymentStatuses([]);
  };

  const clearFilter = (label: string) => {
    filterForm.setFieldValue(label as keyof typeof filterForm.values, "");
    if (label === "BranchIds") {
      setSelectedBranches([]);
      setSelectedBranch([]);
    }
    if (label === "DepartmentIds") setSelectedDepartments([]);
    if (label === "DivisionIds") setSelectedDivisions([]);
    if (label === "PositionIds") setSelectedPositions([]);
    if (label === "EmploymentStatusIds") setSelectedEmploymentStatuses([]);
  };

  const onHandleSelectBranch = (items: BranchItems[]) => {
    setSelectedBranches(items);
    setSelectedBranch(items.map((item) => ({ id: item.id, name: item.code })));
    setOpenBranches(false);
  };

  return (
    <Drawer
      size="xs"
      position="right"
      title="Filter By"
      opened={store.openDrawer}
      withCloseButton={false}
      onClose={() => store.setOpenDrawer(false)}
      styles={{ body: { height: "100%" } }}
      overlayProps={{ backgroundOpacity: 0, blur: 0 }}
      formProps={{ onSubmit: filterForm.onSubmit(submitFilter) }}
      footer={<DrawerFooterButtons handleClear={clearAllFilter} />}>
      <Stack className="gap-2 2xl:gap-4">
        {/* Employee Code */}
        <ClearableTextInput
          label={placeholder.employeeCode.label}
          placeholder={placeholder.employeeCode.placeholder}
          value={filterForm.values.Code ?? ""}
          onBlur={(value) => filterForm.setFieldValue("Code", value.target.value.trim() || "")}
          onClickRemove={() => filterForm.setFieldValue("Code", "")}
          form={filterForm}
          fieldName="Code"
        />

        {/* Employee Name */}
        <ClearableTextInput
          label={placeholder.employeeName.label}
          placeholder={placeholder.employeeName.placeholder}
          value={filterForm.values.Name ?? ""}
          onBlur={(value) => filterForm.setFieldValue("Name", value.target.value.trim() || "")}
          onClickRemove={() => filterForm.setFieldValue("Name", "")}
          form={filterForm}
          fieldName="Name"
        />

        {/* Designation */}
        <ClearableTextInput
          label={placeholder.designation.label}
          placeholder={placeholder.designation.placeholder}
          value={filterForm.values.Designation ?? ""}
          onBlur={(value) => filterForm.setFieldValue("Designation", value.target.value.trim() || "")}
          onClickRemove={() => filterForm.setFieldValue("Designation", "")}
          form={filterForm}
          fieldName="Designation"
        />

        {/* Date Range */}
        <Stack gap={4}>
          <DrawerFieldLabelWithClear
            label="Date Range"
            value={filterForm.values.DateFrom ? "has value" : undefined}
            onClick={() => {
              filterForm.setFieldValue("DateFrom", "");
              filterForm.setFieldValue("DateTo", "");
              filterForm.setFieldValue("DateField", "");
            }}
          />
          <DateRangePickerInput
            size="md"
            direction="column"
            dateValue={[filterForm.values.DateFrom || null, filterForm.values.DateTo || null]}
            setDateValue={(date) => {
              filterForm.setFieldValue("DateFrom", date[0] ? DateTimeUtils.isoToDateDefault(date[0]) : "");
              filterForm.setFieldValue("DateTo", date[1] ? DateTimeUtils.isoToDateDefault(date[1]) : "");
              filterForm.setFieldValue("DateField", "dateFrom");
            }}
          />
        </Stack>

        {/* Branch */}
        <Stack gap={4}>
          <DrawerFieldLabelWithClear
            label="Branch"
            value={selectedBranch?.length > 0 ? "has value" : undefined}
            onClick={() => clearFilter("BranchIds")}
          />
          <MultiplePillField<BranchItem>
            placeholder="Select branch"
            type={FieldType.LookUp}
            values={selectedBranch ?? []}
            getKey={(b) => b.id}
            getLabel={(b) => b.name}
            onRemove={(branch) => {
              setSelectedBranches(selectedBranches.filter((b) => b.id !== branch.id));
              setSelectedBranch(selectedBranch.filter((b) => b.id !== branch.id));
            }}
            onClickLookUp={() => setOpenBranches(true)}
          />
        </Stack>

        {/* Division */}
        <Stack gap={4}>
          <DrawerFieldLabelWithClear
            label="Division"
            value={selectedDivisions?.length > 0 ? "has value" : undefined}
            onClick={() => clearFilter("DivisionIds")}
          />
          <MultiplePillField<DivisionItem>
            placeholder="Select division"
            type={FieldType.LookUp}
            values={selectedDivisions ?? []}
            getKey={(d) => d.id}
            getLabel={(d) => d.name}
            onRemove={(division) => setSelectedDivisions(selectedDivisions.filter((d) => d.id !== division.id))}
            onClickLookUp={() => {}}
          />
        </Stack>

        {/* Department */}
        <Stack gap={4}>
          <DrawerFieldLabelWithClear
            label="Department"
            value={selectedDepartments?.length > 0 ? "has value" : undefined}
            onClick={() => clearFilter("DepartmentIds")}
          />
          <MultiplePillField<DepartmentItem>
            placeholder="Select department"
            type={FieldType.LookUp}
            values={selectedDepartments ?? []}
            getKey={(d) => d.id}
            getLabel={(d) => d.name}
            onRemove={(dept) => setSelectedDepartments(selectedDepartments.filter((d) => d.id !== dept.id))}
            onClickLookUp={() => {}}
          />
        </Stack>

        {/* Position */}
        <Stack gap={4}>
          <DrawerFieldLabelWithClear
            label="Position"
            value={selectedPositions?.length > 0 ? "has value" : undefined}
            onClick={() => clearFilter("PositionIds")}
          />
          <MultiplePillField<PositionItem>
            placeholder="Select position"
            type={FieldType.LookUp}
            values={selectedPositions ?? []}
            getKey={(p) => p.id}
            getLabel={(p) => p.name}
            onRemove={(pos) => setSelectedPositions(selectedPositions.filter((p) => p.id !== pos.id))}
            onClickLookUp={() => {}}
          />
        </Stack>

        {/* Employment Status */}
        <Stack gap={4}>
          <DrawerFieldLabelWithClear
            label="Employment Status"
            value={selectedEmploymentStatuses?.length > 0 ? "has value" : undefined}
            onClick={() => clearFilter("EmploymentStatusIds")}
          />
          <MultiplePillField<{ id: number; name: string }>
            placeholder="Select employment status"
            type={FieldType.LookUp}
            values={selectedEmploymentStatuses ?? []}
            getKey={(e) => e.id}
            getLabel={(e) => e.name}
            onRemove={(status) =>
              setSelectedEmploymentStatuses(selectedEmploymentStatuses.filter((e) => e.id !== status.id))
            }
            onClickLookUp={() => {}}
          />
        </Stack>
      </Stack>

      <BranchListModal
        opened={openBranches}
        onClose={() => setOpenBranches(false)}
        selectedBranches={selectedBranches}
        setSelectedBranches={setSelectedBranches}
        onSelect={onHandleSelectBranch}
        selectionMode="multiple"
      />
    </Drawer>
  );
}
