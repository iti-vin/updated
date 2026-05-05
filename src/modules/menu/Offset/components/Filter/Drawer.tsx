/**
 * @version    HRDotNet(v.2.0.0)
 * @author     Hersvin Fred De La Cruz Labastida
 */

import { Fragment, useState } from "react";
import { IconTransfer } from "@tabler/icons-react";
import { useGlobalStore } from "@shared/store";

import DrawerFooterButtons from "@shared/ui/drawer/footer";
import { DateTimeUtils } from "@shared/utils/DateTimeUtils";
import DrawerFieldLabelWithClear from "@shared/ui/drawer/label-clear";
import { DateRangePickerInput, Drawer, MultiSelect, TextInput, NumberInput } from "@shared/components";
import { useOffsetForm, OffsetFilterProps } from "./Form";
import { useOffsetStore } from "../../store";
import { useOffsetContext } from "../../context";
import { docStatusMultiArray } from "@shared/utils/sharedUtils";
import { FieldType } from "@shared/components/input-fields/text-input";
import { SchedulesItems } from "@/modules/menu/ChangeSchedule/assets/Types";
import { Flex, Stack, Tabs, Text } from "@mantine/core";
import ScheduleListModal from "@/modules/menu/ChangeSchedule/components/Modal/dialog/ScheduleListModal";
import { useChangeOfScheduleStore } from "@/modules/menu/ChangeSchedule/store";
import { BranchListModal } from "@shared/modules/maintenance/Branches";
import { BranchIdName, BranchItems, useBranchStore } from "@shared/api/lookups/branch";
import MultiplePillField from "@shared/components/select-fields/multiple-pill/multiple-pill";

type FilterFormValues = ReturnType<typeof useOffsetForm>;
interface DrawerFilterProps {
  filterForm: FilterFormValues;
  isNotUser?: boolean;
}

