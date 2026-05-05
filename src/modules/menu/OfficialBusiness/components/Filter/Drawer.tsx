/**
 * @version    HRDotNet(v.2.0.0)
 * @author     Hersvin Fred De La Cruz Labastida
 */

import { useState } from "react";
import { IconTransfer } from "@tabler/icons-react";
import { Flex, Stack, Tabs, Text } from "@mantine/core";
import { useGlobalStore } from "@shared/store";
import { useOfficialBusinessStore } from "../../store";
import { useOfficialBusinessContext } from "../../context";
import { DateRangePickerInput, Drawer } from "@shared/components";
import { useOfficialBusinessForm } from "./Form";
import DrawerFooterButtons from "@shared/ui/drawer/footer";
import { docStatusMultiArray } from "@shared/utils/sharedUtils";
import { placeholder } from "shared/assets/data/placeholder.json";
import {
  ClearableMultiSelect,
  ClearableMultiSelectLookUp,
  ClearableTextInput,
  ClearableTextInputLookUp,
  ClearableTimePicker,
} from "@shared/components/clearable-input-field";
import { BranchListModal } from "@shared/modules/maintenance/Branches";
import { BranchItems } from "@shared/api/lookups/branch";
import LocationList from "@shared/modules/maintenance/Locations";
import { useLocationListStore } from "@shared/modules/store/LocationStore";
import { LocationItems } from "@shared/api/lookups/location";
import { DateTimeUtils } from "@shared/utils/DateTimeUtils";

type FormValues = ReturnType<typeof useOfficialBusinessForm>;
interface Props {
  filterForm: FormValues;
  isNotUser?: boolean;
}

