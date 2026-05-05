/**
 * @version    HRDotNet(v.2.0.0)
 * @author     Hersvin Fred De La Cruz Labastida
 */

import { Flex, Pill, Text } from "@mantine/core";
import { useGlobalStore } from "@shared/store";
import { Panel } from "@shared/assets/types/Global";
import { DateTimeUtils } from "@shared/utils/DateTimeUtils";
import { camelCaseToTwoWordPascalCase } from "@shared/hooks/useFormatText";
import DrawerFilter from "./Drawer";

import FilterChip from "@shared/ui/drawer/chip";
import Filter from "@/layout/main/container/filter";
import { usePayrollDisbursementStore } from "../../../store";
import { useDisbursementContext } from "../../../context";
import { usePayrollDisbursementForm } from "./Form";

export interface DrawerFilterProps {
  panel?: Panel;
  refreshClick?: () => void;
}

export function Container({ panel, refreshClick }: DrawerFilterProps) {
  const { setOpenDrawer, storedFilters, setStoredFilters } = usePayrollDisbursementStore();
  const { onHandleClearFilter } = useDisbursementContext();
  const { setTwoDate } = useGlobalStore();

  const filterForm = usePayrollDisbursementForm();

  const selectedStatus = () => {
    const statusPill = [
      { value: 1, label: "Filed" },
      { value: 2, label: "Approved" },
      { value: 3, label: "Cancelled" },
      { value: 4, label: "Reviewed" },
    ];

    if (!storedFilters || !storedFilters.DocStatusIds || storedFilters.DocStatusIds.length === 0) {
      return null;
    }
    const selected = statusPill.filter((pill) => storedFilters.DocStatusIds.includes(pill.value));

    const handleRemove = (valueToRemove: number) => {
      const filtered = storedFilters.DocStatusIds.filter((id: number) => id !== valueToRemove);
      setStoredFilters({ ...storedFilters, DocStatusIds: filtered.length > 0 ? filtered : undefined });
    };

    return (
      <div className="flex gap-2 overflow-x-auto whitespace-nowrap">
        {selected.map((item) => (
          <Pill
            key={item.value}
            classNames={{
              root: "inline-flex bg-[#eeeeee] border-[#a8a8a8] border",
              label: "text-[#6D6D6D] font-semibold",
            }}
            onRemove={() => handleRemove(item.value)}
            withRemoveButton>
            {item.label}
          </Pill>
        ))}
      </div>
    );
  };

  const onHandleClearAllFilter = () => {
    onHandleClearFilter();
    filterForm.reset();
    setTwoDate([null, null]);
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

  return (
    <Filter
      openDrawer={() => setOpenDrawer(true)}
      onClear={onHandleClearAllFilter}
      onRefetch={refreshClick}
      drawerContent={<DrawerFilter {...(panel !== "REQUEST" && { isNotUser: true })} filterForm={filterForm} />}>
      <Flex justify="start" align="start" className="w-full h-full">
        {storedFilters.DocumentNo && (
          <FilterChip label="Document No" value={storedFilters.DocumentNo} onRemove={() => clearFilter("DocumentNo")} />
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
            label={camelCaseToTwoWordPascalCase(storedFilters.DateField ?? "")}
            value={DateTimeUtils.toDateRangeHalftMonthWord(storedFilters.DateFrom, storedFilters.DateTo)}
            onRemove={clearDateRange}
          />
        )}
        {storedFilters.DocStatusIds && (
          <Flex direction="row" justify="start" align="center" gap={7} mx={8} className="w-full h-full">
            <Text className="text-[13px] font-bold text-[#6d6d6d]">Status:</Text>
            {selectedStatus()}
          </Flex>
        )}
      </Flex>
    </Filter>
  );
}
