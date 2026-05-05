/**
 * @version    HRDotNet(v.2.0.0)
 * @author     Hersvin Fred De La Cruz Labastida
 */

import { Flex, Stack } from "@mantine/core";
import { ModalProps } from "@shared/assets/types/Modal";
import { Drawer, TextInput } from "@shared/components";
import DrawerFieldLabelWithClear from "@shared/ui/display/LabelWithClear";
import DrawerFooterButtons from "@shared/ui/drawer/footer";
import { EmployeeMovementFilters, useEmployeeMovementFilterForm } from "./Form";
import { useEmployeeMovementStore } from "../../store";
import { queryClient } from "@/services/client";

type FilterFormValues = ReturnType<typeof useEmployeeMovementFilterForm>;

interface EmployeeMovementDrawerFilterProps extends ModalProps {
  filterForm: FilterFormValues;
}

export default function EmployeeMovementDrawerFilter(props: EmployeeMovementDrawerFilterProps) {
  const { storedPage, setStoredFilters, setStoredPage } = useEmployeeMovementStore();

  const onHandleSubmit = (values: EmployeeMovementFilters) => {
    queryClient.invalidateQueries({ queryKey: ["employee-movement"] });
    setStoredFilters({
      code: values.code,
      name: values.name,
      documentNo: values.documentNo,
    });
    setStoredPage({ ...storedPage, Page: 1 });
  };

  const onHandleClear = () => {
    props.filterForm.reset();
  };

  const clearEachField = (field: string) => {
    props.filterForm.setFieldValue(field, null);
  };

  return (
    <Drawer
      size="xs"
      position="right"
      opened={props.opened}
      onClose={props.onClose}
      title="Filter By"
      withCloseButton={false}
      overlayProps={{ backgroundOpacity: 0, blur: 0 }}
      styles={{ body: { height: "100%" } }}
      formProps={{ onSubmit: props.filterForm.onSubmit(onHandleSubmit) }}
      footer={<DrawerFooterButtons handleClear={onHandleClear} />}>
      <Stack>
        {/* Document Number */}
        <Stack gap={4}>
          <Flex className="flex flex-col gap-2">
            <DrawerFieldLabelWithClear
              label="Document No."
              value={props.filterForm.values.documentNo!}
              onClick={() => clearEachField("documentNo")}
            />
            <TextInput
              placeholder="Enter document no."
              value={props.filterForm.values.documentNo ?? ""}
              onChange={(e) => props.filterForm.setFieldValue("documentNo", e.target.value)}
            />
          </Flex>
        </Stack>

        {/* Employee Name */}
        <Stack gap={4}>
          <Flex className="flex flex-col gap-2">
            <DrawerFieldLabelWithClear
              label="Employee Name"
              value={props.filterForm.values.name!}
              onClick={() => clearEachField("name")}
            />
            <TextInput
              placeholder="Enter employee name"
              value={props.filterForm.values.name ?? ""}
              onChange={(e) => props.filterForm.setFieldValue("name", e.target.value)}
            />
          </Flex>
        </Stack>

        {/* Employee Code */}
        <Stack gap={4}>
          <DrawerFieldLabelWithClear
            label="Employee Code"
            value={props.filterForm.values.code!}
            onClick={() => clearEachField("code")}
          />
          <TextInput
            placeholder="Enter employee code"
            value={props.filterForm.values.code ?? ""}
            onChange={(e) => props.filterForm.setFieldValue("code", e.target.value)}
          />
        </Stack>

        {/* Movement Type */}
        {/* <Stack gap={4}>
          <DrawerFieldLabelWithClear label="Movement Type" />
          <MultiSelect size="md" placeholder="Select movement type" data={[]} />
        </Stack> */}

        {/* Date Range */}
        {/* <Stack gap={4}>
          <DrawerFieldLabelWithClear label="Date Transaction" />
          <DateRangePickerInput
            size="md"
            direction="column"
            dateValue={["", ""]}
            setDateValue={(dateRange) => alert(dateRange)}
          />
        </Stack> */}

        {/* Doc Status */}
        {/* <Stack gap={4}>
          <DrawerFieldLabelWithClear label="Status" />
          <MultiSelect size="md" placeholder="Select status" data={[]} />
        </Stack> */}
      </Stack>
    </Drawer>
  );
}
