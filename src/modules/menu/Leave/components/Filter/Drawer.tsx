/**
 * @version    HRDotNet(v.2.0.0)
 * @author     Hersvin Fred De La Cruz Labastida
 */
//--- React Modules
import { Fragment, useEffect, useState } from "react";
//--- Mantine Modules
import { Flex, Stack, Tabs, Text } from "@mantine/core";
//--- Icons
import { IconTransfer } from "@tabler/icons-react";

import { DateTimeUtils } from "@shared/utils/DateTimeUtils";
import useLeaveStore from "../../store/LeaveStore";
import { DateRangePickerInput, Drawer, Select, TextInput, MultiSelect } from "@shared/components";
import DrawerFooterButtons from "@shared/ui/drawer/footer";
import { useLeaveForm } from "./Form";
import { useGlobalStore } from "@shared/store";
import DrawerFieldLabelWithClear from "@shared/ui/display/LabelWithClear";
import { docStatusMultiArray, toTitleCase } from "@shared/utils/sharedUtils";
import { useLeaveContext } from "../../context";
import { Panel } from "@shared/assets/types/Global";
import { BranchListModal } from "@shared/modules/maintenance/Branches";
import { BranchItems, useBranchStore } from "@shared/api/lookups/branch";
import { FieldType } from "@shared/components/input-fields/text-input";
import MultiplePillField from "@shared/components/select-fields/multiple-pill/multiple-pill";

type FilterFormValues = ReturnType<typeof useLeaveForm>;
interface DrawerFilterProps {
  filterForm: FilterFormValues;
  isNotUser?: boolean;
  panel?: Panel;
}

