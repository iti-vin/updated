/**
 * @version    HRDotNet(v.2.0.0)
 * @author     Hersvin Fred De La Cruz Labastida
 */

import { Flex, Pill, Text } from "@mantine/core";
import DrawerFilter from "./Drawer";
import { Panel } from "@shared/assets/types/Global";
import { useCTOStore } from "../../store";
import { camelCaseToTwoWordPascalCase } from "@shared/hooks/useFormatText";
import { DateTimeUtils } from "@shared/utils/DateTimeUtils";
import { useCTOContext } from "../../context";
import { useGlobalStore } from "@shared/store";
import FilterChip from "@shared/ui/drawer/chip";
import Filter from "@/layout/main/container/filter";
import { useCTOForm } from "./Form";
import { docStatusMultiArray } from "@shared/utils/sharedUtils";
import { useBranchLookUp, useLeaveOptions } from "@shared/api/lookups";
import { useBranchStore } from "@shared/api/lookups/branch";

interface DrawerFilterI {
  panel?: Panel;
  refreshClick?: () => void;
}

export default function index({ panel, refreshClick }: DrawerFilterI) {
  const { setOpenDrawer, storedFilters, setStoredFilters, setDocStatusIds } = useCTOStore();
  const { onHandleClearFilter } = useCTOContext();
  const { selectedBranches, setSelectedBranches, setSelectedBranch, selectedBranch } = useBranchStore();
  const { setTwoDate } = useGlobalStore();
  const filterForm = useCTOForm();

  const onHandleClearAllFilter = () => {
    onHandleClearFilter();
    setStoredFilters({});
    setSelectedBranch([]);
    setSelectedBranches([]);
    filterForm.reset();
    setTwoDate([null, null]);
    setDocStatusIds([]);
  };

  const clearFilter = (label: string) => {
    setStoredFilters({ ...storedFilters, [label]: undefined });
    filterForm.setFieldValue(label, null);
  };

  const clearDateRange = () => {
    setStoredFilters({ ...storedFilters, DateField: undefined, DateFrom: undefined, DateTo: undefined });
    setTwoDate([null, null]);
    filterForm.setFieldValue("DateField", null);
  };

  const { data } = useLeaveOptions();
  const { data: dataBranch } = useBranchLookUp();

  const handleRefresh = () => {
    refreshClick!();
    setDocStatusIds([]);
    setSelectedBranch([]);
    setSelectedBranches([]);
    filterForm.reset();
  };

  return (
    <Filter
      openDrawer={() => setOpenDrawer(true)}
      onClear={onHandleClearAllFilter}
      onRefetch={handleRefresh}
      drawerContent={
        <DrawerFilter panel={panel} {...(panel !== "REQUEST" && { isNotUser: true })} filterForm={filterForm} />
      }>
      <Flex justify="start" align="center" mx={5} className="w-full h-full">
        {storedFilters.DocumentNo && (
          <FilterChip label="Document No" value={storedFilters.DocumentNo} onRemove={() => clearFilter("DocumentNo")} />
        )}
        {storedFilters?.BranchIds?.length > 0 && dataBranch?.items?.length! > 0 && (
          <Flex direction="row" align="center" gap={7}>
            <Text className="text-[13px] font-bold text-[#6d6d6d] whitespace-nowrap">Branch Code:</Text>

            {storedFilters.BranchIds.map((branchId: number) => {
              const branch = dataBranch!.items.find((b) => Number(b.id) === branchId);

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
        {storedFilters.LeaveOptionId && (
          <FilterChip
            label="Leave Option"
            value={data?.items?.find((item) => String(item.id) === String(storedFilters.LeaveOptionId))?.name ?? ""}
            onRemove={() => clearFilter("LeaveOptionId")}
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
