/**
 * @version    HRDotNet(v.2.0.0)
 * @author     Hersvin Fred De La Cruz Labastida
 */

import { useEffect, useState } from "react";
import { IconTransfer } from "@tabler/icons-react";
import { Flex, Stack, Tabs, Text } from "@mantine/core";
import { DateRangePickerInput, Drawer, MultiSelect } from "@shared/components";
import DrawerFooterButtons from "@shared/ui/drawer/footer";
import { useChangeScheduleForm } from "./Form";
import { useChangeOfScheduleStore } from "../../store";
import { useChangeOfScheduleContext } from "../../context";
import { docStatusMultiArray } from "@shared/utils/sharedUtils";
import { placeholder } from "shared/assets/data/placeholder.json";
import ScheduleListModal from "../Modal/dialog/ScheduleListModal";
import { DateTimeUtils } from "@shared/utils/DateTimeUtils";
import { SchedulesItems } from "../../assets/Types";
import { BranchItems, useBranchStore } from "@shared/api/lookups/branch";
import { BranchListModal } from "@shared/modules/maintenance/Branches";
import { ClearableTextInput, ClearableTextInputLookUp } from "@shared/components/clearable-input-field";
import DrawerFieldLabelWithClear from "@shared/ui/display/LabelWithClear";
import MultiplePillField from "@shared/components/select-fields/multiple-pill/multiple-pill";
import { FieldType } from "@shared/components/input-fields/text-input";

type FormProps = ReturnType<typeof useChangeScheduleForm>;
interface Props {
  filterForm: FormProps;
  isNotUser?: boolean;
}

type BranchItem = {
  id: number;
  name: string;
};

export const DATE_RANGE_TAB = {
  COS: "cos",
  TRANSACTION: "transaction",
} as const;

export type DateRangeTabKey = (typeof DATE_RANGE_TAB)[keyof typeof DATE_RANGE_TAB];

