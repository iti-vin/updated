/**
 * @version    HRDotNet(v.2.0.0)
 * @author     Hersvin Fred De La Cruz Labastida
 */

import { Fragment, useEffect, useState } from "react";
import { IconTransfer } from "@tabler/icons-react";
import { Flex, Stack, Tabs, Text } from "@mantine/core";
import { useGlobalStore } from "@shared/store";
import { DateTimeUtils } from "@shared/utils/DateTimeUtils";
import { useCTOStore } from "../../store";
import { DateRangePickerInput, Drawer, MultiSelect, Select, TextInput } from "@shared/components";
import { useCTOContext } from "../../context";
import DrawerFieldLabelWithClear from "@shared/ui/display/LabelWithClear";
import { useCTOForm } from "./Form";
import DrawerFooterButtons from "@shared/ui/drawer/footer";
import { docStatusMultiArray } from "@shared/utils/sharedUtils";
import { useLeaveOptions } from "@shared/api/lookups";
import { Panel } from "@shared/assets/types/Global";
import MultiplePillField from "@shared/components/select-fields/multiple-pill/multiple-pill";
import { FieldType } from "@shared/components/input-fields/text-input";
import { BranchItems, useBranchStore } from "@shared/api/lookups/branch";
import { BranchListModal } from "@shared/modules/maintenance/Branches";

type FilterFormValues = ReturnType<typeof useCTOForm>;
interface DrawerFilterProps {
  isNotUser?: boolean;
  filterForm: FilterFormValues;
  panel?: Panel;
}
type BranchItem = {
  id: number;
  name: string;
};

