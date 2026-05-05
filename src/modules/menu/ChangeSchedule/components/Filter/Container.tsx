import { Flex, Pill, Text } from "@mantine/core";
import { Panel } from "@shared/assets/types/Global";
import { useChangeOfScheduleStore } from "../../store";
import { useChangeOfScheduleContext } from "../../context";
import { useChangeScheduleForm } from "./Form";
import Filter from "@/layout/main/container/filter";
import FilterChip from "@shared/ui/drawer/chip";
import DrawerFilter from "./Drawer";
import { camelCaseToTwoWordPascalCase } from "@shared/hooks/useFormatText";
import { AbbreviatedMonthDateRange } from "@shared/utils/DateTimeUtils";
import { docStatusMultiArray } from "@shared/utils/sharedUtils";
import { useBranchStore } from "@shared/api/lookups/branch";
import { useBranchLookUp } from "@shared/api/lookups";

interface Props {
  panel: Panel;
  refreshClick?: () => void;
}

export default function ContainerFilter({ panel, refreshClick }: Props) {
  const filterForm = useChangeScheduleForm();

  const store = useChangeOfScheduleStore();
  const { selectedBranches, setSelectedBranches, setSelectedBranch, selectedBranch } = useBranchStore();

  const { data } = useBranchLookUp();

  const { onHandleClearFilter } = useChangeOfScheduleContext();

  const clearFilter = (label: string) => {
    store.setStoredFilters({ ...store.storedFilters, [label]: undefined });
    filterForm.setFieldValue(label, null);
  };

  const clearDateRange = () => {
    store.setCOSPeriodFilter([null, null]);

    filterForm.setFieldValue("DateField", null);

    store.setStoredFilters({
      ...store.storedFilters,
      DateField: undefined,
      DateFrom: undefined,
      DateTo: undefined,
    });
  };

  const onHandleClearAllFilter = () => {
    onHandleClearFilter();
    filterForm.reset();

    store.setFormStatus([]);
    store.setCOSPeriodFilter([null, null]);

    store.setEmployeeName("");
    store.setSelectedScheduleRecord([]);
    store.setBranchCode([]);
    store.setSelectedBranchCode([]);

    setSelectedBranches([]);
    setSelectedBranch([]);
    store.setDocStatusIds([]);
  };

  const onHandleRefreshClick = () => {
    refreshClick!();
    store.setBranchCode([]);
    store.setSelectedBranchCode([]);

    store.setSelectedScheduleRecord([]);

    store.setSelectedBranchCode([]);

    setSelectedBranches([]);
    setSelectedBranch([]);
    store.setDocStatusIds([]);

    store.setFormStatus(null);
    filterForm.setFieldValue("DocumentNo", null);
    filterForm.setFieldValue("Code", null);
    filterForm.setFieldValue("LogTypeId", null);
    filterForm.setFieldValue("TimeInOut", null);
    filterForm.setFieldValue("Name", null);
    filterForm.setFieldValue("RequestSchedule", null);
    filterForm.setFieldValue("BranchIds", []);
  };

  return (
    <Filter
      openDrawer={() => {
        store.setOpenDrawer(true);
      }}
      onClear={onHandleClearAllFilter}
      onRefetch={onHandleRefreshClick}
      drawerContent={<DrawerFilter filterForm={filterForm} {...(panel !== "REQUEST" && { isNotUser: true })} />}>
      <Flex justify="start" align="start" className="w-full h-full">
        {store.storedFilters.DocumentNo && (
          <FilterChip
            label="Document No"
            value={store.storedFilters.DocumentNo}
            onRemove={() => clearFilter("DocumentNo")}
          />
        )}

        {store.storedFilters?.BranchIds?.length > 0 && data?.items?.length! > 0 && (
          <Flex direction="row" align="center" gap={7} mx={8}>
            <Text className="text-[13px] font-bold text-[#6d6d6d] whitespace-nowrap">Branch Code:</Text>

            {store.storedFilters.BranchIds.map((branchId: number) => {
              const branch = data!.items.find((b) => Number(b.id) === branchId);

              if (!branch) return null;

              return (
                <Pill
                  key={branchId}
                  withRemoveButton
                  onRemove={() => {
                    const updatedBranchIds = store.storedFilters.BranchIds.filter((id: number) => id !== branchId);

                    store.setStoredFilters({
                      ...store.storedFilters,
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

        {store.storedFilters.Code && (
          <FilterChip label="Employee Code" value={store.storedFilters.Code} onRemove={() => clearFilter("Code")} />
        )}
        {store.storedFilters.Name && (
          <FilterChip
            label="Employee Name"
            value={store.storedFilters.Name}
            onRemove={() => {
              clearFilter("Name");
            }}
          />
        )}
        {store.storedFilters.DateField && store.storedFilters.DateFrom && store.storedFilters.DateTo && (
          <FilterChip
            label={
              store.storedFilters.DateField === "dateFrom"
                ? "COS Period"
                : store.storedFilters.DateField === "dateTransaction"
                  ? "Transaction Date"
                  : camelCaseToTwoWordPascalCase(store.storedFilters.DateField ?? "")
            }
            value={AbbreviatedMonthDateRange(store.storedFilters.DateFrom, store.storedFilters.DateTo)}
            onRemove={clearDateRange}
          />
        )}

        {store.storedFilters.RequestSchedule && (
          <FilterChip
            label="Requested Schedule"
            value={store.storedFilters.RequestSchedule}
            onRemove={() => {
              store.setSelectedScheduleRecord([]);
              filterForm.setFieldValue("RequestedScheduleId", null);
              filterForm.setFieldValue("RequestSchedule", null);
              store.setStoredFilters({ ...store.storedFilters, RequestSchedule: undefined, RequestedScheduleId: null });
            }}
          />
        )}

        {store.storedFilters.ProcessedBy && (
          <FilterChip
            label="Processed By"
            value={store.storedFilters.ProcessedBy}
            onRemove={() => clearFilter("ProcessedBy")}
          />
        )}

        {store.storedFilters.DocStatusIds && store.storedFilters.DocStatusIds.length > 0 && (
          <Flex direction="row" align="center" gap={7} className="mx-3">
            <Text className="text-[13px] font-bold text-[#6d6d6d] whitespace-nowrap">Status:</Text>

            {store.storedFilters.DocStatusIds.map((id: number) => {
              const status = [...docStatusMultiArray, { value: "13", label: "Partially Posted" }].find(
                (b) => Number(b.value) === id
              );

              if (!status) return null;

              return (
                <Pill
                  key={id}
                  withRemoveButton
                  onRemove={() => {
                    const updatedIds = store.storedFilters.DocStatusIds.filter((docId: number) => docId !== id);

                    store.setStoredFilters({
                      ...store.storedFilters,
                      DocStatusIds: updatedIds.length ? updatedIds : undefined,
                    });

                    store.setDocStatusIds(updatedIds);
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
