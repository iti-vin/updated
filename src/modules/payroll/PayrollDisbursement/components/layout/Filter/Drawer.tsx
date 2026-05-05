/**
 * @version    HRDotNet(v.2.0.0)
 * @author     Hersvin Fred De La Cruz Labastida
 */

import { Fragment, useState } from "react";
import { IconChevronDown, IconTransfer } from "@tabler/icons-react";
import { Divider, Flex, Group, Select, Stack, Tabs, Text } from "@mantine/core";
import { useGlobalStore } from "@shared/store";
import { useSchedule } from "@shared/api/lookups";
import { Schedules } from "@shared/api/lookups/schedule";
import DrawerFooterButtons from "@shared/ui/drawer/footer";
import { DateTimeUtils } from "@shared/utils/DateTimeUtils";
import DrawerFieldLabelWithClear from "@shared/ui/display/LabelWithClear";
import { DateRangePickerInput, MultiSelect, TextInput, Drawer } from "@shared/components";
import { usePayrollDisbursementForm } from "./Form";
import { usePayrollDisbursementStore } from "../../../store";
import { useDisbursementContext } from "../../../context";

type FilterFormValues = ReturnType<typeof usePayrollDisbursementForm>;
interface DrawerFilterProps {
  filterForm: FilterFormValues;
  isNotUser?: boolean;
}