export default function DrawerFilter({ filterForm, isNotUser = false }: Props) {
  const store = useChangeOfScheduleStore();
  const { onHandleSubmitFilter } = useChangeOfScheduleContext();

  const [openBranches, setOpenBranches] = useState(false);
  const { selectedBranch, setSelectedBranch, selectedBranches, setSelectedBranches } = useBranchStore();

  const toggleTab = () => {
    store.setFilterActiveTab(
      store.filterActiveTab === DATE_RANGE_TAB.COS ? DATE_RANGE_TAB.TRANSACTION : DATE_RANGE_TAB.COS
    );
    store.setCOSPeriodFilter([null, null]);
  };

  useEffect(() => {
    if (
      store.openDrawer &&
      store.filterActiveTab === DATE_RANGE_TAB.COS &&
      store.storedFilters.DateFrom &&
      store.storedFilters.DateTo
    ) {
      filterForm.setFieldValue("DateField", store.storedFilters.DateField);
    }
  }, [store.openDrawer]);

  const submitFilter = (values: typeof filterForm.values) => {
    const dateFrom = store.cosPeriodFilter[0];
    const dateTo = store.cosPeriodFilter[1];

    const formattedValues = {
      ...values,

      DateFrom: dateFrom ? DateTimeUtils.isoToDateDefault(dateFrom) : null,
      DateTo: dateTo ? DateTimeUtils.isoToDateDefault(dateTo) : null,

      BranchIds: selectedBranch.length > 0 ? selectedBranch.map((branch) => branch.id) : null,
    };

    store.setStoredFilters({
      ...store.storedFilters,
      ...formattedValues,
      dateFrom,
      dateTo,
      DateField: values.DateField,
    });

    onHandleSubmitFilter(formattedValues);

    store.setOpenDrawer(false);
  };

  const clearAllFilter = () => {
    store.setFormStatus(null);
    store.setCOSPeriodFilter([null, null]);
    store.setSelectedScheduleRecord([]);
    store.setBranchCode([]);
    store.setSelectedBranchCode([]);

    setSelectedBranches([]);
    setSelectedBranch([]);
    store.setDocStatusIds([]);

    filterForm.reset();
    filterForm.setFieldValue("BranchIds", []);
  };

  const clearFilter = (label: string) => {
    filterForm.setFieldValue(label, null);
    if (label === "BranchIds") {
      setSelectedBranches([]);
      setSelectedBranch([]);
    }
  };

  const clearDateRange = () => {
    store.setCOSPeriodFilter([null, null]);
    filterForm.setFieldValue("DateField", null);
  };

  const onHandleSelectSchedule = (values: SchedulesItems[]) => {
    const selectedValue = values[0];

    if (values.length > 0) {
      store.setSchedule(selectedValue);

      filterForm.setFieldValue("RequestSchedule", selectedValue.name);

      filterForm.setFieldValue("RequestedScheduleId", selectedValue.id);

      store.setRequestedSchedule({
        timeIn: selectedValue.timeIn,
        timeOut: selectedValue.timeOut,
      });
    }

    store.setOpenSchedule(false);
  };

  const onHandleSelectBranch = (items: BranchItems[]) => {
    setSelectedBranches(items);
    setSelectedBranch(items.map((item) => ({ id: item.id, name: item.code })));
    store.setOpenBranchCode(false);
  };

  const onHandleSelectStatus = (values: string[]) => {
    const ids = values.map(Number);

    store.setDocStatusIds(ids);
    filterForm.setFieldValue("DocStatusIds", ids);
  };

  return (
    <Drawer
      size="xs"
      position="right"
      title="Filter By"
      opened={store.openDrawer}
      withCloseButton={false}
      onClose={() => {
        store.setOpenDrawer(false);
        store.setSelectedScheduleRecord([]);
      }}
      styles={{ body: { height: "100%" } }}
      overlayProps={{ backgroundOpacity: 0, blur: 0 }}
      formProps={{ onSubmit: filterForm.onSubmit(submitFilter) }}
      footer={<DrawerFooterButtons handleClear={clearAllFilter} />}>
      <Stack className="gap-2 2xl:gap-4">
        <ClearableTextInput
          label={placeholder.documentNo.label}
          placeholder={placeholder.documentNo.placeholder}
          value={filterForm.values.DocumentNo!}
          onClickRemove={() => {
            clearFilter("DocumentNo");
          }}
          onBlur={(value) => filterForm.setFieldValue("DocumentNo", value.target.value.trim() || null)}
          form={filterForm}
          fieldName="DocumentNo"
        />

        {isNotUser && (
          <Stack>
            <Stack gap={4}>
              <DrawerFieldLabelWithClear
                label="Branch Code"
                value={selectedBranch?.length! > 0 ? "has value" : undefined}
                onClick={() => clearFilter("BranchIds")}
              />
              <MultiplePillField<BranchItem>
                placeholder="Select branch code"
                type={FieldType.LookUp}
                values={selectedBranch! ?? []}
                getKey={(b) => b.id}
                getLabel={(b) => b.name}
                onRemove={(branch) => {
                  setSelectedBranches(selectedBranches.filter((b) => b.id !== branch.id));
                  setSelectedBranch(selectedBranch.filter((b) => b.id !== branch.id));
                }}
                onClickLookUp={() => setOpenBranches(true)}
              />
            </Stack>

            <ClearableTextInput
              label={placeholder.employeeCode.label}
              placeholder={placeholder.employeeCode.placeholder}
              value={filterForm.values.Code!}
              onClickRemove={() => {
                clearFilter("Code");
              }}
              form={filterForm}
              fieldName="Code"
              onBlur={(value) => filterForm.setFieldValue("Code", value.target.value.trim() || null)}
            />

            <ClearableTextInput
              label={placeholder.employeeName.label}
              placeholder={placeholder.employeeName.placeholder}
              value={filterForm.values.Name!}
              onClickRemove={() => {
                clearFilter("Name");
              }}
              form={filterForm}
              fieldName="Name"
              onBlur={(value) => filterForm.setFieldValue("Name", value.target.value.trim() || null)}
            />
          </Stack>
        )}
        <Stack gap={0}>
          <Tabs value={store.filterActiveTab} onChange={(val) => store.setFilterActiveTab(val as DateRangeTabKey)}>
            <Tabs.Panel value={DATE_RANGE_TAB.COS}>
              <Stack gap={4}>
                <Flex className="w-full flex flex-row justify-between">
                  <Text className="text-[#747474] text-sm font-bold">{placeholder.cosPeriod.label}</Text>
                  {store.cosPeriodFilter[0] === null && (
                    <IconTransfer size={20} onClick={toggleTab} className="cursor-pointer" />
                  )}
                  {store.cosPeriodFilter[0] != null && (
                    <Text
                      className="text-[#559cda] hover:text-[#559cdaad] text-xs cursor-pointer"
                      children="Clear"
                      onClick={clearDateRange}
                    />
                  )}
                </Flex>

                <DateRangePickerInput
                  size="md"
                  direction="column"
                  dateValue={store.cosPeriodFilter}
                  setDateValue={(date) => {
                    store.setCOSPeriodFilter(date);
                    filterForm.setFieldValue("DateField", "dateFrom");
                  }}
                />
              </Stack>
            </Tabs.Panel>

            <Tabs.Panel value={DATE_RANGE_TAB.TRANSACTION}>
              <Stack gap={4}>
                <Flex className="w-full flex flex-row justify-between">
                  <Text className="text-[#747474] text-sm font-bold">{placeholder.transactionDate.label}</Text>
                  {store.cosPeriodFilter[0] === null && (
                    <IconTransfer size={20} onClick={toggleTab} className="cursor-pointer" />
                  )}
                  {store.cosPeriodFilter[0] != null && (
                    <Text
                      className="text-[#559cda] hover:text-[#559cdaad] text-xs cursor-pointer"
                      children="Clear"
                      onClick={clearDateRange}
                    />
                  )}
                </Flex>
                <DateRangePickerInput
                  size="md"
                  direction="column"
                  dateValue={store.cosPeriodFilter}
                  setDateValue={(date) => {
                    store.setCOSPeriodFilter(date);
                    filterForm.setFieldValue("DateField", "dateTransaction");
                  }}
                />
              </Stack>
            </Tabs.Panel>
          </Tabs>
        </Stack>

        <ClearableTextInputLookUp
          label={placeholder.requestSchedule.label}
          placeholder={placeholder.requestSchedule.placeholder}
          value={filterForm.values.RequestSchedule!}
          onClickRemove={() => {
            filterForm.setFieldValue("RequestSchedule", null);
            filterForm.setFieldValue("RequestedScheduleId", null);

            store.setSelectedScheduleRecord([]);
          }}
          onClickLookUp={() => store.setOpenSchedule(true)}
          form={filterForm}
          fieldName="RequestSchedule"
        />

        <Stack gap={4}>
          <DrawerFieldLabelWithClear
            label="Status"
            value={store.docStatusIds?.length > 0 ? "1" : ""}
            onClick={() => {
              store.setDocStatusIds([]);
              filterForm.setFieldValue("DocStatusIds", []);
            }}
          />

          <MultiSelect
            size="md"
            placeholder="Select status"
            data={docStatusMultiArray}
            value={store.docStatusIds?.map(String) ?? []}
            onChange={onHandleSelectStatus}
          />
        </Stack>

        <ScheduleListModal
          onSelect={onHandleSelectSchedule}
          selectedRecords={store.selectedScheduleRecord}
          setSelectedRecords={store.setSelectedScheduleRecord!}
          onSelectedRecordsChange={(records) => store.setSelectedScheduleRecord(records)}
        />

        <BranchListModal
          opened={openBranches}
          onClose={() => setOpenBranches(false)}
          selectedBranches={selectedBranches}
          setSelectedBranches={setSelectedBranches}
          onSelect={onHandleSelectBranch}
          selectionMode="multiple"
        />
      </Stack>
    </Drawer>
  );
}
