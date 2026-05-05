import { Flex, Pill, Text } from "@mantine/core";
import Filter from "@/layout/main/container/filter";
import FilterChip from "@shared/ui/drawer/chip";
import { useFiles201Store } from "@/modules/employee-management/201Files/EmployeeInformation/store";
import { useBranchStore } from "@shared/api/lookups/branch";
import { useBranchLookUp } from "@shared/api/lookups";
import { AbbreviatedMonthDateRange } from "@shared/utils/DateTimeUtils";
import EMProfileFilterDrawer from "./Drawer";
import { useEMProfileFilterForm } from "./Form";

interface Props {
  refreshClick?: () => void;
}

export function ContainerFilter({ refreshClick }: Props) {
  const filterForm = useEMProfileFilterForm();
  const store = useFiles201Store();
  const { selectedBranches, setSelectedBranches, selectedBranch, setSelectedBranch } = useBranchStore();
  const { data } = useBranchLookUp();

  const clearFilter = (label: string) => {
    store.setStoredFilters({ ...store.storedFilters, [label]: undefined });
    filterForm.setFieldValue(label as keyof typeof filterForm.values, "");
  };

  const clearDateRange = () => {
    filterForm.setFieldValue("DateFrom", "");
    filterForm.setFieldValue("DateTo", "");
    filterForm.setFieldValue("DateField", "");
    store.setStoredFilters({
      ...store.storedFilters,
      DateField: undefined,
      DateFrom: undefined,
      DateTo: undefined,
    });
  };

  const onHandleClearAllFilter = () => {
    filterForm.reset();
    setSelectedBranches([]);
    setSelectedBranch([]);
    store.setStoredFilters({});
  };

  const onHandleRefreshClick = () => {
    refreshClick?.();
    filterForm.reset();
    setSelectedBranches([]);
    setSelectedBranch([]);
    store.setStoredFilters({});
  };

  return (
    <Filter
      openDrawer={() => store.setOpenDrawer(true)}
      onClear={onHandleClearAllFilter}
      onRefetch={onHandleRefreshClick}
      drawerContent={<EMProfileFilterDrawer filterForm={filterForm} />}>
      <Flex justify="start" align="start" className="w-full h-full">
        {store.storedFilters?.Code && (
          <FilterChip label="Employee Code" value={store.storedFilters.Code} onRemove={() => clearFilter("Code")} />
        )}

        {store.storedFilters?.Name && (
          <FilterChip label="Employee Name" value={store.storedFilters.Name} onRemove={() => clearFilter("Name")} />
        )}

        {store.storedFilters?.Designation && (
          <FilterChip
            label="Designation"
            value={store.storedFilters.Designation}
            onRemove={() => clearFilter("Designation")}
          />
        )}

        {store.storedFilters?.DateField && store.storedFilters?.DateFrom && store.storedFilters?.DateTo && (
          <FilterChip
            label="Date Range"
            value={AbbreviatedMonthDateRange(store.storedFilters.DateFrom, store.storedFilters.DateTo)}
            onRemove={clearDateRange}
          />
        )}

        {store.storedFilters?.BranchIds?.length > 0 && data?.items?.length! > 0 && (
          <Flex direction="row" align="center" gap={7} mx={8}>
            <Text className="text-[13px] font-bold text-[#6d6d6d] whitespace-nowrap">Branch:</Text>
            {store.storedFilters.BranchIds.map((branchId: number) => {
              const branch = data!.items.find((b) => Number(b.id) === branchId);
              if (!branch) return null;
              return (
                <Pill
                  key={branchId}
                  withRemoveButton
                  onRemove={() => {
                    const updatedIds = store.storedFilters.BranchIds.filter((id: number) => id !== branchId);
                    store.setStoredFilters({
                      ...store.storedFilters,
                      BranchIds: updatedIds.length > 0 ? updatedIds : undefined,
                    });
                    setSelectedBranches(selectedBranches.filter((b) => b.id !== branchId));
                    setSelectedBranch(selectedBranch.filter((b) => b.id !== branchId));
                  }}
                  classNames={{
                    root: "bg-[#eeeeee] border-[#a8a8a8] border",
                    label: "text-[#6D6D6D] font-semibold",
                  }}>
                  {branch.code}
                </Pill>
              );
            })}
            <Text size="xl" c="#eeeeee">
              |
            </Text>
          </Flex>
        )}

        {store.storedFilters?.DivisionIds?.length > 0 && (
          <Flex direction="row" align="center" gap={7} mx={8}>
            <Text className="text-[13px] font-bold text-[#6d6d6d] whitespace-nowrap">Division:</Text>
            {store.storedFilters.DivisionIds.map((id: number) => (
              <Pill
                key={id}
                withRemoveButton
                onRemove={() => {
                  const updatedIds = store.storedFilters.DivisionIds.filter((d: number) => d !== id);
                  store.setStoredFilters({
                    ...store.storedFilters,
                    DivisionIds: updatedIds.length > 0 ? updatedIds : undefined,
                  });
                }}
                classNames={{
                  root: "bg-[#eeeeee] border-[#a8a8a8] border",
                  label: "text-[#6D6D6D] font-semibold",
                }}>
                {id}
              </Pill>
            ))}
            <Text size="xl" c="#eeeeee">
              |
            </Text>
          </Flex>
        )}

        {store.storedFilters?.DepartmentIds?.length > 0 && (
          <Flex direction="row" align="center" gap={7} mx={8}>
            <Text className="text-[13px] font-bold text-[#6d6d6d] whitespace-nowrap">Department:</Text>
            {store.storedFilters.DepartmentIds.map((id: number) => (
              <Pill
                key={id}
                withRemoveButton
                onRemove={() => {
                  const updatedIds = store.storedFilters.DepartmentIds.filter((d: number) => d !== id);
                  store.setStoredFilters({
                    ...store.storedFilters,
                    DepartmentIds: updatedIds.length > 0 ? updatedIds : undefined,
                  });
                }}
                classNames={{
                  root: "bg-[#eeeeee] border-[#a8a8a8] border",
                  label: "text-[#6D6D6D] font-semibold",
                }}>
                {id}
              </Pill>
            ))}
            <Text size="xl" c="#eeeeee">
              |
            </Text>
          </Flex>
        )}

        {store.storedFilters?.PositionIds?.length > 0 && (
          <Flex direction="row" align="center" gap={7} mx={8}>
            <Text className="text-[13px] font-bold text-[#6d6d6d] whitespace-nowrap">Position:</Text>
            {store.storedFilters.PositionIds.map((id: number) => (
              <Pill
                key={id}
                withRemoveButton
                onRemove={() => {
                  const updatedIds = store.storedFilters.PositionIds.filter((p: number) => p !== id);
                  store.setStoredFilters({
                    ...store.storedFilters,
                    PositionIds: updatedIds.length > 0 ? updatedIds : undefined,
                  });
                }}
                classNames={{
                  root: "bg-[#eeeeee] border-[#a8a8a8] border",
                  label: "text-[#6D6D6D] font-semibold",
                }}>
                {id}
              </Pill>
            ))}
            <Text size="xl" c="#eeeeee">
              |
            </Text>
          </Flex>
        )}

        {store.storedFilters?.EmploymentStatusIds?.length > 0 && (
          <Flex direction="row" align="center" gap={7} mx={8}>
            <Text className="text-[13px] font-bold text-[#6d6d6d] whitespace-nowrap">Employment Status:</Text>
            {store.storedFilters.EmploymentStatusIds.map((id: number) => (
              <Pill
                key={id}
                withRemoveButton
                onRemove={() => {
                  const updatedIds = store.storedFilters.EmploymentStatusIds.filter((e: number) => e !== id);
                  store.setStoredFilters({
                    ...store.storedFilters,
                    EmploymentStatusIds: updatedIds.length > 0 ? updatedIds : undefined,
                  });
                }}
                classNames={{
                  root: "bg-[#eeeeee] border-[#a8a8a8] border",
                  label: "text-[#6D6D6D] font-semibold",
                }}>
                {id}
              </Pill>
            ))}
            <Text size="xl" c="#eeeeee">
              |
            </Text>
          </Flex>
        )}
      </Flex>
    </Filter>
  );
}