export default function DrawerFilter({ isNotUser = false, filterForm }: DrawerFilterProps) {
  const { twoDate, setTwoDate } = useGlobalStore();
  const { openDrawer, setOpenDrawer } = usePayrollDisbursementStore();
  const { onHandleSubmitFilter, onHandleClearFilter } = useDisbursementContext();

  const [activeTab, setActiveTab] = useState<"overtime" | "transaction">("transaction");
  const toggleTab = () => {
    setActiveTab((prev) => (prev === "overtime" ? "transaction" : "overtime"));
  };

  const [formStatus, setFormStatus] = useState<number[]>([]);

  const handleChange = (values: string[]) => {
    setFormStatus(values.map(Number));
  };

  const submitFilter = (values: typeof filterForm.values) => {
    const formattedValues = {
      ...values,
      DateFrom: twoDate[0] === null ? null : DateTimeUtils.getIsoDateFull(String(twoDate[0])),
      DateTo: twoDate[1] === null ? null : DateTimeUtils.getIsoDateFull(String(twoDate[1])),
      DocStatusIds: formStatus.length > 1 ? formStatus : null,
    };
    const cleanedValues = Object.fromEntries(Object.entries(formattedValues).filter(([_, value]) => value !== null));
    onHandleSubmitFilter(cleanedValues);
    setOpenDrawer(false);
  };

  const clearAllFilter = () => {
    setFormStatus([]);
    setTwoDate([null, null]);
    onHandleClearFilter();
    filterForm.reset();
  };

  const clearFilter = (label: string) => {
    filterForm.setFieldValue(label, null);
  };

  const clearDateRange = () => {
    setTwoDate([null, null]);
    filterForm.setFieldValue("DateField", null);
  };

  const { data } = useSchedule();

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
      <div className="w-full h-full flex flex-col gap justify-between">
        <div className="flex flex-col gap-2 2xl:gap-4">
          <Flex className="flex flex-col">
            {/* Document Number */}
            <Stack gap={10}>
              <Flex className="flex flex-col gap-2">
                <DrawerFieldLabelWithClear
                  label="Document No."
                  value={filterForm.values.DocumentNo!}
                  onClick={() => clearFilter("DocumentNo")}
                />
                <TextInput
                  placeholder="Type Document No."
                  radius="md"
                  classNames={{ input: "poppins" }}
                  key={filterForm.key("DocumentNo")}
                  {...filterForm.getInputProps("DocumentNo")}
                  styles={{ label: { color: "#6d6d6d", fontSize: "15px" } }}
                />
              </Flex>
              <Divider size={2} h={10} color="#edeeed" className="w-full" />
            </Stack>

            {/* For Reviewal/Approval/Filings */}
            {isNotUser && (
              <Fragment>
                <Stack gap={10}>
                  <Flex className="flex flex-col gap-2">
                    <DrawerFieldLabelWithClear
                      label="Branch Code."
                      value={filterForm.values.BranchCode!}
                      onClick={() => clearFilter("BranchCode")}
                    />
                    <TextInput
                      radius="md"
                      placeholder="UNAVAILABLE"
                      disabled
                      classNames={{ input: "poppins" }}
                      key={filterForm.key("BranchCode")}
                      {...filterForm.getInputProps("BranchCode")}
                      styles={{ label: { color: "#6d6d6d", fontSize: "15px" } }}
                    />
                  </Flex>
                  <Divider size={2} h={10} color="#edeeed" className="w-full" />
                </Stack>

                <Stack gap={10}>
                  <Flex className="flex flex-col gap-2">
                    <DrawerFieldLabelWithClear
                      label="Employee Code."
                      value={filterForm.values.Code!}
                      onClick={() => clearFilter("Code")}
                    />
                    <TextInput
                      placeholder="Type Employee Code."
                      radius="md"
                      classNames={{ input: "poppins" }}
                      key={filterForm.key("Code")}
                      {...filterForm.getInputProps("Code")}
                      styles={{ label: { color: "#6d6d6d", fontSize: "15px" } }}
                    />
                  </Flex>
                  <Divider size={2} h={10} color="#edeeed" className="w-full" />
                </Stack>
                <Stack gap={10}>
                  <Flex className="flex flex-col gap-2">
                    <DrawerFieldLabelWithClear
                      label="Employee Name."
                      value={filterForm.values.Name!}
                      onClick={() => filterForm.setFieldValue("Name", null)}
                    />
                    <TextInput
                      placeholder="Type Employee Name."
                      radius="md"
                      classNames={{ input: "poppins" }}
                      key={filterForm.key("Name")}
                      {...filterForm.getInputProps("Name")}
                      styles={{ label: { color: "#6d6d6d", fontSize: "15px" } }}
                    />
                  </Flex>
                  <Divider size={2} h={10} color="#edeeed" className="w-full" />
                </Stack>
              </Fragment>
            )}

            {/* Schedule */}
            <Stack gap={10}>
              <Flex className="flex flex-col gap-2">
                <DrawerFieldLabelWithClear
                  label="Schedule."
                  value={filterForm.values.Schedule!}
                  onClick={() => clearFilter("Schedule")}
                />
                <Select
                  radius="md"
                  classNames={{ input: "poppins" }}
                  data={(data?.items ?? []).map((item: Schedules) => ({
                    value: item.name,
                    label: item.name,
                  }))}
                  clearable
                  value={filterForm.values.Schedule}
                  onChange={(schedule) => {
                    filterForm.setValues({ Schedule: schedule });
                  }}
                  rightSection={<IconChevronDown size={14} />}
                  styles={{ label: { color: "#6d6d6d", fontSize: "15px" } }}
                />
              </Flex>
              <Divider size={2} h={10} color="#edeeed" className="w-full" />
            </Stack>

            {/* Date Range */}
            <Stack gap={10}>
              <Tabs value={activeTab} onChange={(val) => setActiveTab(val as "transaction" | "overtime")}>
                <Tabs.Panel value="overtime">
                  <Group>
                    <Flex className="w-full flex flex-row justify-between">
                      <Text className="text-[#747474] text-sm font-bold">Overtime Date</Text>
                      {twoDate[0] === null && <IconTransfer onClick={toggleTab} className="cursor-pointer" size={20} />}
                      {twoDate[0] != null && (
                        <Text
                          className="text-[#559cda] hover:text-[#559cdaad] text-xs cursor-pointer"
                          children="Clear"
                          onClick={clearDateRange}
                        />
                      )}
                    </Flex>
                    <DateRangePickerInput
                      direction="column"
                      dateValue={twoDate}
                      setDateValue={(dateRange: [string | null, string | null]) => {
                        setTwoDate(dateRange);
                        filterForm.setValues({
                          DateField: "dateFiled",
                        });
                      }}
                      fp="Date From"
                      sp="Date To"
                      size="sm"
                    />
                  </Group>
                </Tabs.Panel>

                <Tabs.Panel value="transaction">
                  <Group>
                    <Flex className="w-full flex flex-row justify-between">
                      <Text className="text-[#747474] text-sm font-bold">Transaction Date</Text>
                      {twoDate[0] === null && <IconTransfer onClick={toggleTab} className="cursor-pointer" size={20} />}
                      {twoDate[0] != null && (
                        <Text
                          className="text-[#559cda] hover:text-[#559cdaad] text-xs cursor-pointer"
                          children="Clear"
                          onClick={clearDateRange}
                        />
                      )}
                    </Flex>
                    <DateRangePickerInput
                      direction="column"
                      dateValue={twoDate}
                      setDateValue={(dateRange: [string, string]) => {
                        setTwoDate(dateRange);
                        filterForm.setValues({
                          DateField: "dateTransaction",
                        });
                      }}
                      fp="Date From"
                      sp="Date To"
                      size="sm"
                    />
                  </Group>
                </Tabs.Panel>
              </Tabs>
              <Divider size={2} h={10} color="#edeeed" className="w-full" />
            </Stack>

            {/* Status */}
            <Stack gap={10}>
              <Flex className="flex flex-col gap-2">
                <MultiSelect
                  label={<div className="font-semibold text-sm">Status</div>}
                  radius="md"
                  placeholder="Select Status"
                  classNames={{ input: "poppins" }}
                  data={[
                    { value: String(1), label: "Filed" },
                    { value: String(2), label: "Approved" },
                    { value: String(3), label: "Cancelled" },
                    { value: String(4), label: "Reviewed" },
                  ]}
                  value={formStatus.map(String)}
                  onChange={handleChange}
                  styles={{ label: { color: "#6d6d6d", fontSize: "15px" } }}
                />
              </Flex>
            </Stack>
          </Flex>
        </div>
      </div>
    </Drawer>
  );
}
