/**
 * @version    HRDotNet(v.2.0.0)
 * @author     Hersvin Fred De La Cruz Labastida
 */

import { useEffect, useState } from "react";
import { IconDots, IconTransfer } from "@tabler/icons-react";
import { Flex, ScrollArea, Stack, Tabs, Text } from "@mantine/core";
import { useMissedLogStore } from "../../store/main";
import { useMissedLogContext } from "../../context";
import { Select, TextInput, DateRangePickerInput, TimePickerInput, Drawer, MultiSelect } from "@shared/components";
import DrawerFieldLabelWithClear from "@shared/ui/display/LabelWithClear";
import { useMissedLogForm } from "./Form";
import DrawerFooterButtons from "@shared/ui/drawer/footer";
import { docStatusMultiArray, logTypeArray } from "@shared/utils/sharedUtils";
import { placeholder } from "shared/assets/data/placeholder.json";
import { DateTimeUtils } from "@shared/utils/DateTimeUtils";
import { FilterDateTab, FilterPayloadKey } from "../../constant";
import { BranchListModal } from "@shared/modules/maintenance/Branches";
import { BranchItems } from "@shared/api/lookups/branch";

type FormProps = ReturnType<typeof useMissedLogForm>;
interface Props {
  filterForm: FormProps;
  isNotUser?: boolean;
}

type DateTabType = FilterDateTab.MissedLog | FilterDateTab.Transaction;

