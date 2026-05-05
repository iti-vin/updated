/**
 * @version    HRDotNet(v.2.0.0)
 * @author     Hersvin Fred De La Cruz Labastida
 */

import { Flex, Pill, Text } from "@mantine/core";
import { useGlobalStore } from "@shared/store";
import FilterChip from "@shared/ui/drawer/chip";
import { Panel } from "@shared/assets/types/Global";
import { DateTimeUtils } from "@shared/utils/DateTimeUtils";
import { camelCaseToTwoWordPascalCase } from "@shared/hooks/useFormatText";
import Filter from "@/layout/main/container/filter";
import DrawerFilter from "./Drawer";
import { useOffsetForm } from "./Form";
import { useOffsetStore } from "../../store";
import { useOffsetContext } from "../../context";
import { docStatusMultiArray } from "@shared/utils/sharedUtils";
import { useBranchLookUp } from "@shared/api/lookups";
import { useBranchStore } from "@shared/api/lookups/branch";
import { useEffect } from "react";

interface DrawerFilterI {
  panel?: Panel;
  refreshClick?: () => void;
}

export default function ContainerFilter({ panel, refreshClick }: DrawerFilterI) {
  const { setOpenDrawer, storedFilters, setStoredFilters, setDocStatusIds, setSchedule, setSelectedScheduleRecord } =
    useOffsetStore();
  const { onHandleClearFilter } = useOffsetContext();
  const { cutOffPeriod, setCutOffPeriod } = useGlobalStore();
  const { selectedBranches, setSelectedBranches, selectedBranch, setSelectedBranch } = useBranchStore();
  const filterForm = useOffsetForm();

  const onHandleClearAllFilter = () => {
    onHandleClearFilter();
    setStoredFilters({});
    filterForm.reset();
    setCutOffPeriod([null, null]);
    setSelectedBranch([]);
    setSelectedBranches([]);
    setDocStatusIds([]);
  };

  const clearFilter = (label: string) => {
    setStoredFilters({ ...storedFilters, [label]: undefined });
    filterForm.setFieldValue(label, null);
    if (label === "Schedule") {
      setSchedule(null as any);
      setSelectedScheduleRecord([]);
    }
  };

  const clearDateRange = () => {
    setStoredFilters({ ...storedFilters, DateField: undefined, DateFrom: undefined, DateTo: undefined });
    setCutOffPeriod([null, null]);
    filterForm.setFieldValue("DateField", null);
  };

  const { data } = useBranchLookUp();

  const onHandRefreshFilter = () => {
    refreshClick!();
    setSelectedBranch([]);
    setSelectedBranches([]);
    filterForm.reset();
    setDocStatusIds([]);
    setStoredFilters((prev: any) => ({
      ...prev,
      DocStatusIds: undefined,
    }));
  };

  const resetExceptDate = () => {
    //Reset offset date in Request Panel
    if (panel === "REQUEST") {
      setStoredFilters((prev: any) => ({
        ...prev,
        DateField: undefined,
        DateFrom: undefined,
        DateTo: undefined,
        DocStatusIds: undefined,
      }));
      setCutOffPeriod([null, null]);
      filterForm.setFieldValue("DateField", null);
      setDocStatusIds([]);
    } else {
      const currentDateField = filterForm.values.DateField;
      const currentCutOff = [...cutOffPeriod];
      filterForm.reset();
      filterForm.setValues({
        DateField: currentDateField ?? null,
      });
      setCutOffPeriod(currentCutOff as [any, any]);
      setSelectedBranch([]);
      setSelectedBranches([]);
      setDocStatusIds([]);

      setStoredFilters((prev: any) => ({
        ...prev,
        DocStatusIds: undefined,
      }));
    }
  };

  useEffect(() => {
    resetExceptDate();
  }, [panel]);

  return (
    <Filter
      openDrawer={() => setOpenDrawer(true)}
      onClear={onHandleClearAllFilter}
      onRefetch={onHandRefreshFilter}
      drawerContent={<DrawerFilter {...(panel !== "REQUEST" && { isNotUser: true })} filterForm={filterForm} />}>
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
        {storedFilters.Schedule && (
          <FilterChip label="Schedule" value={storedFilters.Schedule} onRemove={() => clearFilter("Schedule")} />
        )}
        {storedFilters.DateField && storedFilters.DateFrom && storedFilters.DateTo && (
          <FilterChip
            label={
              storedFilters.DateField === "dateFiled"
                ? "Offset Date"
                : storedFilters.DateField === "dateTransaction"
                  ? "Transaction Date"
                  : camelCaseToTwoWordPascalCase(storedFilters.DateField ?? "")
            }
            value={DateTimeUtils.toDateRangeHalftMonthWord(storedFilters.DateFrom, storedFilters.DateTo)}
            onRemove={clearDateRange}
          />
        )}

        {storedFilters.numOfhours && (
          <FilterChip
            label="Offset Hours"
            value={storedFilters.numOfhours + ` Hour${Number(storedFilters.numOfhours) > 1 ? "s" : ""}`}
            onRemove={() => clearFilter("numOfhours")}
          />
        )}

        {storedFilters.DocStatusIds && storedFilters.DocStatusIds.length > 0 && (
          <Flex direction="row" align="center" gap={7}>
            <Text className="text-[13px] font-bold text-[#6d6d6d] whitespace-nowrap">Status:</Text>

            {storedFilters.DocStatusIds.map((id: number) => {
              const status = docStatusMultiArray.find((b) => Number(b.value) === id);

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
