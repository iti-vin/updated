/**
 * @version    HRDotNet(v.2.0.0)
 * @author     Hersvin Fred De La Cruz Labastida
 */

import { Flex } from "@mantine/core";

import Filter from "@/layout/main/container/filter";

import EmployeeMovementDrawerFilter from "./Drawer";
import { useEmployeeMovementStore } from "../../store";
import FilterChip from "@shared/ui/drawer/chip";
import { useEmployeeMovementFilterForm } from "./Form";

interface DrawerFilterProps {
  refreshClick?: () => void;
}

export default function EmployeeMovementFilterContainer({ refreshClick }: DrawerFilterProps) {
  const { openDrawer, setOpenDrawer, storedFilters } = useEmployeeMovementStore();
  const filterForm = useEmployeeMovementFilterForm();
  return (
    <Filter
      openDrawer={() => setOpenDrawer(true)}
      onClear={() => {}}
      onRefetch={refreshClick}
      drawerContent={
        <EmployeeMovementDrawerFilter
          filterForm={filterForm}
          opened={openDrawer}
          onClose={() => setOpenDrawer(false)}
        />
      }>
      <Flex justify="start" align="start" className="w-full h-full">
        {storedFilters?.documentNo && (
          <FilterChip label="Document No" value={storedFilters.documentNo} onRemove={() => {}} />
        )}
        {storedFilters?.name && <FilterChip label="Employee Name" value={storedFilters.name} onRemove={() => {}} />}
        {storedFilters?.code && <FilterChip label="Employee Code" value={storedFilters.code} onRemove={() => {}} />}
      </Flex>
    </Filter>
  );
}