export default function DrawerFilter({ isNotUser = false, filterForm }: Props) {
  const store = useMissedLogStore();
  const { onHandleSubmitFilter } = useMissedLogContext();

  const [activeTab, setActiveTab] = useState<DateTabType>(FilterDateTab.MissedLog);

  const toggleTab = () => {
    setActiveTab((prev) => (prev === FilterDateTab.MissedLog ? FilterDateTab.Transaction : FilterDateTab.MissedLog));
    store.setMLPeriodFilter([null, null]);
  };

  useEffect(() => {
    if (store.showDrawer && store.storedFilters.DateFrom && store.storedFilters.DateTo) {
      store.setMLPeriodFilter([store.storedFilters.DateFrom, store.storedFilters.DateTo]);
      filterForm.setValues({
        DateField: store.storedFilters.DateField,
      });
    }
  }, [store.showDrawer]);

  useEffect(() => {
    store.setFormStatus([]);
  }, []);

  const submitFilter = (values: typeof filterForm.values) => {
    const [DateFrom, DateTo] = store.mlPeriodFilter;

    const formattedValues = {
      ...values,

      DocumentNo: values.DocumentNo?.trim() || null,

      Code: values.Code?.trim() || null,
      Name: values.Name?.trim() || null,

      DateFrom: DateFrom ? DateTimeUtils.isoToDateDefault(DateFrom) : null,
      DateTo: DateTo ? DateTimeUtils.isoToDateDefault(DateTo) : null,

      DocStatusIds: (store.formStatus ?? []).length > 0 ? store.formStatus : undefined,
    };

    store.setStoredFilters({
      ...store.storedFilters,
      ...formattedValues,
      DateFrom,
      DateTo,
      DateField: values.DateField,
    });

    onHandleSubmitFilter(formattedValues);
    store.setShowDrawer(false);
  };

  const clearAllFilter = () => {
    store.setFormStatus([]);
    store.setMLPeriodFilter([null, null]);
    filterForm.reset();
    filterForm.setFieldValue("BranchIds", []);
    store.setSelectedBranchCode([]);
  };

  const clearFilter = (label: string) => {
    filterForm.setFieldValue(label, null);
  };

  const clearDateRange = () => {
    store.setMLPeriodFilter([null, null]);
  };

  const onHandleSelectBranch = (values: BranchItems[]) => {
    const filtered = values.filter((v) => v.id);
    store.setSelectedBranchCode(filtered);
    store.setBranchCode(filtered);
    store.setOpenBranchCode(false);
    filterForm.setValues({
      BranchIds: filtered.map((v) => v.id),
    });
  };

  const handleChange = (values: string[]) => {
    store.setFormStatus(values.map(Number));
  };

  return (
    <Drawer
      size="xs"
      position="right"
      title="Filter By"
      opened={store.showDrawer}
      withCloseButton={false}
      onClose={() => store.setShowDrawer(false)}
      styles={{ body: { height: "100%" } }}
      overlayProps={{ backgroundOpacity: 0, blur: 0 }}
      formProps={{ onSubmit: filterForm.onSubmit(submitFilter) }}
      footer={<DrawerFooterButtons handleClear={clearAllFilter} />}>
      <ScrollArea h="85vh" type="never">
        <Stack>
          {/* Document No */}
          <Stack gap={4}>
            <DrawerFieldLabelWithClear
              label={placeholder.documentNo.label}
              value={filterForm.values.DocumentNo!}
              onClick={() => {
                clearFilter("DocumentNo");
              }}
            />
            <TextInput
              placeholder={placeholder.documentNo.placeholder}
              value={filterForm.values.DocumentNo ?? ""}
              onChange={(e) => filterForm.setFieldValue("DocumentNo", e.target.value)}
            />
          </Stack>
          {/* For Reviewal/Approval/Filings */}
          {isNotUser && (
            <Stack>
              <Stack gap={4}>
                <DrawerFieldLabelWithClear
                  label={placeholder.branchCode.label}
                  value={filterForm.values.BranchIds && filterForm.values.BranchIds.length > 0 ? "filled" : undefined}
                  onClick={() => {
                    filterForm.setFieldValue("BranchIds", []);
                    store.setSelectedBranchCode([]);
                  }}
                />
                <MultiSelect
                  placeholder="Select banch code"
                  readOnly
                  data={store.selectedBranchCode
                    .filter((b) => b.id)
                    .map((b) => ({
                      value: String(b.id),
                      label: b.code,
                    }))}
                  value={store.selectedBranchCode.filter((b) => b.id).map((b) => String(b.id))}
                  onClick={() => store.setOpenBranchCode(true)}
                  classNames={{
                    pill: "text-[var(--dark-gray)] font-medium",
                    input: "rounded-lg py-2",
                    wrapper: "rounded-lg",
                    inputField: "placeholder:text-red-400 text-base",
                  }}
                  rightSection={<IconDots />}
                />
              </Stack>

              <Stack gap={4}>
                <DrawerFieldLabelWithClear
                  label={placeholder.employeeCode.label}
                  value={filterForm.values.Code!}
                  onClick={() => {
                    clearFilter("Code");
                  }}
                />
                <TextInput
                  placeholder={placeholder.employeeCode.placeholder}
                  value={filterForm.values.Code ?? ""}
                  onChange={(e) => filterForm.setFieldValue("Code", e.target.value)}
                />
              </Stack>

              <Stack gap={4}>
                <DrawerFieldLabelWithClear
                  label={placeholder.employeeName.label}
                  value={filterForm.values.Name!}
                  onClick={() => {
                    filterForm.setFieldValue("Name", null);
                  }}
                />
                <TextInput
                  placeholder={placeholder.employeeName.placeholder}
                  value={filterForm.values.Name ?? ""}
                  onChange={(e) => filterForm.setFieldValue("Name", e.target.value)}
                />
              </Stack>
            </Stack>
          )}
          {/* Date Range */}
          <Stack gap={4}>
            <Tabs value={activeTab} onChange={(val) => setActiveTab(val as DateTabType)}>
              <Tabs.Panel value={FilterDateTab.MissedLog}>
                <Stack gap={4}>
                  <Flex className="w-full flex flex-row justify-between">
                    <Text className="text-[#747474] text-sm font-bold">{placeholder.missedLogPeriod.label}</Text>
                    {store.mlPeriodFilter[0] === null && (
                      <IconTransfer onClick={toggleTab} className="cursor-pointer" size={20} />
                    )}
                    {store.mlPeriodFilter[0] != null && (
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
                    numberOfMonths={1}
                    dateValue={store.mlPeriodFilter}
                    setDateValue={(date) => {
                      store.setMLPeriodFilter(date);
                      filterForm.setValues({
                        DateField: FilterPayloadKey.MissedLogPeriod,
                      });
                    }}
                  />
                </Stack>
              </Tabs.Panel>

              <Tabs.Panel value={FilterDateTab.Transaction}>
                <Stack gap={4}>
                  <Flex className="w-full flex flex-row justify-between">
                    <Text className="text-[#747474] text-sm font-bold">{placeholder.transactionDate.label}</Text>
                    {store.mlPeriodFilter[0] === null && (
                      <IconTransfer onClick={toggleTab} className="cursor-pointer" size={20} />
                    )}
                    {store.mlPeriodFilter[0] != null && (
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
                    numberOfMonths={1}
                    dateValue={store.mlPeriodFilter}
                    setDateValue={(date) => {
                      store.setMLPeriodFilter(date);
                      filterForm.setValues({
                        DateField: FilterPayloadKey.DateTransaction,
                      });
                    }}
                  />
                </Stack>
              </Tabs.Panel>
            </Tabs>
          </Stack>
          {/* Log Type */}
          <Stack gap={4}>
            <DrawerFieldLabelWithClear
              label={placeholder.logType.label}
              value={filterForm.values.LogTypeId!}
              onClick={() => {
                clearFilter("LogTypeId");
              }}
            />

            <Select
              placeholder={placeholder.logType.placeholder}
              data={logTypeArray}
              value={filterForm.values.LogTypeId}
              onChange={(selectedValue) => {
                const selectedOption = logTypeArray.find((option) => option.value === selectedValue);
                filterForm.setValues({
                  LogTypeId: selectedOption?.value!,
                });
              }}
            />
          </Stack>
          {/* Log Time */}
          <Stack gap={4}>
            <DrawerFieldLabelWithClear
              label={placeholder.logTime.label}
              value={filterForm.values.TimeInOut || undefined}
              onClick={() => {
                clearFilter("TimeInOut");
              }}
            />
            <TimePickerInput
              key={filterForm.key("TimeInOut")}
              value={filterForm.values.TimeInOut || undefined}
              setValue={(e) => {
                filterForm.setValues({ TimeInOut: e });
              }}
            />
          </Stack>
          {/* Status */}

          <Stack gap={4}>
            <DrawerFieldLabelWithClear
              label={placeholder.status.label}
              value={(store.formStatus ?? null)?.map(String)}
              onClick={() => {
                store.setFormStatus(null);
              }}
            />

            <MultiSelect
              placeholder={placeholder.docStatus.placeholder}
              data={docStatusMultiArray}
              value={(store.formStatus ?? [])?.map(String)}
              onChange={handleChange}
            />
          </Stack>

          <BranchListModal
            selectionMode="multiple"
            onSelect={onHandleSelectBranch}
            selectedBranches={store.selectedBranchCode}
            setSelectedBranches={store.setSelectedBranchCode!}
            opened={store.isOpenBranchCode}
            onClose={() => store.setOpenBranchCode(false)}
          />
        </Stack>
      </ScrollArea>
    </Drawer>
  );
}
