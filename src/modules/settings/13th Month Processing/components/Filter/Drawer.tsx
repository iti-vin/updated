/**
 * @version    HRDotNet(v.2.0.0)
 * @author     Hersvin Fred De La Cruz Labastida
 */

import { useState } from "react";
import { Flex, Group, Stack, Text } from "@mantine/core";
import { useGlobalStore } from "@shared/store";
import { Button, TextInput, MultiSelect, DateRangePickerInput, Drawer, DatePickerInput } from "@shared/components";
import DrawerFieldLabelWithClear from "@shared/ui/display/LabelWithClear";
import { useThirteenMonthStore } from "../../store/store";
import { useFilterForm } from "./Form";

type NewRequestFormValues = ReturnType<typeof useFilterForm>;
interface DrawerFilterProps {
  filterForm: NewRequestFormValues;
  isNotUser?: boolean;
}

export default function DrawerFilter({ filterForm }: DrawerFilterProps) {
  const { twoDate, setTwoDate } = useGlobalStore();
  const { filterDrawer, setFilterDrawer } = useThirteenMonthStore();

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

  const clearDateRange = () => {
    // setStoredFilters({ ...storedFilters, DateField: undefined, DateFrom: undefined, DateTo: undefined });
    setTwoDate([null, null]);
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
              label="Document No."
              // value={filterForm.values.DocumentNo!}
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

            <Group>
              <Flex className="w-full flex flex-row justify-between">
                <Text c="#6d6d6d" fz={15}>
                  Transaction Date
                </Text>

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
                  // filterForm.setValues({
                  //   DateField: "dateTransaction",
                  // });
                }}
              />
            </Group>

            <DatePickerInput
              label="Transaction Date"
              placeholder="Select date created"
              value={""}
              setValue={() => {}}
            />

            <DatePickerInput label="Date Posted" placeholder="Select date created" value={""} setValue={() => {}} />

            <DatePickerInput label=" Release Date" placeholder="Select date created" value={""} setValue={() => {}} />

            <MultiSelect
              label="Status"
              radius="md"
              placeholder="Select Status"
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
          </Stack>
        </div>
      </div>
    </Drawer>
  );
}
