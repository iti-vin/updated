import { Flex, Pill, Text } from "@mantine/core";
import "./index.css";
import DrawerFilter from "./Drawer";
import useLeaveStore from "../../store/LeaveStore";
import { useLeaveForm } from "./Form";
import { useGlobalStore } from "@shared/store";
import { camelCaseToTwoWordPascalCase } from "@shared/hooks/useFormatText";
import { DateTimeUtils } from "@shared/utils/DateTimeUtils";
import FilterChip from "@shared/ui/drawer/chip";
import Filter from "@/layout/main/container/filter";
import { docStatusMultiArray, toTitleCase } from "@shared/utils/sharedUtils";
import { Panel } from "@shared/assets/types/Global";
import { useLeaveContext } from "../../context";
import { useBranchLookUp } from "@shared/api/lookups";
import { useBranchStore } from "@shared/api/lookups/branch";

interface DrawerFilterI {
  panel?: Panel;
  refreshClick?: () => void;
}

export default function LeaveContainerFilter({ panel, refreshClick }: DrawerFilterI) {
  const { setLoading, setBranchIds, setOpenDialog, storedFilters, setStoredFilters, setDocStatusIds } = useLeaveStore();
  const { selectedBranches, setSelectedBranches, setSelectedBranch, selectedBranch } = useBranchStore();
  const { onHandleClearFilter } = useLeaveContext();
  const { setTwoDate } = useGlobalStore();
  const filterForm = useLeaveForm();

  const onHandleClearAllFilter = async () => {
    setLoading(false);
    try {
      await onHandleClearFilter();
      setStoredFilters({});
      setSelectedBranch([]);
      setSelectedBranches([]);
      filterForm.reset();
      setTwoDate([null, null]);
      setDocStatusIds([]);
    } finally {
      setLoading(true);
    }
  };

  const clearFilter = (label: string) => {
    setStoredFilters({ ...storedFilters, [label]: undefined });
    filterForm.setFieldValue(label, undefined);
  };

  const clearDateRange = () => {
    setStoredFilters({ ...storedFilters, DateField: undefined, DateFrom: undefined, DateTo: undefined });
    setTwoDate([null, null]);
  };

  const onHandleRefreshClick = () => {
    refreshClick!();
    setBranchIds([]);
    setSelectedBranch([]);
    setSelectedBranches([]);
    setDocStatusIds([]);
    filterForm.reset();
  };

  const { data } = useBranchLookUp();

  return (
    <Filter
      onRefetch={onHandleRefreshClick}
      onClear={onHandleClearAllFilter}
      openDrawer={() => setOpenDialog("DrawerFilter")}
      drawerContent={
        <DrawerFilter panel={panel} {...(panel !== "REQUEST" && { isNotUser: true })} filterForm={filterForm} />
      }>
      <Flex justify="start" align="center" mx={5} className="w-full h-full">
        {storedFilters.DocumentNo && (
          <FilterChip label="Document No" value={storedFilters.DocumentNo} onRemove={() => clearFilter("DocumentNo")} />
        )}

        {storedFilters?.BranchIds?.length > 0 && data?.items?.length! > 0 && (
          <Flex direction="row" align="center" gap={7}>
            <Text className="text-[13px] font-bold text-[#6d6d6d] whitespace-nowrap">Branch Code:</Text>

            {storedFilters.BranchIds.map((branchId: number) => {
              const branch = data!.items.find((b) => Number(b.id) === branchId);

              if (!branch) return null;

              return (
                <Pill
                  key={branchId}
                  withRemoveButton
                  onRemove={() => {
                    const updatedBranchIds = storedFilters.BranchIds.filter((id: number) => id !== branchId);

                    setStoredFilters({
                      ...storedFilters,
                      BranchIds: updatedBranchIds.length > 0 ? updatedBranchIds : undefined,
                    });

                    setSelectedBranches?.(selectedBranches?.filter((b) => b.id !== branchId));
                    setSelectedBranch?.(selectedBranch?.filter((b) => b.id !== branchId));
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

        {storedFilters.Code && (
          <FilterChip label="Employee Code" value={storedFilters.Code} onRemove={() => clearFilter("Code")} />
        )}

        {storedFilters.Name && (
          <FilterChip label="Employee Name" value={storedFilters.Name} onRemove={() => clearFilter("Name")} />
        )}

        {storedFilters.LeaveParameter && (
          <FilterChip
            label="Leave Type"
            value={toTitleCase(storedFilters.LeaveParameter)}
            onRemove={() => clearFilter("LeaveParameter")}
          />
        )}

        {storedFilters.DateField && storedFilters.DateFrom && storedFilters.DateTo && (
          <FilterChip
            label={
              storedFilters.DateField === "dateTransaction"
                ? camelCaseToTwoWordPascalCase(storedFilters.DateField)
                : "Leave Period"
            }
            value={DateTimeUtils.toDateRangeHalftMonthWord(storedFilters.DateFrom, storedFilters.DateTo)}
            onRemove={clearDateRange}
          />
        )}

        {storedFilters.DocStatusIds && storedFilters.DocStatusIds.length > 0 && (
          <Flex direction="row" align="center" gap={7}>
            <Text className="text-[13px] font-bold text-[#6d6d6d] whitespace-nowrap">Status:</Text>

            {storedFilters.DocStatusIds.map((id: number) => {
              const status = [...docStatusMultiArray, { value: "13", label: "Partially Posted" }].find(
                (b) => Number(b.value) === id
              );

              if (!status) return null;

              return (
                <Pill
                  key={id}
                  withRemoveButton
                  onRemove={() => {
                    const updatedIds = storedFilters.DocStatusIds.filter((docId: number) => docId !== id);

                    setStoredFilters({
                      ...storedFilters,
                      DocStatusIds: updatedIds.length ? updatedIds : undefined,
                    });

                    setDocStatusIds(updatedIds);
                    filterForm.setFieldValue("DocStatusIds", updatedIds);
                  }}
                  classNames={{
                    root: "bg-[#eeeeee] border-[#a8a8a8] border",
                    label: "text-[#6D6D6D] font-semibold",
                  }}>
                  {status.label}
                </Pill>
              );
            })}

            <Text size="xl" c="#eeeeee">
              |
            </Text>
          </Flex>
        )}
      </Flex>
    </Filter>
  );
}
