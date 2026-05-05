/**
 * @version    HRDotNet(v.2.0.0)
 * @author     Hersvin Fred De La Cruz Labastida
 */

import { Flex, Stack } from "@mantine/core";
import { Button, DatePickerInput, DateRangePickerInput, Drawer, TextInput } from "@shared/components";
import { usePayslipStore } from "../../store";

export default function FilterDrawer() {
  const { openDrawer, setOpenDrawer, setCutoffRange, cutoffRange, setStoredFilters } = usePayslipStore();

  return (
    <Drawer
      title="Filter By"
      opened={openDrawer}
      onClose={() => setOpenDrawer(false)}
      position="right"
      withCloseButton={false}
      size="xs"
      overlayProps={{ backgroundOpacity: 0, blur: 0 }}
      styles={{ body: { height: "100%" } }}
      footer={
        <Flex className="w-full flex flex-row justify-end gap-3">
          <Button
            variant="outlineBlue"
            onClick={() => {
              setCutoffRange([null, null]);
              setStoredFilters({});
            }}
            className="w-full">
            CLEAR
          </Button>

          <Button variant="gradient" type="submit" onClick={undefined} className="w-full">
            APPLY
          </Button>
        </Flex>
      }>
      <div className="w-full h-full flex flex-col gap justify-between">
        <Stack className="flex flex-col gap-4">
          <TextInput label="Payroll Documenet No" placeholder="Payroll Document No" />
          <TextInput label="TK Document No" placeholder="TK Document No" />
          <DateRangePickerInput direction="column" dateValue={cutoffRange} setDateValue={setCutoffRange} fl="Cutoff From" sl="Cutoff To" fp="Date From" sp="Date To" />
          <DatePickerInput size="md" label="Date" value={null} setValue={(value) => console.log(value)} />
        </Stack>
      </div>
    </Drawer>
  );
}