export default function DrawerFilter({ isNotUser = false, filterForm }: DrawerFilterProps) {
  const { cutOffPeriod, setCutOffPeriod } = useGlobalStore();
  const {
    openDrawer,
    setOpenDrawer,
    docStatusIds,
    setDocStatusIds,
    setSchedule,
    setSelectedScheduleRecord,
    selectedScheduleRecord,
  } = useOffsetStore();
  const { onHandleSubmitFilter, onHandleClearFilter } = useOffsetContext();
  const { setOpenSchedule } = useChangeOfScheduleStore();
  const [activeTab, setActiveTab] = useState<"offset" | "transaction">("offset");

  const toggleTab = () => {
    setActiveTab((prev) => (prev === "offset" ? "transaction" : "offset"));
    setCutOffPeriod([null, null]);
    filterForm.setFieldValue("DateField", null);
  };

  const { selectedBranch, setSelectedBranch, selectedBranches, setSelectedBranches } = useBranchStore();
  const [openBranch, setOpenBranch] = useState(false);

  const submitFilter = (values: OffsetFilterProps) => {
    const formattedValues = {
      ...values,
      DateFrom: cutOffPeriod[0] === null ? null : DateTimeUtils.getIsoDateFull(String(cutOffPeriod[0])),
      DateTo: cutOffPeriod[1] === null ? null : DateTimeUtils.getIsoDateFull(String(cutOffPeriod[1])),
      DocStatusIds: docStatusIds.length > 0 ? docStatusIds.map(Number) : null,
      BranchIds: selectedBranch.length > 0 ? selectedBranch.map((branch) => branch.id) : null,
      DateField: values.DateField ? values.DateField : "dateFiled",
    };

    const cleanedValues = Object.fromEntries(
      Object.entries(formattedValues).filter(([_, value]) => {
        if (value === null || value === undefined) return false;
        if (typeof value === "string" && value.trim() === "") return false;
        return true;
      })
    );

    const nextFilters = { ...cleanedValues };
    (["DateFrom", "DateTo"] as const).forEach((k) => formattedValues[k] ?? delete nextFilters[k]);
    !(formattedValues.DateFrom && formattedValues.DateTo) && delete nextFilters.DateField;

    onHandleSubmitFilter(nextFilters);
    if (!filterForm.isDirty() && selectedBranch.length <= 0 && cutOffPeriod[0] == null) {
      onHandleClearFilter();
      setSelectedBranches([]);
      setSelectedBranch([]);
      setSelectedScheduleRecord([]);
    }
    setOpenDrawer(false);
  };

  const clearAllFilter = () => {
    setDocStatusIds([]);
    setCutOffPeriod([null, null]);
    setSelectedBranches([]);
    setSelectedBranch([]);
    setSelectedScheduleRecord([]);
    filterForm.reset();
  };

  const clearFilter = (label: string) => {
    filterForm.setFieldValue(label, null);
    if (label === "BranchIds") {
      setSelectedBranches([]);
      setSelectedBranch([]);
      setSelectedScheduleRecord([]);
    }
  };

  const clearDateRange = () => {
    setCutOffPeriod([null, null]);
    filterForm.setFieldValue("DateField", null);
  };

  const onHandleSelectSchedule = (values: SchedulesItems[]) => {
    if (values.length > 0) {
      setSchedule(values[0]);

      filterForm.setFieldValue("Schedule", values[0].name);
    }
    setOpenSchedule(false);
  };

  const onHandleSelectBranch = (items: BranchItems[]) => {
    setSelectedBranches(items);
    setSelectedBranch(items.map((item) => ({ id: item.id, name: item.code })));
    setOpenBranch(false);
  };

  const onHandleSelectStatus = (values: string[]) => {
    const ids = values.map(Number);

    setDocStatusIds(ids);
    filterForm.setFieldValue("DocStatusIds", ids);
  };

  return (
    <Drawer
      size="xs"
      position="right"
      title="Filter By"
      opened={openDrawer}
      withCloseButton={false}
      onClose={() => setOpenDrawer(false)}
      styles={{ body: { height: "100%" } }}
      overlayProps={{ backgroundOpacity: 0, blur: 0 }}
      formProps={{ onSubmit: filterForm.onSubmit(submitFilter) }}
      footer={<DrawerFooterButtons handleClear={clearAllFilter} />}>
      <Stack>
        {/* Document Number */}
        <Stack gap={4}>
          <DrawerFieldLabelWithClear
            label="Document No."
            value={filterForm.values.DocumentNo?.trim() || undefined}
            onClick={() => clearFilter("DocumentNo")}
          />
          <TextInput
            placeholder="Type document no."
            value={filterForm.values.DocumentNo ?? ""}
            onChange={(e) => filterForm.setFieldValue("DocumentNo", e.target.value)}
          />
        </Stack>

        {/* For Reviewal/Approval/Filings */}
        {isNotUser && (
          <Fragment>
            <Stack gap={4}>
              <DrawerFieldLabelWithClear
                label="Branch Code"
                value={selectedBranch?.length >= 1 ? "has value" : undefined}
                onClick={() => clearFilter("BranchIds")}
              />
              <MultiplePillField<BranchIdName>
                placeholder="Select branch code"
                type={FieldType.LookUp}
                values={selectedBranch! ?? []}
                getKey={(b) => b.id}
                getLabel={(b) => b.name}
                onRemove={(branch) => {
                  setSelectedBranches(selectedBranches.filter((b) => b.id !== branch.id));
                  setSelectedBranch(selectedBranch.filter((b) => b.id !== branch.id));
                }}
                onClickLookUp={() => setOpenBranch(true)}
              />
            </Stack>

            <Stack gap={4}>
              <DrawerFieldLabelWithClear
                label="Employee Code"
                value={filterForm.values.Code!}
                onClick={() => clearFilter("Code")}
              />
              <TextInput
                placeholder="Enter employee code"
                key={filterForm.key("Code")}
                {...filterForm.getInputProps("Code")}
              />
            </Stack>

            <Stack gap={4}>
              <Flex className="flex flex-col gap-2">
                <DrawerFieldLabelWithClear
                  label="Employee Name"
                  value={filterForm.values.Name!}
                  onClick={() => clearFilter("Name")}
                />
                <TextInput
                  placeholder="Enter employee name"
                  key={filterForm.key("Name")}
                  {...filterForm.getInputProps("Name")}
                />
              </Flex>
            </Stack>
          </Fragment>
        )}

        {/* Schedule */}
        <Stack gap={4}>
          <DrawerFieldLabelWithClear
            label="Schedule"
            value={filterForm.values.Schedule!}
            onClick={() => {
              filterForm.setFieldValue("Schedule", null);
              setSelectedScheduleRecord([]);
            }}
          />
          <TextInput
            placeholder="Select schedule"
            key={filterForm.key("Schedule")}
            {...filterForm.getInputProps("Schedule")}
            type={FieldType.LookUp}
            onClickLookUp={() => setOpenSchedule(true)}
            value={filterForm.values.Schedule! ?? ""}
          />
        </Stack>

        {/* Offset Date and Transaction Date */}
        <Stack gap={0}>
          <Tabs value={activeTab} onChange={(val) => setActiveTab(val as "offset" | "transaction")}>
            <Tabs.Panel value="offset">
              <Stack gap={5}>
                <Flex className="w-full flex flex-row justify-between">
                  <Text className="text-[#747474] text-sm font-bold">Offset Date</Text>
                  {cutOffPeriod[0] === null && (
                    <IconTransfer onClick={toggleTab} className="cursor-pointer" size={20} />
                  )}
                  {cutOffPeriod[0] != null && (
                    <Text
                      className="text-[#559cda] hover:text-[#559cdaad] text-xs cursor-pointer"
                      children="Clear"
                      onClick={clearDateRange}
                    />
                  )}
                </Flex>
                <DateRangePickerInput
                  dateValue={cutOffPeriod}
                  setDateValue={(dateRange: [string | null, string | null]) => {
                    setCutOffPeriod(dateRange);
                    filterForm.setValues({
                      DateField: "dateFiled",
                    });
                  }}
                  direction="column"
                  size="md"
                />
              </Stack>
            </Tabs.Panel>

            <Tabs.Panel value="transaction">
              <Stack gap={5}>
                <Flex className="w-full flex flex-row justify-between">
                  <Text className="text-[#747474] text-sm font-bold">Transaction Date</Text>
                  {cutOffPeriod[0] === null && (
                    <IconTransfer onClick={toggleTab} className="cursor-pointer" size={20} />
                  )}
                  {cutOffPeriod[0] != null && (
                    <Text
                      className="text-[#559cda] hover:text-[#559cdaad] text-xs cursor-pointer"
                      children="Clear"
                      onClick={clearDateRange}
                    />
                  )}
                </Flex>
                <DateRangePickerInput
                  dateValue={cutOffPeriod}
                  setDateValue={(dateRange: [string, string]) => {
                    setCutOffPeriod(dateRange);
                    filterForm.setValues({
                      DateField: "dateTransaction",
                    });
                  }}
                  direction="column"
                  size="md"
                />
              </Stack>
            </Tabs.Panel>
          </Tabs>
        </Stack>

        {/* Offset Hours */}
        <Stack gap={4}>
          <DrawerFieldLabelWithClear
            label="Offset Hours"
            value={filterForm.values.numOfhours ? "has value" : undefined}
            onClick={() => clearFilter("numOfhours")}
          />
          <NumberInput
            placeholder="Enter offset hours"
            key={filterForm.key("numOfhours")}
            {...filterForm.getInputProps("numOfhours")}
            allowNegative={false}
          />
        </Stack>

        {/* Status */}
        <Stack gap={4}>
          <DrawerFieldLabelWithClear
            label="Status"
            value={docStatusIds?.length! > 0 ? "has value" : undefined}
            onClick={() => {
              setDocStatusIds([]);
              filterForm.setFieldValue("DocStatusIds", []);
            }}
          />

          <MultiSelect
            size="md"
            placeholder="Select status"
            data={docStatusMultiArray}
            value={docStatusIds?.map(String) ?? []}
            onChange={onHandleSelectStatus}
          />
        </Stack>
        <ScheduleListModal
          onSelect={onHandleSelectSchedule}
          selectedRecords={selectedScheduleRecord}
          setSelectedRecords={setSelectedScheduleRecord!}
          onSelectedRecordsChange={(records) => setSelectedScheduleRecord(records)}
        />
        {/* Branch Lookup */}
        <BranchListModal
          opened={openBranch}
          onClose={() => setOpenBranch(false)}
          selectedBranches={selectedBranches}
          setSelectedBranches={setSelectedBranches}
          onSelect={onHandleSelectBranch}
          selectionMode="multiple"
        />
      </Stack>
    </Drawer>
  );
}