export default function DrawerFilter({ isNotUser = false, filterForm }: DrawerFilterProps) {
  const { twoDate, setTwoDate } = useGlobalStore();
  const { openDrawer, setOpenDrawer, docStatusIds, setDocStatusIds } = useCTOStore();
  const { onHandleSubmitFilter, onHandleClearFilter, cutOffPeriod } = useCTOContext();
  const { selectedBranch, setSelectedBranch, selectedBranches, setSelectedBranches } = useBranchStore();
  const [openBranches, setOpenBranches] = useState(false);
  const [activeTab, setActiveTab] = useState<"cto" | "transaction">("cto");
  const toggleTab = () => {
    setActiveTab((prev) => (prev === "cto" ? "transaction" : "cto"));
    setTwoDate([null, null]);
  };

  useEffect(() => {
    setDocStatusIds([]);
    filterForm.setValues({
      DocStatusIds: [],
      BranchIds: [],
      BranchCode: null,
    });
    setSelectedBranch([]);
    setSelectedBranches([]);
  }, []);

  const submitFilter = (values: typeof filterForm.values) => {
    const formattedValues = {
      ...values,
      Code: values.Code ?? null,
      Name: values.Name ?? null,
      DateFrom: twoDate[0] === null ? null : DateTimeUtils.getIsoDateFull(twoDate[0]),
      DateTo: twoDate[1] === null ? null : DateTimeUtils.getIsoDateFull(twoDate[1]),
      DocStatusIds: docStatusIds.length > 0 ? docStatusIds.map(Number) : null,
      BranchIds: selectedBranch.length >= 0 ? selectedBranch.map((branch) => branch.id) : null,
      DateField: values.DateField ? values.DateField : "dateFrom",
    };

    const cleanedValues = Object.fromEntries(
      Object.entries(formattedValues).filter(([_, value]) => {
        if (value === null || value === undefined) return false;
        if (typeof value === "string" && value.trim() === "") return false;
        return true;
      })
    );
    const nextFilters = { ...cleanedValues };
    (["DateFrom", "DateTo"] as const).forEach((k) => formattedValues[k] ?? delete nextFilters[k]);
    !(formattedValues.DateFrom && formattedValues.DateTo) && delete nextFilters.DateField;

    onHandleSubmitFilter(nextFilters);

    if (!filterForm.isDirty() && selectedBranch.length <= 0 && cutOffPeriod[0] == null) {
      onHandleClearFilter();
      setSelectedBranches([]);
      setSelectedBranch([]);
    }
    setOpenDrawer(false);
  };

  const clearAllFilter = () => {
    setTwoDate([null, null]);
    setSelectedBranches([]);
    setSelectedBranch([]);
    setDocStatusIds([]);
    filterForm.reset();
  };

  const clearFilter = (label: string) => {
    filterForm.setFieldValue(label, null);
    if (label === "BranchIds") {
      setSelectedBranches([]);
      setSelectedBranch([]);
    }
  };

  const clearDateRange = () => {
    setTwoDate([null, null]);
    filterForm.setFieldValue("DateField", null);
  };

  const { data } = useLeaveOptions();

  const onHandleSelectStatus = (values: string[]) => {
    const ids = values.map(Number);

    setDocStatusIds(ids);
    filterForm.setFieldValue("DocStatusIds", ids);
  };

  const onHandleSelectBranch = (items: BranchItems[]) => {
    setSelectedBranches(items);
    setSelectedBranch(items.map((item) => ({ id: item.id, name: item.code })));
    setOpenBranches(false);
  };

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
      formProps={{ onSubmit: filterForm.onSubmit(submitFilter) }}
      footer={<DrawerFooterButtons handleClear={clearAllFilter} />}>
      <Stack>
        {/* Document No. */}
        <Stack gap={4}>
          <DrawerFieldLabelWithClear
            label="Document No."
            value={filterForm.values.DocumentNo!}
            onClick={() => clearFilter("DocumentNo")}
          />
          <TextInput
            placeholder="Enter document no."
            value={filterForm.values.DocumentNo ?? ""}
            onChange={(e) => filterForm.setFieldValue("DocumentNo", e.target.value)}
          />
        </Stack>
        {/* Branch Code, Employee Code and Employee Name */}
        {isNotUser && (
          <Fragment>
            <Stack gap={4}>
              <DrawerFieldLabelWithClear
                label="Branch Code"
                value={selectedBranch?.length! > 0 ? "has value" : undefined}
                onClick={() => clearFilter("BranchIds")}
              />
              <MultiplePillField<BranchItem>
                placeholder="Select branch code"
                type={FieldType.LookUp}
                values={selectedBranch! ?? []}
                getKey={(b) => b.id}
                getLabel={(b) => b.name}
                onRemove={(branch) => {
                  setSelectedBranches(selectedBranches.filter((b) => b.id !== branch.id));
                  setSelectedBranch(selectedBranch.filter((b) => b.id !== branch.id));
                }}
                onClickLookUp={() => setOpenBranches(true)}
              />
            </Stack>
            <Stack gap={4}>
              <DrawerFieldLabelWithClear
                label="Employee Code"
                value={filterForm.values.Code!}
                onClick={() => clearFilter("Code")}
              />
              <TextInput
                placeholder="Enter employee code"
                value={filterForm.values.Code ?? ""}
                onChange={(e) => filterForm.setFieldValue("Code", e.target.value)}
              />
            </Stack>
            <Stack gap={4}>
              <DrawerFieldLabelWithClear
                label="Employee Name"
                value={filterForm.values.Name!}
                onClick={() => clearFilter("Name")}
              />
              <TextInput
                placeholder="Enter employee name"
                value={filterForm.values.Name ?? ""}
                onChange={(e) => filterForm.setFieldValue("Name", e.target.value)}
              />
            </Stack>
          </Fragment>
        )}
        {/* Leave Option */}
        <Stack gap={4}>
          <DrawerFieldLabelWithClear
            label="Leave Option"
            value={filterForm.values.LeaveOptionId!}
            onClick={() => clearFilter("LeaveOptionId")}
          />
          <Select
            placeholder="Select leave option"
            data={data?.items
              ?.slice()
              .reverse()
              .map((item) => ({
                value: String(item.id),
                label: item.name,
              }))}
            value={filterForm.values.LeaveOptionId}
            onChange={(data) => {
              filterForm.setValues({ LeaveOptionId: data });
            }}
          />
        </Stack>
        {/* Leave Period and Transaction Date */}
        <Tabs value={activeTab} onChange={(val) => setActiveTab(val as "transaction" | "cto")}>
          <Tabs.Panel value="cto">
            <Stack gap={4}>
              <Flex className="w-full flex flex-row justify-between">
                <Text className="text-[#747474] text-sm font-bold">Leave Period</Text>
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
                size="md"
                direction="column"
                dateValue={twoDate}
                numberOfMonths={1}
                setDateValue={(dateRange: [string | null, string | null]) => {
                  setTwoDate(dateRange);
                  filterForm.setValues({
                    DateField: "dateFrom",
                  });
                }}
              />
            </Stack>
          </Tabs.Panel>

          <Tabs.Panel value="transaction">
            <Stack gap={4}>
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
                size="md"
                direction="column"
                numberOfMonths={1}
                dateValue={twoDate}
                setDateValue={(dateRange: [string | null, string | null]) => {
                  setTwoDate(dateRange);
                  filterForm.setValues({
                    DateField: "dateTransaction",
                  });
                }}
              />
            </Stack>
          </Tabs.Panel>
        </Tabs>
        {/* Status */}
        <Stack gap={4}>
          <DrawerFieldLabelWithClear
            label="Status"
            value={docStatusIds?.length > 0 ? "1" : ""}
            onClick={() => {
              setDocStatusIds([]);
              filterForm.setFieldValue("DocStatusIds", []);
            }}
          />
          <MultiSelect
            size="md"
            placeholder="Select status"
            data={[...docStatusMultiArray]}
            value={docStatusIds?.map(String) ?? []}
            onChange={onHandleSelectStatus}
          />

          <BranchListModal
            opened={openBranches}
            onClose={() => setOpenBranches(false)}
            selectedBranches={selectedBranches}
            setSelectedBranches={setSelectedBranches}
            onSelect={onHandleSelectBranch}
            selectionMode="multiple"
          />
        </Stack>
      </Stack>
    </Drawer>
  );
}
