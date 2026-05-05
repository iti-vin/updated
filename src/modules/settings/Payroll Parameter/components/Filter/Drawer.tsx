/**
 * @version    HRDotNet(v.2.0.0)
 * @author     Hersvin Fred De La Cruz Labastida
 */

import { Stack } from "@mantine/core";
// import { useGlobalStore } from "@shared/store";
import { Button, TextInput, Drawer, DatePickerInput } from "@shared/components";
import DrawerFieldLabelWithClear from "@shared/ui/display/LabelWithClear";
import { usePayrollParameterStore } from "../../store/store";
import { usePayrollParameterFilterForm } from "./Form";

type NewRequestFormValues = ReturnType<typeof usePayrollParameterFilterForm>;
interface DrawerFilterProps {
  filterForm: NewRequestFormValues;
  isNotUser?: boolean;
}

export default function DrawerFilter({ filterForm }: DrawerFilterProps) {
  // const { twoDate, setTwoDate } = useGlobalStore();
  const { filterDrawer, setFilterDrawer } = usePayrollParameterStore();

  const clearAllFilter = () => {
    // onHandleClearFilter();
    filterForm.reset();
  };

  // const [formStatus, setFormStatus] = useState<number[]>([]);

  // const handleChange = (values: string[]) => {
  //   setFormStatus(values.map(Number));
  // };

  const submitFilter = () => {};

  const clearFilter = (label: string) => {
    // setStoredFilters({ ...storedFilters, [label]: undefined });
    filterForm.setFieldValue(label, null);
  };

  // const clearDateRange = () => {
  //   // setStoredFilters({ ...storedFilters, DateField: undefined, DateFrom: undefined, DateTo: undefined });
  //   setTwoDate([null, null]);
  // };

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
              label="Payroll Parameter Code."
              // value={filterForm.values.DocumentNo!}
              onClick={() => clearFilter("DocumentNo")}
            />

            <TextInput
              placeholder="Type Payroll Parameter Code"
              radius="md"
              classNames={{ input: "poppins" }}
              key={filterForm.key("code")}
              {...filterForm.getInputProps("code")}
              styles={{ label: { color: "#6d6d6d", fontSize: "15px" } }}
            />

            <DrawerFieldLabelWithClear
              label="Payroll Parameter Name."
              // value={filterForm.values.DocumentNo!}
              onClick={() => clearFilter("DocumentNo")}
            />

            <TextInput
              placeholder="Type Payroll Parameter Name"
              radius="md"
              classNames={{ input: "poppins" }}
              key={filterForm.key("name")}
              {...filterForm.getInputProps("name")}
              styles={{ label: { color: "#6d6d6d", fontSize: "15px" } }}
            />

            <DrawerFieldLabelWithClear
              label="Date Created"
              // value={filterForm.values.DocumentNo!}
              onClick={() => clearFilter("DocumentNo")}
            />

            <DatePickerInput placeholder="Select date created" value={""} setValue={() => {}} />

            <DrawerFieldLabelWithClear
              label="Created By."
              // value={filterForm.values.DocumentNo!}
              onClick={() => clearFilter("DocumentNo")}
            />

            <TextInput
              placeholder="Created By "
              radius="md"
              classNames={{ input: "poppins" }}
              key={filterForm.key("name")}
              {...filterForm.getInputProps("name")}
              styles={{ label: { color: "#6d6d6d", fontSize: "15px" } }}
            />
          </Stack>
        </div>
      </div>
    </Drawer>
  );
}
