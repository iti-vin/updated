/**
 * @version    HRDotNet(v.2.0.0)
 * @author     Hersvin Fred De La Cruz Labastida
 */

import { Stack } from "@mantine/core";
import { useGlobalStore } from "@shared/store";
import { Select, Button, TextInput, DateRangePickerInput, Drawer } from "@shared/components";
import DrawerFieldLabelWithClear from "@shared/ui/display/LabelWithClear";
import { useHolidayStore } from "../../store/store";
import { useCutoffFilterForm } from "./Form";
import { holidayTypeData, repeatData } from "../../assets/Values";

type NewRequestFormValues = ReturnType<typeof useCutoffFilterForm>;
interface DrawerFilterProps {
  filterForm: NewRequestFormValues;
  isNotUser?: boolean;
}

export default function DrawerFilter({ filterForm }: DrawerFilterProps) {
  const { twoDate, setTwoDate } = useGlobalStore();
  const { filterDrawer, setFilterDrawer } = useHolidayStore();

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
              label="Holiday Code."
              // value={filterForm.values.DocumentNo!}
              onClick={() => clearFilter("DocumentNo")}
            />

            <TextInput
              placeholder="Type Holiday Code"
              radius="md"
              classNames={{ input: "poppins" }}
              key={filterForm.key("code")}
              {...filterForm.getInputProps("code")}
              styles={{ label: { color: "#6d6d6d", fontSize: "15px" } }}
            />

            <DrawerFieldLabelWithClear
              label="Holiday Name."
              // value={filterForm.values.DocumentNo!}
              onClick={() => clearFilter("DocumentNo")}
            />

            <TextInput
              placeholder="Type Holiday Name"
              radius="md"
              classNames={{ input: "poppins" }}
              key={filterForm.key("name")}
              {...filterForm.getInputProps("name")}
              styles={{ label: { color: "#6d6d6d", fontSize: "15px" } }}
            />

            <DrawerFieldLabelWithClear
              label="Holiday Date."
              // value={filterForm.values.DocumentNo!}
              onClick={() => clearFilter("DocumentNo")}
            />

            <DateRangePickerInput
              fl="From Date"
              sl="To Date"
              fp="From"
              sp="To"
              direction="column"
              dateValue={twoDate}
              setDateValue={(date) => {
                setTwoDate(date);
                // filterForm.setValues({
                //   DateField: "dateFiled",
                // });
              }}
            />

            <DrawerFieldLabelWithClear
              label="Holiday Type"
              // value={filterForm.values.LogTypeId!}
              onClick={() => clearFilter("type")}
            />

            <Select
              data={holidayTypeData}
              // value={filterForm.values.LogTypeId}
            />

            <DrawerFieldLabelWithClear
              label="Location"
              // value={filterForm.values.TimeInOut!}
              onClick={() => clearFilter("TimeInOut")}
            />
            <Select
              data={[{ value: "1", label: "Philippines" }]}
              // value={filterForm.values.LogTypeId}
            />
            <DrawerFieldLabelWithClear
              label="Repeat"
              // value={filterForm.values.TimeInOut!}
              onClick={() => clearFilter("TimeInOut")}
            />
            <Select
              data={repeatData}
              // value={filterForm.values.LogTypeId}
            />
          </Stack>
        </div>
      </div>
    </Drawer>
  );
}
