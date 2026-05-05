/**
 * @version    HRDotNet(v.2.0.0)
 * @author     Hersvin Fred De La Cruz Labastida
 */

import { Flex, Pill, Text } from "@mantine/core";
import DrawerFilter from "./Drawer";
import { useOfficialBusinessStore } from "../../store";
import { useOfficialBusinessContext } from "../../context";
import { Panel } from "@shared/assets/types/Global";
import { DateTimeUtils } from "@shared/utils/DateTimeUtils";
import { useOfficialBusinessForm } from "./Form";
import { useGlobalStore } from "@shared/store";
import FilterChip from "@shared/ui/drawer/chip";
import Filter from "@/layout/main/container/filter";
import { docStatusMultiArray } from "@shared/utils/sharedUtils";
import { BranchItemsValues } from "@shared/api/lookups/branch";
import { placeholder } from "@shared/assets/data/placeholder.json";
import { useLocationListStore } from "@shared/modules/store/LocationStore";

interface Props {
  panel?: Panel;
  refreshClick?: () => void;
}

export default function ContainerFilter({ panel, refreshClick }: Props) {
  const { onHandleClearFilter } = useOfficialBusinessContext();
  const { setOpenDrawer, storedFilters, setStoredFilters, ...store } = useOfficialBusinessStore();
  const { restoreCutOff } = useGlobalStore();
  const { setSelectedRecords } = useLocationListStore();

  const filterForm = useOfficialBusinessForm();

  const clearFilter = (label: string) => {
    setStoredFilters({ ...storedFilters, [label]: undefined });
    filterForm.setFieldValue(label, null);
  };

  const clearDateRange = () => {
    store.setOBPeriodFilter([null, null]);
    setStoredFilters({ ...storedFilters, DateField: undefined, DateFrom: undefined, DateTo: undefined });
    restoreCutOff();
  };

  const onHandleClearAllFilter = () => {
    setSelectedRecords([]);
    store.setOBPeriodFilter([null, null]);
    onHandleClearFilter();
    filterForm.reset();
    restoreCutOff();
    setStoredFilters({ BranchIds: [], DateField: undefined, DateFrom: undefined, DateTo: undefined });
    store.setBranchCode([BranchItemsValues]);
    store.setSelectedBranchCode([BranchItemsValues]);
    store.setFormStatus([]);
  };

  const onHandleRefreshClick = () => {
    store.setStoredPage({ Page: 1, PageSize: 15 });
    refreshClick!();

    store.setBranchCode([BranchItemsValues]);
    store.setSelectedBranchCode([BranchItemsValues]);
    filterForm.reset();
    store.setOBPeriodFilter([null, null]);
  };

  return (
    <Filter
      openDrawer={() => setOpenDrawer(true)}
      onClear={onHandleClearAllFilter}
      onRefetch={onHandleRefreshClick}
      drawerContent={<DrawerFilter {...(panel !== "REQUEST" && { isNotUser: true })} filterForm={filterForm} />}>
      <Flex justify="start" align="start" className="w-full h-full">
        {storedFilters.DocumentNo && (
          <FilterChip
            label={placeholder.documentNo.label}
            value={storedFilters.DocumentNo}
            onRemove={() => clearFilter("DocumentNo")}
          />
        )}
        {storedFilters.Code && (
          <FilterChip
            label={placeholder.employeeCode.label}
            value={storedFilters.Code}
            onRemove={() => clearFilter("Code")}
          />
        )}
        {storedFilters.Name && (
          <FilterChip
            label={placeholder.employeeName.label}
            value={storedFilters.Name}
            onRemove={() => clearFilter("Name")}
          />
        )}
        {storedFilters.ProcessedBy && (
          <FilterChip
            label={placeholder.processBy.label}
            value={storedFilters.ProcessedBy}
            onRemove={() => clearFilter("ProcessedBy")}
          />
        )}

        {storedFilters.BranchIds && storedFilters.BranchIds.length > 0 && (
          <FilterChip
            label={placeholder.branchCode.label}
            value={store.branchCode.map((b) => b.code).join(", ")}
            onRemove={() => {
              setStoredFilters({ ...storedFilters, BranchIds: [] });
              store.setBranchCode([]);
              store.setSelectedBranchCode([]);
              filterForm.setFieldValue("BranchIds", []);
            }}
          />
        )}

        {storedFilters.DateField && storedFilters.DateFrom && storedFilters.DateTo && (
          <FilterChip
            label={
              storedFilters.DateField === "dateTransaction"
                ? placeholder.transactionDate.label
                : placeholder.obPeriod.label
            }
            value={DateTimeUtils.toDateRangeHalftMonthWord(storedFilters.DateFrom, storedFilters.DateTo)}
            onRemove={clearDateRange}
          />
        )}

        {storedFilters.OBTimeIn && (
          <FilterChip
            label={placeholder.obTimeIn.label}
            value={DateTimeUtils.timeSecondsToUnits(storedFilters.OBTimeIn)}
            onRemove={() => clearFilter("OBTimeIn")}
          />
        )}

        {storedFilters.OBTimeOut && (
          <FilterChip
            label={placeholder.obTimeOut.label}
            value={DateTimeUtils.timeSecondsToUnits(storedFilters.OBTimeOut)}
            onRemove={() => clearFilter("OBTimeOut")}
          />
        )}
        {storedFilters.Location && (
          <FilterChip
            label={placeholder.location.label}
            value={
              store.locations.find((item) => item.id.toString() === storedFilters.Location)?.name ??
              storedFilters.Location
            }
            onRemove={() => {
              clearFilter("Location");
              setSelectedRecords([]);
            }}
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
                    const filtered = storedFilters.DocStatusIds.filter((id: number) => id !== Number(item.value));
                    setStoredFilters({ ...storedFilters, DocStatusIds: filtered.length > 0 ? filtered : undefined });
                    store.setFormStatus(filtered);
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