export default function DrawerFilter({ isNotUser = false, filterForm }: Props) {
  const [openLocation, setOpenLocation] = useState(false);

  const globalStore = useGlobalStore();
  const store = useOfficialBusinessStore();
  const { onHandleSubmitFilter } = useOfficialBusinessContext();

  const [activeTab, setActiveTab] = useState<"officialBusiness" | "transaction">("officialBusiness");
  const toggleTab = () => {
    setActiveTab((prev) => (prev === "officialBusiness" ? "transaction" : "officialBusiness"));
    globalStore.setCutOffPeriod([null, null]);
  };

  const handleChange = (values: string[]) => {
    store.setFormStatus(values.map(Number));
  };

  const submitFilter = (values: typeof filterForm.values) => {
    const [DateFrom, DateTo] = store.obPeriodFilter;

    globalStore.setCurrentCutOff(DateFrom, DateTo);

    const formattedValues = {
      ...values,

      DocumentNo: values.DocumentNo?.trim() || null,
      Code: values.Code?.trim() || null,
      Name: values.Name?.trim() || null,

      DateFrom: DateFrom ? DateTimeUtils.isoToDateDefault(DateFrom) : null,
      DateTo: DateTo ? DateTimeUtils.isoToDateDefault(DateTo) : null,
      DocStatusIds: (store.formStatus ?? []).length > 0 ? store.formStatus : null,
      DateField: values.DateField ? values.DateField : (DateFrom || DateTo) && "dateFrom",
    };

    store.setStoredFilters({
      ...store.storedFilters,
      ...formattedValues,
      DateFrom,
      DateTo,
      DateField: values.DateField,
    });
    onHandleSubmitFilter(formattedValues);
    store.setOpenDrawer(false);
  };

  const clearAllFilter = () => {
    store.setFormStatus([]);
    store.setOBPeriodFilter([null, null]);
    filterForm.reset();
    filterForm.setFieldValue("BranchIds", []);
    store.setSelectedBranchCode([]);
  };

  const clearFilter = (label: string) => {
    filterForm.setFieldValue(label, null);
  };

  const clearDateRange = () => {
    store.setOBPeriodFilter([null, null]);
  };

  const onHandleSelectBranch = (values: BranchItems[]) => {
    const filtered = values.filter((v) => v.id);
    store.setSelectedBranchCode(filtered);
    store.setBranchCode(filtered);
    store.setOpenBranchCode(false);
    filterForm.setValues({
      BranchIds: filtered.map((v) => v.id),
    });
  };

  const { selectedRecords, setSelectedRecords } = useLocationListStore();

  const handleSelectLocation = (selectedLocations: LocationItems[]) => {
    if (selectedLocations.length > 0) {
      const selectedLocation = selectedLocations[0];
      filterForm.setFieldValue("LocationId", selectedLocation.id);
      filterForm.setFieldValue("Location", selectedLocation.name);
    }
  };

  return (
    <Drawer
      size="xs"
      position="right"
      title="Filter By"
      opened={store.openDrawer}
      withCloseButton={false}
      onClose={() => store.setOpenDrawer(false)}
      styles={{ body: { height: "100%" } }}
      overlayProps={{ backgroundOpacity: 0, blur: 0 }}
      formProps={{ onSubmit: filterForm.onSubmit(submitFilter) }}
      footer={<DrawerFooterButtons handleClear={clearAllFilter} />}>
      <Stack>
        {/* Document No */}

        <ClearableTextInput
          label={placeholder.documentNo.label}
          placeholder={placeholder.documentNo.placeholder}
          value={filterForm.values.DocumentNo!}
          form={filterForm}
          fieldName="DocumentNo"
          onClickRemove={() => {
            clearFilter("DocumentNo");
          }}
          onBlur={(e) => filterForm.setFieldValue("DocumentNo", e.target.value.trim() || null)}
        />

        {/* For Reviewal/Approval/Filings */}
        {isNotUser && (
          <Stack>
            <ClearableMultiSelectLookUp
              label={placeholder.branchCode.label}
              placeholder={placeholder.branchCode.placeholder}
              data={store.selectedBranchCode
                .filter((b) => b.id)
                .map((b) => ({
                  value: String(b.id),
                  label: b.code,
                }))}
              clearValue={filterForm.values.BranchIds && filterForm.values.BranchIds.length > 0 ? "filled" : undefined}
              values={store.selectedBranchCode.filter((b) => b.id).map((b) => String(b.id))}
              onClickLookUp={() => store.setOpenBranchCode(true)}
              onClickRemove={() => {
                filterForm.setFieldValue("BranchIds", []);
                store.setSelectedBranchCode([]);
              }}
            />

            <ClearableTextInput
              label={placeholder.employeeCode.label}
              placeholder={placeholder.employeeCode.placeholder}
              value={filterForm.values.Code!}
              form={filterForm}
              fieldName="Code"
              onClickRemove={() => {
                clearFilter("Code");
              }}
              onBlur={(e) => filterForm.setFieldValue("Code", e.target.value.trim() || null)}
            />

            <ClearableTextInput
              label={placeholder.employeeName.label}
              placeholder={placeholder.employeeName.placeholder}
              value={filterForm.values.Name!}
              form={filterForm}
              fieldName="Name"
              onClickRemove={() => {
                filterForm.setFieldValue("Name", null);
              }}
              onBlur={(e) => filterForm.setFieldValue("Name", e.target.value.trim() || null)}
            />
          </Stack>
        )}
        {/* Date Range */}
        <Tabs value={activeTab} onChange={(val) => setActiveTab(val as "transaction" | "officialBusiness")}>
          <Tabs.Panel value="officialBusiness">
            <Stack gap={0}>
              <Flex className="w-full flex flex-row justify-between">
                <Text className="text-[#747474] text-sm font-bold">{placeholder.obPeriod.label}</Text>
                {store.obPeriodFilter[0] === null && (
                  <IconTransfer onClick={toggleTab} className="cursor-pointer" size={20} />
                )}
                {store.obPeriodFilter[0] != null && (
                  <Text
                    className="text-[#559cda] hover:text-[#559cdaad] text-xs cursor-pointer"
                    children="Clear"
                    onClick={clearDateRange}
                  />
                )}
              </Flex>

              <DateRangePickerInput
                numberOfMonths={1}
                size="md"
                direction="column"
                dateValue={store.obPeriodFilter}
                setDateValue={(date) => {
                  store.setOBPeriodFilter(date);
                  filterForm.setValues({
                    DateField: "dateFrom",
                  });
                }}
              />
            </Stack>
          </Tabs.Panel>

          <Tabs.Panel value="transaction">
            <Stack gap={0}>
              <Flex className="w-full flex flex-row justify-between">
                <Text className="text-[#747474] text-sm font-bold" children={placeholder.transactionDate.label} />
                {store.obPeriodFilter[0] === null && (
                  <IconTransfer onClick={toggleTab} className="cursor-pointer" size={20} />
                )}
                {store.obPeriodFilter[0] != null && (
                  <Text
                    className="text-[#559cda] hover:text-[#559cdaad] text-xs cursor-pointer"
                    children="Clear"
                    onClick={clearDateRange}
                  />
                )}
              </Flex>

              <DateRangePickerInput
                numberOfMonths={1}
                size="md"
                direction="column"
                dateValue={store.obPeriodFilter}
                setDateValue={(date) => {
                  store.setOBPeriodFilter(date);
                  filterForm.setValues({
                    DateField: "dateTransaction",
                  });
                }}
              />
            </Stack>
          </Tabs.Panel>
        </Tabs>

        <ClearableTimePicker
          label={placeholder.obTimeIn.label}
          value={filterForm.values.OBTimeIn || undefined}
          onClickRemove={() => {
            clearFilter("OBTimeIn");
          }}
          form={filterForm}
          fieldName="OBTimeIn"
          setValue={(value) => {
            filterForm.setValues({ OBTimeIn: value });
          }}
        />

        <ClearableTimePicker
          label={placeholder.obTimeOut.label}
          value={filterForm.values.OBTimeOut || undefined}
          onClickRemove={() => {
            clearFilter("OBTimeOut");
          }}
          form={filterForm}
          fieldName="OBTimeOut"
          setValue={(value) => {
            filterForm.setValues({ OBTimeOut: value });
          }}
        />

        {/* Location */}

        <ClearableTextInputLookUp
          label={placeholder.location.label}
          placeholder={placeholder.location.placeholder}
          value={filterForm.values.Location!}
          onClickRemove={() => {
            clearFilter("Location");
            store.setStoredFilters({
              ...store.storedFilters,

              Location: undefined,
            });
          }}
          fieldName="Location"
          form={filterForm}
          onClickLookUp={() => setOpenLocation(true)}
        />

        {/* Status */}
        <ClearableMultiSelect
          label={placeholder.status.label}
          placeholder={placeholder.docStatus.placeholder}
          data={docStatusMultiArray}
          value={(store.formStatus ?? []).map(String)}
          onClickRemove={() => store.setFormStatus([])}
          onChange={handleChange}
        />

        <BranchListModal
          selectionMode="multiple"
          onSelect={onHandleSelectBranch}
          selectedBranches={store.selectedBranchCode}
          setSelectedBranches={store.setSelectedBranchCode!}
          opened={store.isOpenBranchCode}
          onClose={() => store.setOpenBranchCode(false)}
        />

        <LocationList
          opened={openLocation}
          onClose={() => setOpenLocation(false)}
          onSelect={handleSelectLocation}
          selectedLocations={selectedRecords}
          setSelectedLocations={setSelectedRecords}
        />
      </Stack>
    </Drawer>
  );
}
