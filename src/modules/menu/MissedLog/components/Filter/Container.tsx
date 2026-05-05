/**
 * @version    HRDotNet(v.2.0.0)
 * @author     Hersvin Fred De La Cruz Labastida
 */

import { Flex, Pill, Text } from "@mantine/core";
import DrawerFilter from "./Drawer";
import { useMissedLogStore } from "../../store/main";
import { camelCaseToTwoWordPascalCase } from "@shared/hooks/useFormatText";
import { DateTimeUtils } from "@shared/utils/DateTimeUtils";
import { Panel } from "@shared/assets/types/Global";
import { useMissedLogForm } from "./Form";
import { useGlobalStore } from "@shared/store";
import FilterChip from "@shared/ui/drawer/chip";
import { useMissedLogContext } from "../../context";
import Filter from "@/layout/main/container/filter";
import { docStatusMultiArray } from "@shared/utils/sharedUtils";
import { BranchItemsValues } from "@shared/api/lookups/branch";

interface Props {
  panel?: Panel | "LEDGER";
  refreshClick?: () => void;
}

export default function ContainerFilter({ panel, refreshClick }: Props) {
  const { setShowDrawer, storedFilters, setStoredFilters, ...store } = useMissedLogStore();
  const { softClearCutOff } = useGlobalStore();
  const { onHandleClearFilter } = useMissedLogContext();

  const filterForm = useMissedLogForm();

  const clearFilter = (label: string) => {
    setStoredFilters({ ...storedFilters, [label]: undefined });
    filterForm.setFieldValue(label, null);
  };

  const clearDateRange = () => {
    setStoredFilters({ ...storedFilters, DateField: undefined, DateFrom: undefined, DateTo: undefined });
    softClearCutOff();
    store.setMLPeriodFilter([null, null]);
  };

  const onHandleClearAllFilter = () => {
    onHandleClearFilter();
    filterForm.reset();
    softClearCutOff();
    store.setMLPeriodFilter([null, null]);
    setStoredFilters({ BranchIds: [], DateField: undefined, DateFrom: undefined, DateTo: undefined });
    store.setBranchCode([BranchItemsValues]);
    store.setSelectedBranchCode([BranchItemsValues]);
    store.setFormStatus(null);
  };

  const onHandleRefreshClick = () => {
    refreshClick!();
    store.setBranchCode([BranchItemsValues]);
    store.setSelectedBranchCode([BranchItemsValues]);
    store.setFormStatus(null);
    filterForm.setFieldValue("DocumentNo", null);
    filterForm.setFieldValue("Code", null);
    filterForm.setFieldValue("LogTypeId", null);
    filterForm.setFieldValue("TimeInOut", null);
    filterForm.setFieldValue("Name", null);
  };

  return (
    <Filter
      openDrawer={() => setShowDrawer(true)}
      onClear={onHandleClearAllFilter}
      onRefetch={onHandleRefreshClick}
      drawerContent={<DrawerFilter filterForm={filterForm} {...(panel !== "REQUEST" && { isNotUser: true })} />}>
      <Flex justify="start" align="start" className="w-full h-full">
        {storedFilters.DocumentNo && (
          <FilterChip label="Document No" value={storedFilters.DocumentNo} onRemove={() => clearFilter("DocumentNo")} />
        )}

        {storedFilters.BranchIds && storedFilters.BranchIds.length > 0 && (
          <FilterChip
            label="Branch Code"
            value={store.branchCode.map((b) => b.code).join(", ")}
            onRemove={() => {
              setStoredFilters({ ...storedFilters, BranchIds: [] });
              store.setBranchCode([]);
              store.setSelectedBranchCode([]);
              filterForm.setFieldValue("BranchIds", []);
            }}
          />
        )}

        {storedFilters.Code && (
          <FilterChip label="Employee Code" value={storedFilters.Code} onRemove={() => clearFilter("Code")} />
        )}
        {storedFilters.Name && (
          <FilterChip
            label="Employee Name"
            value={storedFilters.Name}
            onRemove={() => {
              clearFilter("Name");
            }}
          />
        )}
        {storedFilters.ProcessedBy && (
          <FilterChip
            label="Processed By"
            value={storedFilters.ProcessedBy}
            onRemove={() => clearFilter("ProcessedBy")}
          />
        )}
        {storedFilters.DateField && storedFilters.DateFrom && storedFilters.DateTo && (
          <FilterChip
            label={camelCaseToTwoWordPascalCase(
              storedFilters.DateField === "dateTransaction" ? "Transaction Date" : "Missed Log Period"
            )}
            value={DateTimeUtils.toDateRangeHalftMonthWord(storedFilters.DateFrom, storedFilters.DateTo)}
            onRemove={clearDateRange}
          />
        )}
        {storedFilters.LogTypeId && (
          <FilterChip
            label="Log Type"
            value={storedFilters.LogTypeId === "1" ? "Time In" : "Time Out"}
            onRemove={() => clearFilter("LogTypeId")}
          />
        )}
        {storedFilters.TimeInOut && (
          <FilterChip
            label="Log Time"
            value={DateTimeUtils.timeSecondsToUnits(storedFilters.TimeInOut)}
            onRemove={() => clearFilter("TimeInOut")}
          />
        )}
        {storedFilters.DocStatusIds && storedFilters.DocStatusIds.length > 0 && (
          <Flex direction="row" justify="start" align="center" gap={7} mx={8} className="w-auto h-full">
            <Text className="text-[13px] font-bold text-[#6d6d6d] whitespace-nowrap">Status:</Text>
            {docStatusMultiArray
              .filter((item) => storedFilters.DocStatusIds.includes(Number(item.value)))
              .map((item) => (
                <Pill
                  key={item.value}
                  withRemoveButton
                  onRemove={() => {
                    const filtered = (storedFilters.DocStatusIds ?? null).filter(
                      (id: number) => id !== Number(item.value)
                    );
                    setStoredFilters({
                      ...storedFilters,
                      DocStatusIds: filtered.length > 0 ? filtered : store.setFormStatus(null),
                    });
                    store.setFormStatus(filtered.length === 0 ? null : filtered);
                  }}
                  classNames={{
                    root: "bg-[#eeeeee] border-[#a8a8a8] border",
                    label: "text-[#6D6D6D] font-semibold",
                  }}>
                  {item.label}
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
