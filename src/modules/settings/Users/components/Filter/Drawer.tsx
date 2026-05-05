/**
 * @version    HRDotNet(v.2.0.0)
 * @author     Hersvin Fred De La Cruz Labastida
 */

import { Stack } from "@mantine/core";
import { Button, TextInput, Drawer, DatePickerInput, Select } from "@shared/components";
import DrawerFieldLabelWithClear from "@shared/ui/display/LabelWithClear";
import { useUserStore } from "../../store/store";
import { useFilterForm, UserFilterForm } from "./Form";
import { useUserFormContext } from "../../context";

type NewRequestFormValues = ReturnType<typeof useFilterForm>;
interface DrawerFilterProps {
  filterForm: NewRequestFormValues;
  isNotUser?: boolean;
}

export default function DrawerFilter({ filterForm }: DrawerFilterProps) {
  const { storedFilters, filterDrawer, setFilterDrawer } = useUserStore();
  const { onHandleSubmitFilter, onHandleClearFilter } = useUserFormContext();

  const clearAllFilter = () => {
    onHandleClearFilter();
    filterForm.reset();
  };

  const submitFilter = (values: UserFilterForm) => {
    const formattedValues = {
      ...values,
    };
    const cleanedValues = Object.fromEntries(Object.entries(formattedValues).filter(([_, value]) => value !== null));
    const nextFilters = { ...storedFilters, ...cleanedValues };

    onHandleSubmitFilter(nextFilters);
    setFilterDrawer(false);
  };

  const clearFilter = (label: string) => {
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

            <DrawerFieldLabelWithClear
              label="Employee Name"
              value={filterForm.values.Name!}
              onClick={() => clearFilter("Name")}
            />

            <TextInput
              placeholder="Type Email Address Name."
              radius="md"
              classNames={{ input: "poppins" }}
              key={filterForm.key("Name")}
              {...filterForm.getInputProps("Name")}
              styles={{ label: { color: "#6d6d6d", fontSize: "15px" } }}
            />

            <DrawerFieldLabelWithClear
              label="Username"
              value={filterForm.values.Username!}
              onClick={() => clearFilter("Username")}
            />

            <TextInput
              placeholder="Type Email Address Name."
              radius="md"
              classNames={{ input: "poppins" }}
              key={filterForm.key("Username")}
              {...filterForm.getInputProps("Username")}
              styles={{ label: { color: "#6d6d6d", fontSize: "15px" } }}
            />

            <DrawerFieldLabelWithClear
              label="User Group"
              value={filterForm.values.UserGroup!}
              onClick={() => clearFilter("UserGroup")}
            />

            <Select
              radius="md"
              placeholder="Select User Group"
              classNames={{ input: "poppins" }}
              data={[
                { value: String(1), label: "Completed" },
                { value: String(2), label: "Posted" },
                { value: String(3), label: "Cancelled" },
                { value: String(4), label: "Failed" },
              ]}
              value={filterForm.values.UserGroup}
              onChange={(userGroup) => {
                filterForm.setValues({ UserGroup: userGroup });
              }}
              styles={{ label: { color: "#6d6d6d", fontSize: "15px" } }}
            />

            <DrawerFieldLabelWithClear
              label="Created By"
              value={filterForm.values.CreatedBy!}
              onClick={() => clearFilter("CreatedBy")}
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
              label="Date Created"
              value={filterForm.values.DateCreated!}
              onClick={() => clearFilter("DateCreated")}
            />
            <DatePickerInput placeholder="Select date created" value={""} setValue={() => {}} />

            <DrawerFieldLabelWithClear
              label="Last Login"
              value={filterForm.values.LastLogin!}
              onClick={() => clearFilter("LastLogin ")}
            />
            <DatePickerInput placeholder="Select date last login" value={""} setValue={() => {}} />

            <DrawerFieldLabelWithClear
              label="Status"
              // value={filterForm.values.DocumentNo!}
              onClick={() => clearFilter("employeeName")}
            />

            <Select
              radius="md"
              placeholder="Select Status"
              classNames={{ input: "poppins" }}
              data={[
                { value: String(1), label: "Active" },
                { value: String(2), label: "Inactive" },
                { value: String(3), label: "Pending" },
              ]}
              value={filterForm.values.Status}
              onChange={(status) => {
                // filterForm.setValues({ DocStatus: status });
                console.log(status);
              }}
              styles={{ label: { color: "#6d6d6d", fontSize: "15px" } }}
            />
          </Stack>
        </div>
      </div>
    </Drawer>
  );
}
