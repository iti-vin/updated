/**
 * @version    HRDotNet(v.2.0.0)
 * @author     Hersvin Fred De La Cruz Labastida
 */

import { useState } from "react";
import { Flex } from "@mantine/core";

import Filter from "@/layout/main/container/filter";
import PayrollProcessingDrawerFilter from "./Drawer";
// import DrawerFilter from "./DrawerFilter";

interface DrawerFilterProps {
  refreshClick?: () => void;
}

export default function PayrollProcessingFilter({ refreshClick }: DrawerFilterProps) {
  const [openRecord, setOpenRecord] = useState(false);
  return (
    <Filter
      openDrawer={() => setOpenRecord(true)}
      onClear={() => {}}
      onRefetch={refreshClick}
      drawerContent={<PayrollProcessingDrawerFilter opened={openRecord} onClose={() => setOpenRecord(false)} />}>
      <Flex justify="start" align="start" className="w-full h-full">
        {/* {storedFilters.DocumentNo && (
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
        )} */}
      </Flex>
    </Filter>
  );
}
