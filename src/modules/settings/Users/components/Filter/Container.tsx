/**
 * @version    HRDotNet(v.2.0.0)
 * @author     Hersvin Fred De La Cruz Labastida
 */

import { Flex } from "@mantine/core";
import DrawerFilter from "./Drawer";
import { useGlobalStore } from "@shared/store";
import { useUserStore } from "../../store/store";
import { useFilterForm } from "./Form";
import Filter from "@/layout/main/container/filter";
import FilterChip from "@shared/ui/drawer/chip";
import { useUserFormContext } from "../../context";

interface ContainerProps {
  refreshClick?: () => void;
}

export default function ContainerFilter({ refreshClick }: ContainerProps) {
  const { setTwoDate } = useGlobalStore();
  const { storedFilters, setStoredFilters, setFilterDrawer } = useUserStore();

  const filterForm = useFilterForm();
  const { onHandleClearFilter } = useUserFormContext();

  const clearAllFilters = () => {
    onHandleClearFilter();
    filterForm.reset();
    setTwoDate([null, null]);
  };

  const clearFilter = (label: string) => {
    setStoredFilters({ ...storedFilters, [label]: undefined });
    filterForm.setFieldValue(label, null);
  };

  return (
    <Filter
      openDrawer={() => setFilterDrawer(true)}
      onClear={clearAllFilters}
      onRefetch={refreshClick}
      drawerContent={<DrawerFilter filterForm={filterForm} />}>
      <Flex justify="start" align="start" className="w-full h-full">
        {storedFilters.Code && (
          <FilterChip label="Employee Code" value={storedFilters.Code} onRemove={() => clearFilter("Code")} />
        )}
        {storedFilters.Name && (
          <FilterChip label="Employee Name" value={storedFilters.Name} onRemove={() => clearFilter("Name")} />
        )}
        {storedFilters.Username && (
          <FilterChip label="Username" value={storedFilters.Username} onRemove={() => clearFilter("Username")} />
        )}
        {storedFilters.UserGroup && (
          <FilterChip label="User Group" value={storedFilters.UserGroup} onRemove={() => clearFilter("UserGroup")} />
        )}
        {storedFilters.CreatedBy && (
          <FilterChip label="Created By" value={storedFilters.CreatedBy} onRemove={() => clearFilter("CreatedBy")} />
        )}
        {storedFilters.DateCreated && (
          <FilterChip
            label="Date Created"
            value={storedFilters.DateCreated}
            onRemove={() => clearFilter("DateCreated")}
          />
        )}
        {storedFilters.LastLogin && (
          <FilterChip label="Last Login" value={storedFilters.LastLogin} onRemove={() => clearFilter("LastLogin")} />
        )}
        {storedFilters.Status && (
          <FilterChip label="Status" value={storedFilters.Status} onRemove={() => clearFilter("Status")} />
        )}
      </Flex>
    </Filter>
  );
}