export default function LeaveDrawerFilter({ isNotUser = false, filterForm }: DrawerFilterProps) {
  const { twoDate, setTwoDate } = useGlobalStore();
  const { onHandleClearFilter, onHandleSubmitFilter } = useLeaveContext();
  const { leaveType, openDialog, docStatusIds, setLoading, setOpenDialog, setDataFilter, setDocStatusIds } =
    useLeaveStore();
  const { selectedBranch, setSelectedBranch, selectedBranches, setSelectedBranches } = useBranchStore();

  const [openBranches, setOpenBranches] = useState(false);
  const [activeTab, setActiveTab] = useState<"leave" | "transaction">("leave");

  const toggleTab = () => {
    setActiveTab((prev) => (prev === "leave" ? "transaction" : "leave"));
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
      DateFrom: twoDate[0] === null ? null : DateTimeUtils.getIsoDateFull(String(twoDate[0])),
      DateTo: twoDate[1] === null ? null : DateTimeUtils.getIsoDateFull(String(twoDate[1])),
      DocStatusIds: docStatusIds.length > 0 ? docStatusIds.map(Number) : null,
      BranchIds: selectedBranch.length > 0 ? selectedBranch.map((branch) => branch.id) : null,
      DateField: values.DateField ?? "dateFrom",
    };

    const cleanedValues = Object.fromEntries(
      Object.entries(formattedValues).filter(([_, value]) => {
        if (value === null || value === undefined) return false;
        if (typeof value === "string" && value.trim() === "") return false;
        return true;
      })
    );
    const nextFilters: Record<string, any> = { ...cleanedValues };
    (["DateFrom", "DateTo"] as const).forEach((k) => formattedValues[k] ?? delete nextFilters[k]);
    !(formattedValues.DateFrom && formattedValues.DateTo) && delete nextFilters.DateField;
    onHandleSubmitFilter(nextFilters);
    if (!filterForm.isDirty() && selectedBranch.length <= 0 && twoDate[0] == null) {
      onHandleClearFilter();
      setSelectedBranches([]);
      setSelectedBranch([]);
    }
    setDataFilter(formattedValues);
    setOpenDialog("");
  };

  const clearAllFilter = () => {
    setLoading(true);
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
  };

  const onHandleSelectBranch = (items: BranchItems[]) => {
    setSelectedBranches(items);
    setSelectedBranch(items.map((item) => ({ id: item.id, name: item.code })));
    setOpenBranches(false);
  };

  const onHandleSelectStatus = (values: string[]) => {
    const ids = values.map(Number);

    setDocStatusIds(ids);
    filterForm.setFieldValue("DocStatusIds", ids);
  };

  type BranchItem = {
    id: number;
    name: string;
  };

  return (
    <Drawer
      size="xs"
      position="right"
      title="Filter By"
      withCloseButton={false}
      onClose={() => setOpenDialog("")}
      styles={{ body: { height: "100%" } }}
      opened={openDialog === "DrawerFilter"}
      overlayProps={{ backgroundOpacity: 0, blur: 0 }}
      formProps={{ onSubmit: filterForm.onSubmit(submitFilter) }}
      footer={<DrawerFooterButtons handleClear={clearAllFilter} />}>
      <div className="w-full h-full flex flex-col gap justify-between">
        <div className="flex flex-col gap-2 2xl:gap-4">
          <Stack>
            {/* Document No. */}
            <Stack gap={4}>
              <Flex className="flex flex-col gap-2">
                <DrawerFieldLabelWithClear
                  label="Document No."
                  value={filterForm.values.DocumentNo ?? undefined}
                  onClick={() => clearFilter("DocumentNo")}
                />

                <TextInput
                  placeholder="Type document no."
                  value={filterForm.values.DocumentNo ?? ""}
                  onChange={(e) => filterForm.setFieldValue("DocumentNo", e.target.value)}
                />
              </Flex>
            </Stack>

            {/* For Reviewal/Approval/Filings */}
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
                    value={filterForm.values.Code ?? undefined}
                    onClick={() => clearFilter("Code")}
                  />
                  <TextInput
                    placeholder="Enter employee code"
                    value={filterForm.values.Code ?? ""}
                    onChange={(e) => filterForm.setFieldValue("Code", e.target.value)}
                  />
                </Stack>
                <Stack gap={4}>
                  <Flex className="flex flex-col gap-2">
                    <DrawerFieldLabelWithClear
                      label="Employee Name"
                      value={filterForm.values.Name?.trim() ?? undefined}
                      onClick={() => clearFilter("Name")}
                    />
                    <TextInput
                      placeholder="Enter employee name"
                      value={filterForm.values.Name ?? ""}
                      onChange={(e) => filterForm.setFieldValue("Name", e.target.value)}
                    />
                  </Flex>
                </Stack>
              </Fragment>
            )}

            {/* Leave Parameter */}
            <Stack gap={4}>
              <Flex className="flex flex-col gap-2">
                <DrawerFieldLabelWithClear
                  label="Leave Type"
                  value={filterForm.values.LeaveParameter!}
                  onClick={() => clearFilter("LeaveParameter")}
                />
                <Select
                  placeholder="Select leave type"
                  key={filterForm.key("LeaveParameter")}
                  value={filterForm.values.LeaveParameter!}
                  data={[
                    ...leaveType.map((item) => ({
                      value: item.name,
                      label: toTitleCase(item.name),
                    })),
                    {
                      label: "Vacation Leave",
                      value: "Vacation Leave",
                    },
                  ]}
                  onChange={(selectedValue) => {
                    const selectedItem = [
                      ...leaveType,
                      {
                        name: "Vacation Leave",
                        value: "Vacation Leave",
                      },
                    ].find((item) => item.name === selectedValue);

                    if (selectedItem) {
                      filterForm.setFieldValue("LeaveParameter", selectedItem.name);
                    }
                  }}
                />
              </Flex>
            </Stack>

            {/* Leave Period and Transaction Date */}
            <Tabs value={activeTab} onChange={(val) => setActiveTab(val as "transaction" | "leave")}>
              <Tabs.Panel value="leave">
                <Stack gap={5}>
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
                    numberOfMonths={1}
                    dateValue={twoDate}
                    setDateValue={(date) => {
                      setTwoDate(date);
                      filterForm.setValues({
                        DateField: "dateFrom",
                      });
                    }}
                  />
                </Stack>
              </Tabs.Panel>

              <Tabs.Panel value="transaction">
                <Stack gap={5}>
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
                    dateValue={twoDate}
                    numberOfMonths={1}
                    setDateValue={(date) => {
                      setTwoDate(date);
                      filterForm.setValues({
                        DateField: "dateTransaction",
                      });
                    }}
                  />
                </Stack>
              </Tabs.Panel>
            </Tabs>

            {/* Doc Status */}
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
                data={[...docStatusMultiArray, { value: "13", label: "Partially Posted" }]}
                value={docStatusIds?.map(String) ?? []}
                onChange={onHandleSelectStatus}
              />
            </Stack>

            <BranchListModal
              opened={openBranches}
              onClose={() => setOpenBranches(false)}
              selectedBranches={selectedBranches}
              setSelectedBranches={setSelectedBranches}
              onSelect={onHandleSelectBranch}
              selectionMode="multiple"
            />
          </Stack>
        </div>
      </div>
    </Drawer>
  );
}
