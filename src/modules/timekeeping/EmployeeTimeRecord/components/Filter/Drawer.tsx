/**
 * @version    HRDotNet(v.2.0.0)
 * @author     Hersvin Fred De La Cruz Labastida
 */

import { Fragment, useState } from "react";
import { IconTransfer } from "@tabler/icons-react";
import { Flex, Group, Stack, Tabs, Text } from "@mantine/core";
import { useGlobalStore } from "@shared/store";
import { DateTimeUtils } from "@shared/utils/DateTimeUtils";
import {
  Select,
  Button,
  TextInput,
  MultiSelect,
  DateRangePickerInput,
  TimePickerInput,
  Drawer,
} from "@shared/components";
import DrawerFieldLabelWithClear from "@shared/ui/display/LabelWithClear";
import { useEmployeeTimeRecordForm } from "./Form";
import { useEmployeeTimeRecordStore } from "../../store";
import { useMultiStepContext } from "../../context/MultiStepContext";

type NewRequestFormValues = ReturnType<typeof useEmployeeTimeRecordForm>;
interface DrawerFilterProps {
  filterForm: NewRequestFormValues;
  isNotUser?: boolean;
}

export default function DrawerFilter({ isNotUser = false, filterForm }: DrawerFilterProps) {
  const { twoDate, setTwoDate } = useGlobalStore();
  const { openDrawer, setOpenDrawer, setStoredFilters, storedFilters } = useEmployeeTimeRecordStore();
  const { onHandleSubmitFilter, onHandleClearFilter } = useMultiStepContext();

  const [activeTab, setActiveTab] = useState<"employeeTimeRecord" | "transaction">("employeeTimeRecord");
  const toggleTab = () => {
    setActiveTab((prev) => (prev === "employeeTimeRecord" ? "transaction" : "employeeTimeRecord"));
    setTwoDate([null, null]);
  };

  const clearAllFilter = () => {
    onHandleClearFilter();
    filterForm.reset();
  };

  const [formStatus, setFormStatus] = useState<number[]>([]);

  const handleChange = (values: string[]) => {
    setFormStatus(values.map(Number));
  };

  const submitFilter = (values: typeof filterForm.values) => {
    const formattedValues = {
      ...values,
      DateFrom: twoDate[0] === null ? null : DateTimeUtils.getIsoDateFull(twoDate[0]),
      DateTo: twoDate[1] === null ? null : DateTimeUtils.getIsoDateFull(twoDate[1]),
      DocStatusIds: formStatus.length > 0 ? formStatus : null,
    };
    const cleanedValues = Object.fromEntries(Object.entries(formattedValues).filter(([_, value]) => value !== null));
    onHandleSubmitFilter(cleanedValues);
    setOpenDrawer(false);
  };

  const clearFilter = (label: string) => {
    setStoredFilters({ ...storedFilters, [label]: undefined });
    filterForm.setFieldValue(label, null);
  };

  const clearDateRange = () => {
    setStoredFilters({ ...storedFilters, DateField: undefined, DateFrom: undefined, DateTo: undefined });
    setTwoDate([null, null]);
  };

  return (
    <Drawer
      opened={openDrawer}
      onClose={() => setOpenDrawer(false)}
      position="right"
      withCloseButton={false}
      size="xs"
      overlayProps={{ backgroundOpacity: 0, blur: 0 }}
      styles={{ body: { height: "100%" } }}
      title="Filter By"
      formProps={{
        onSubmit: filterForm.onSubmit(submitFilter),
      }}
      footer={
        <>
          <Button variant="outlineBlue" className="w-full" onClick={clearAllFilter}>
            CLEAR
          </Button>
          <Button variant="gradient" className="w-full" type="submit">
            APPLY
          </Button>
        </>
      }>
      <div className="w-full h-full flex flex-col gap justify-between">
        <div className="flex flex-col gap-2 2xl:gap-4">
          <Stack>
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

            {isNotUser && (
              <Fragment>
                <DrawerFieldLabelWithClear
                  label="Branch Code"
                  value={filterForm.values.BranchCode!}
                  onClick={() => clearFilter("BranchCode")}
                />

                <TextInput
                  placeholder="Type Branch Code."
                  radius="md"
                  classNames={{ input: "poppins" }}
                  key={filterForm.key("BranchCode")}
                  {...filterForm.getInputProps("BranchCode")}
                  styles={{ label: { color: "#6d6d6d", fontSize: "15px" } }}
                />

                <DrawerFieldLabelWithClear
                  label="Employee Code."
                  value={filterForm.values.Code!}
                  onClick={() => clearFilter("Code")}
                />

                <TextInput
                  placeholder="Type Employee Code."
                  radius="md"
                  classNames={{ input: "poppins" }}
                  key={filterForm.key("EmployeeCode")}
                  {...filterForm.getInputProps("EmployeeCode")}
                  styles={{ label: { color: "#6d6d6d", fontSize: "15px" } }}
                />

                <DrawerFieldLabelWithClear
                  label="Employee Name."
                  value={filterForm.values.Name!}
                  onClick={() => clearFilter("Name")}
                />

                <TextInput
                  placeholder="Type Employee Name."
                  radius="md"
                  classNames={{ input: "poppins" }}
                  key={filterForm.key("EmployeeName")}
                  {...filterForm.getInputProps("EmployeeName")}
                  styles={{ label: { color: "#6d6d6d", fontSize: "15px" } }}
                />
              </Fragment>
            )}
            <Tabs value={activeTab} onChange={(val) => setActiveTab(val as "transaction" | "employeeTimeRecord")}>
              <Tabs.Panel value="employeeTimeRecord">
                <Group>
                  <Flex className="w-full flex flex-row justify-between">
                    <Text c="#6d6d6d" fz={15}>
                      Log Date
                    </Text>
                    {twoDate[0] === null && <IconTransfer onClick={toggleTab} className="cursor-pointer" />}
                    {twoDate[0] != null && (
                      <Text
                        className="text-[#559cda] hover:text-[#559cdaad] text-xs cursor-pointer"
                        children="Clear"
                        onClick={clearDateRange}
                      />
                    )}
                  </Flex>

                  <DateRangePickerInput
                    fl="From Date"
                    sl="To Date"
                    fp="From"
                    sp="To"
                    direction="column"
                    dateValue={twoDate}
                    setDateValue={(date) => {
                      setTwoDate(date);
                      filterForm.setValues({
                        DateField: "dateFiled",
                      });
                    }}
                  />
                </Group>
              </Tabs.Panel>

              <Tabs.Panel value="transaction">
                <Group>
                  <Flex className="w-full flex flex-row justify-between">
                    <Text c="#6d6d6d" fz={15}>
                      Transaction Date
                    </Text>
                    {twoDate[0] === null && <IconTransfer onClick={toggleTab} className="cursor-pointer" />}
                    {twoDate[0] != null && (
                      <Text
                        className="text-[#559cda] hover:text-[#559cdaad] text-xs cursor-pointer"
                        children="Clear"
                        onClick={clearDateRange}
                      />
                    )}
                  </Flex>
                  <DateRangePickerInput
                    fl="From Date"
                    sl="To Date"
                    fp="From"
                    sp="To"
                    direction="column"
                    dateValue={twoDate}
                    setDateValue={(date) => {
                      setTwoDate(date);
                      filterForm.setValues({
                        DateField: "dateTransaction",
                      });
                    }}
                  />
                </Group>
              </Tabs.Panel>
            </Tabs>

            <DrawerFieldLabelWithClear
              label="Log Type"
              value={filterForm.values.LogTypeId!}
              onClick={() => clearFilter("LogTypeId")}
            />

            <Select
              data={[
                { value: "1", label: "Time In" },
                { value: "2", label: "Time Out" },
              ]}
              value={filterForm.values.LogTypeId}
              onChange={(selectedValue) => {
                const selectedOption = [
                  { value: "1", label: "Time In" },
                  { value: "2", label: "Time Out" },
                ].find((option) => option.value === selectedValue);
                filterForm.setValues({
                  LogTypeId: selectedOption?.value!,
                });
              }}
            />

            <DrawerFieldLabelWithClear
              label="Log Time"
              value={filterForm.values.TimeInOut!}
              onClick={() => clearFilter("TimeInOut")}
            />

            <TimePickerInput
              value={filterForm.values.TimeInOut!}
              setValue={(e) => {
                filterForm.setValues({ TimeInOut: e! });
              }}
              styles={{ label: { color: "#6d6d6d", fontSize: "15px" } }}
            />

            {!isNotUser && (
              <Fragment>
                <MultiSelect
                  label="Processed By"
                  placeholder="Select Name"
                  radius="md"
                  classNames={{ input: "poppins" }}
                  data={[]}
                  styles={{ label: { color: "#6d6d6d", fontSize: "15px" } }}
                />

                <MultiSelect
                  label="Status"
                  radius="md"
                  placeholder="Select Status"
                  classNames={{ input: "poppins" }}
                  data={[
                    { value: String(1), label: "Filed" },
                    { value: String(2), label: "Approve" },
                    { value: String(3), label: "Cancelled" },
                    { value: String(4), label: "Reviewed" },
                  ]}
                  value={formStatus.map(String)}
                  onChange={handleChange}
                  styles={{ label: { color: "#6d6d6d", fontSize: "15px" } }}
                />
              </Fragment>
            )}
          </Stack>
        </div>
      </div>
    </Drawer>
  );
}
