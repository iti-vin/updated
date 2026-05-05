/**
 * @version    HRDotNet(v.2.0.0)
 * @author     Hersvin Fred De La Cruz Labastida
 */

import { useState } from "react";
import { Stack } from "@mantine/core";
import { Button, TextInput, MultiSelect, Drawer, DatePickerInput } from "@shared/components";
import DrawerFieldLabelWithClear from "@shared/ui/display/LabelWithClear";
import { useSchedulerSetupStore } from "../../store/store";
import { useFilterForm } from "./Form";

type NewRequestFormValues = ReturnType<typeof useFilterForm>;
interface DrawerFilterProps {
  filterForm: NewRequestFormValues;
  isNotUser?: boolean;
}

export default function DrawerFilter({ filterForm }: DrawerFilterProps) {
  const { filterDrawer, setFilterDrawer } = useSchedulerSetupStore();

  const clearAllFilter = () => {
    // onHandleClearFilter();
    filterForm.reset();
  };

  const [formStatus, setFormStatus] = useState<number[]>([]);

  const handleChange = (values: string[]) => {
    setFormStatus(values.map(Number));
  };

  const submitFilter = () => {};

  const clearFilter = (label: string) => {
    // setStoredFilters({ ...storedFilters, [label]: undefined });
    filterForm.setFieldValue(label, null);
  };

  return (
    <Drawer
      opened={filterDrawer}
      onClose={() => setFilterDrawer(false)}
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
              label="Employee Code"
              // value={filterForm.values.DocumentNo!}
              onClick={() => clearFilter("employeeCode")}
            />

            <TextInput
              placeholder="Type Employee Code."
              radius="md"
              classNames={{ input: "poppins" }}
              key={filterForm.key("employeeCode")}
              {...filterForm.getInputProps("employeeCode")}
              styles={{ label: { color: "#6d6d6d", fontSize: "15px" } }}
            />

            <DrawerFieldLabelWithClear
              label="Employee Name"
              // value={filterForm.values.DocumentNo!}
              onClick={() => clearFilter("employeeName")}
            />

            <TextInput
              placeholder="Type Employee Name."
              radius="md"
              classNames={{ input: "poppins" }}
              key={filterForm.key("employeeCode")}
              {...filterForm.getInputProps("employeeCode")}
              styles={{ label: { color: "#6d6d6d", fontSize: "15px" } }}
            />

            <DrawerFieldLabelWithClear
              label=" Department"
              // value={filterForm.values.DocumentNo!}
              onClick={() => clearFilter("employeeName")}
            />

            <MultiSelect
              radius="md"
              placeholder="Select Department"
              classNames={{ input: "poppins" }}
              data={[
                { value: String(1), label: "Completed" },
                { value: String(2), label: "Posted" },
                { value: String(3), label: "Cancelled" },
                { value: String(4), label: "Failed" },
              ]}
              value={formStatus.map(String)}
              onChange={handleChange}
              styles={{ label: { color: "#6d6d6d", fontSize: "15px" } }}
            />

            <DrawerFieldLabelWithClear
              label=" Designation"
              // value={filterForm.values.DocumentNo!}
              onClick={() => clearFilter("employeeName")}
            />

            <MultiSelect
              radius="md"
              placeholder="Select Designation"
              classNames={{ input: "poppins" }}
              data={[
                { value: String(1), label: "Completed" },
                { value: String(2), label: "Posted" },
                { value: String(3), label: "Cancelled" },
                { value: String(4), label: "Failed" },
              ]}
              value={formStatus.map(String)}
              onChange={handleChange}
              styles={{ label: { color: "#6d6d6d", fontSize: "15px" } }}
            />

            <DrawerFieldLabelWithClear
              label=" Role Type"
              // value={filterForm.values.DocumentNo!}
              onClick={() => clearFilter("employeeName")}
            />

            <MultiSelect
              radius="md"
              placeholder="Select Role Type"
              classNames={{ input: "poppins" }}
              data={[
                { value: String(1), label: "Completed" },
                { value: String(2), label: "Posted" },
                { value: String(3), label: "Cancelled" },
                { value: String(4), label: "Failed" },
              ]}
              value={formStatus.map(String)}
              onChange={handleChange}
              styles={{ label: { color: "#6d6d6d", fontSize: "15px" } }}
            />

            <DrawerFieldLabelWithClear
              label="Created By"
              // value={filterForm.values.DocumentNo!}
              onClick={() => clearFilter("employeeName")}
            />

            <TextInput
              placeholder="Type Created By."
              radius="md"
              classNames={{ input: "poppins" }}
              key={filterForm.key("employeeCode")}
              {...filterForm.getInputProps("employeeCode")}
              styles={{ label: { color: "#6d6d6d", fontSize: "15px" } }}
            />

            <DrawerFieldLabelWithClear
              label="Date Posted"
              // value={filterForm.values.DocumentNo!}
              onClick={() => clearFilter("employeeName")}
            />
            <DatePickerInput placeholder="Select date created" value={""} setValue={() => {}} />

            <DrawerFieldLabelWithClear
              label="Status"
              // value={filterForm.values.DocumentNo!}
              onClick={() => clearFilter("employeeName")}
            />

            <MultiSelect
              radius="md"
              placeholder="Select Status"
              classNames={{ input: "poppins" }}
              data={[
                { value: String(1), label: "Probationary" },
                { value: String(2), label: "Regular" },
                { value: String(3), label: "Cancelled" },
                { value: String(4), label: "Failed" },
              ]}
              value={formStatus.map(String)}
              onChange={handleChange}
              styles={{ label: { color: "#6d6d6d", fontSize: "15px" } }}
            />
          </Stack>
        </div>
      </div>
    </Drawer>
  );
}
