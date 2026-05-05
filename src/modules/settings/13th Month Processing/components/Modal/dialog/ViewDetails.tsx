import { Checkbox, Flex, rem, Stack, Table, Tabs, Text } from "@mantine/core";
import { ModalProps } from "@shared/assets/types/Modal";
import { ModalNames } from "@shared/assets/enums/Modal";
// import { useLVViewDetailsById } from "../../../hooks/useFilings";
import { DatePickerInput, DateRangePickerInput, Modal, Select, TextArea, TextInput } from "@shared/components";
import { DateTimeUtils } from "@shared/utils/DateTimeUtils";
import { useThirteenMonthStore } from "../../../store/store";
import { IconCalendar, IconDownload, IconEye, IconSquarePlus, IconTrash } from "@tabler/icons-react";
import { Button } from "@shared/components";
import { FILTER_OPTIONS, LookUpItems, payrollGroupData, reportOptions } from "../../../assets/Values";
import { useMediaQuery } from "@mantine/hooks";
import { useEffect, useState } from "react";
import { appendFormData } from "@shared/hooks/useAppendForm";
import { dataTableStatuscolor } from "../../../assets/Values";
import PolicyCard from "./PolicyCard";
import { ChevronDown, CircleCheck, CircleX } from "lucide-react";
import { useEditThirteenthMonthForm } from "@shared/hooks/useForm/13thMonth";
import { useGlobalStore } from "@shared/store";
import LookUpModal from "./Lookup";
import { FilterKey, FilterRow } from "../../../assets/Values";
import { FieldType } from "@shared/components/input-fields/text-input";

type EditCutThirteenMonthFormValues = ReturnType<typeof useEditThirteenthMonthForm>;

interface EditThirteenMonthProps extends ModalProps {
  editForm: EditCutThirteenMonthFormValues;
}

export default function ViewDetails({ opened, onClose, editForm }: EditThirteenMonthProps) {
  const small = useMediaQuery("(max-width: 40em)");
  const { twoDate, setTwoDate } = useGlobalStore();
  const {
    setOpenDialog,
    viewItems,
    setOpenConfirmation,
    setThirteenMonthData,
    triggerView,
    setTriggerView,
    setOpenLookUp,
    setSelectedLookUp,
    setDivisionID,
    setBranchID,
    selectedLookUp,
  } = useThirteenMonthStore();

  const [open, setOpen] = useState(false);
  const [filters, setFilters] = useState<FilterRow[]>([]);
  const [viewItemsPolicy, setViewItemPolicy] = useState(viewItems.policy === "Follow");
  const [reportFilterValues, setReportFilterValues] = useState<Record<FilterKey, LookUpItems>>({
    branch: { id: 0, name: "" },
    division: { id: 0, name: "" },
    department: { id: 0, name: "" },
  });

  const isPostedOrCancelled = viewItems.status == "Posted" || viewItems.status == "Cancelled"; // to disable fields in view modal
  const isCompletedOrPosted = viewItems.status == "Completed" || viewItems.status == "Posted"; // to render the tab list
  //   const { data: viewDetailsItem, isFetching, refetch } = useLVViewDetailsById(viewItems.filing.id, panel!);

  const confirmModal: Record<string, string> = {
    Post: ModalNames.PostConfirmation,
    Generate: ModalNames.DetailsConfirmation,
    Cancel: ModalNames.CancelConfirmation,
  };

  const onHandleAction = (values: typeof editForm.values, type: string) => {
    let formData = new FormData();
    setThirteenMonthData({
      ...values,
    });

    if (type !== "Cancel") {
      appendFormData(formData, {
        ...values,
      });
    }

    setOpenDialog(ModalNames.Empty);
    setOpenConfirmation(confirmModal[type]);
    setOpen(false);
  };

  const onHandleClose = () => {
    // queryClient.invalidateQueries({ queryKey: ["leave", "details"] });
    onClose();
    setOpen(false);
    setFilters([]);
    setTriggerView(false);
    setReportFilterValues({
      branch: { id: 0, name: "" },
      division: { id: 0, name: "" },
      department: { id: 0, name: "" },
    });
  };

  useEffect(() => {
    setTwoDate([viewItems.coverageDate.DateFrom, viewItems.coverageDate.DateTo]);
    setViewItemPolicy(viewItems.policy == "Follow");
    editForm.setValues({
      group: viewItems.group,
      releaseDate: viewItems.releaseDate,
      policy: viewItems.policy,
      absences: viewItems.absences,
      undertime: viewItems.undertime,
      tardiness: viewItems.tardiness,
      remarks: viewItems.remarks,
      coverageDate: { DateFrom: viewItems.coverageDate.DateFrom, DateTo: viewItems.coverageDate.DateTo },
    });
  }, [viewItems, triggerView]);

  const handleViewFollowPolicy = () => {
    setViewItemPolicy(true);
    editForm.setValues({
      undertime: false,
      tardiness: false,
      absences: false,
    });
  };

  const handleChange = (id: number, key: keyof FilterRow, value: string | string[]) => {
    setFilters((prev) => prev.map((f) => (f.id === id ? { ...f, [key]: value } : f)));
  };
  const handleRemoveFilter = (id: string | number, key: FilterKey) => {
    setFilters((prev) => prev.filter((row) => row.id !== id));
    setReportFilterValues((prev) => ({ ...prev, [key]: "" }));
  };

  const handleAddFilter = () => {
    setFilters([...filters, { id: Date.now(), filterBy: "", filterValue: [] }]);
  };

  const selectedValues = filters.map((f) => f.filterBy).filter(Boolean);
  const hasDivision = selectedValues.includes("Division");
  const hasDepartment = selectedValues.includes("Department");

  const availableOptions = FILTER_OPTIONS.filter((option) => {
    if (selectedValues.includes(option.value)) return false;
    if (hasDivision && option.value === "Branch") return false; // Hide Branch if Division selected
    if (hasDepartment && (option.value === "Division" || option.value === "Branch")) return false; // Hide Division & Branch if Department selected
    return true;
  });

  const hasAvailable = availableOptions.length > 0;

  const handleOpenLookUp = (value: string) => {
    setOpenLookUp(true);
    setSelectedLookUp(value);
  };

  const handleUpdateReportFilter = (value: LookUpItems) => {
    setReportFilterValues((prev) => ({ ...prev, [selectedLookUp.toLowerCase()]: value }));
  };

  const getAvailableOptions = (rowId: number) => {
    return FILTER_OPTIONS.filter((option) => {
      const selectedByOthers = filters.some((f) => f.id !== rowId && f.filterBy === option.value);
      if (selectedByOthers) return false;
      if (hasDivision && option.value === "Branch") return false;
      if (hasDepartment && (option.value === "Division" || option.value === "Branch")) return false;

      return true;
    });
  };

  const renderFooter = () => {
    if (viewItems.status === "Failed") {
      return (
        <>
          <Flex gap={16}>
            <Button onClick={() => onHandleAction(editForm.values, "Cancel")} variant="outlineBlue">
              Cancel Record
            </Button>

            <Button onClick={() => onHandleAction(editForm.values, "Generate")} variant="gradient">
              Generate Record
            </Button>
          </Flex>
        </>
      );
    } else if (viewItems.status === "Completed") {
      return (
        <>
          <div className="relative inline-block text-left ">
            {/* Dropdown Menu */}
            {open && (
              <div className="absolute right-0 top-[-6rem] mt-3 w-48 bg-white border border-gray-200 rounded-md shadow-md z-10">
                <button
                  onClick={() => onHandleAction(editForm.values, "Post")}
                  className="flex items-center gap-2 px-4 py-2 w-full text-sm text-gray-700 hover:bg-gray-100 rounded-t-xl">
                  <CircleCheck className="w-4 h-4 text-green-500" />
                  Post 13th Month
                </button>
                <button
                  onClick={() => onHandleAction(editForm.values, "Cancel")}
                  className="flex items-center gap-2 px-4 py-2 w-full text-sm text-gray-700 hover:bg-gray-100 rounded-b-xl">
                  <CircleX className="w-4 h-4 text-red-500" />
                  Cancel 13th Month
                </button>
              </div>
            )}

            <Flex className="flex">
              <button
                className="bg-[linear-gradient(to_right,#559cda,#7badff,#ffb58d)] text-white h-[48px] text-[14px] font-extrabold py-[14px] font-medium px-4  rounded-l-md me-[1px] hover:opacity-90 transition"
                onClick={() => onHandleAction(editForm.values, "Generate")}>
                Generate Record
              </button>
              <button
                onClick={() => setOpen(!open)}
                className="bg-gradient-to-r from-[#FFB58D] via-[#ED8028] to-[#ED8028] text-white px-3 rounded-r-md hover:opacity-90 transition">
                <ChevronDown className="w-4 h-4" />
              </button>
            </Flex>
          </div>
        </>
      );
    } else {
      return null;
    }
  };

  return (
    <Modal
      header={`13th Month Processing : ${DateTimeUtils.getMonthYear(
        viewItems.coverageDate.DateFrom
      )} - ${DateTimeUtils.getMonthYear(viewItems.coverageDate.DateTo)} `}
      opened={opened}
      onClose={onHandleClose}
      onLoading={() => {}}
      //   isLoading={isFetching}
      //   onLoading={refetch}
      footer={renderFooter()}>
      <Tabs variant="pills" defaultValue="overview" className="h-full">
        <Tabs.List className={isCompletedOrPosted ? "items-center h-[5%] sticky top-0 z-10 bg-white pb-8" : "h-[0%] "}>
          {isCompletedOrPosted && (
            <>
              <Tabs.List className="h-[5%]">
                <Tabs.Tab value="overview" className="btn-view" children="Overview" />
                <Tabs.Tab value="report" className="btn-view" children="Report" />
              </Tabs.List>
            </>
          )}
        </Tabs.List>

        <Tabs.Panel value="overview" className={`h-auto py-4 md:h-full`}>
          <div className="flex flex-col md:flex-row gap-6 h-auto ">
            <div
              className={
                " w-full md:w-1/2 flex flex-col gap-2 items-start justify-between border-solid border-0.5 border-[#6d6d6d] p-6 mb-3 rounded-lg h-auto md:h-fit"
              }>
              <Text
                style={{ color: "#6d6d6d" }}
                fz={{ base: 15, sm: 16, md: 17 }}
                className="font-bold text-center md:text-start">
                General Information
              </Text>

              <Stack className="flex flex-col gap-2 w-full h-full">
                <div>
                  <Select
                    classNames={{ input: "poppins" }}
                    size={small ? "xs" : "lg"}
                    className="w-full"
                    styles={{ label: { color: "#6d6d6d", fontSize: "16px", paddingBottom: "8px" } }}
                    code="group"
                    label="Payroll Group"
                    placeholder="Select payroll group"
                    {...editForm.getInputProps("group")}
                    data={payrollGroupData}
                    disabled={isPostedOrCancelled}
                    withAsterisk
                  />
                </div>

                <div>
                  <DateRangePickerInput
                    fl="From"
                    sl="To"
                    fp="Select  date"
                    sp="Select  date"
                    direction="row"
                    dateValue={twoDate}
                    addAsterisk
                    setDateValue={(date) => {
                      setTwoDate(date);
                      editForm.setFieldValue("coverageDate.DateFrom", date[0]!);
                      editForm.setFieldValue("coverageDate.DateTo", date[1]!);
                      editForm.clearFieldError(["coverageDate.DateFrom"]);
                      editForm.clearFieldError(["coverageDate.DateTo"]);
                    }}
                    classNames={{ input: "poppins" }}
                    size={"md"}
                    className="w-full"
                    styles={{ label: { color: "#6d6d6d", fontSize: "16px" } }}
                    disabled={isPostedOrCancelled}
                  />
                </div>

                <div>
                  <DatePickerInput
                    size="lg"
                    label="Release Date"
                    placeholder="Select date"
                    className="w-full"
                    styles={{ label: { color: "#6d6d6d", fontSize: "15px" } }}
                    rightSection={<IconCalendar style={{ width: rem(18), height: rem(18) }} stroke={1.5} />}
                    value={editForm.getValues().releaseDate}
                    setValue={(value) => editForm.setFieldValue("releaseDate", value || "")}
                    disabled={isPostedOrCancelled}
                  />
                </div>

                <div>
                  <Text className="pb-2">Deductions</Text>
                  <PolicyCard
                    title="Follow System Policy"
                    active={viewItemsPolicy}
                    isDisabled={isPostedOrCancelled}
                    onClick={handleViewFollowPolicy}>
                    <Checkbox label="Absences" checked disabled className="mb-2 mt-3" />
                    <Checkbox label="Undertime" checked disabled className="mb-2 mt-3" />
                    <Checkbox label="Tardiness" checked disabled className="mb-2 mt-3" />
                  </PolicyCard>

                  <PolicyCard
                    title="Override System Policy"
                    active={!viewItemsPolicy}
                    isDisabled={isPostedOrCancelled}
                    onClick={() => setViewItemPolicy(false)}
                    className="mt-3">
                    <Checkbox
                      label="Absences"
                      className="mb-2 mt-3"
                      disabled={isPostedOrCancelled}
                      checked={!viewItemsPolicy && editForm.getValues().absences}
                      onChange={(event) => editForm.setFieldValue("absences", event.currentTarget.checked)}
                    />
                    <Checkbox
                      label="Undertime"
                      className="mb-2 mt-3"
                      disabled={isPostedOrCancelled}
                      checked={!viewItemsPolicy && editForm.getValues().undertime}
                      onChange={(event) => editForm.setFieldValue("undertime", event.currentTarget.checked)}
                    />
                    <Checkbox
                      label="Tardiness"
                      className="mb-2 mt-3"
                      disabled={isPostedOrCancelled}
                      checked={!viewItemsPolicy && editForm.getValues().tardiness}
                      onChange={(event) => editForm.setFieldValue("tardiness", event.currentTarget.checked)}
                    />
                  </PolicyCard>

                  <TextArea
                    label="Remarks"
                    rows={3}
                    value={editForm.getValues().remarks || ""}
                    className="w-full mt-3"
                    name="Remarks"
                    disabled={isPostedOrCancelled}
                    onChange={(event) => {
                      editForm.setFieldValue("remarks", event.target.value);
                      editForm.clearFieldError("remarks");
                    }}
                    classNames={{ input: "poppins" }}
                    // error={newForm.errors.remarks}
                    size={"md"}
                    styles={{ label: { color: "#6d6d6d", fontSize: "16px" } }}
                  />
                </div>
              </Stack>
            </div>

            <div
              className={
                " w-full md:w-1/2 flex flex-col gap-2 items-start justify-between border-solid border-0.5 border-[#6d6d6d] p-6  mb-3 rounded-lg h-full md:h-auto"
              }>
              <Text
                style={{ color: "#6d6d6d" }}
                fz={{ base: 15, sm: 16, md: 17 }}
                className="font-bold text-center md:text-start">
                Detailed Information
              </Text>

              <Stack className="flex flex-col gap-4 w-full h-full pt-3">
                <div>
                  <TextInput
                    size="lg"
                    label="Status"
                    styles={{
                      input: {
                        backgroundColor: dataTableStatuscolor[viewItems.status],
                        color: "white",
                      },
                    }}
                    value={viewItems.status}
                    readOnly
                  />
                </div>
                <Flex direction={{ base: "column", sm: "row" }} className="w-full" gap={20}>
                  <TextInput
                    size="md"
                    radius={8}
                    withAsterisk
                    label="Document No."
                    placeholder="Enter document no"
                    className="w-full"
                    value={viewItems.documentNo}
                    max={14}
                    classNames={{ input: "poppins" }}
                    disabled
                    styles={{ label: { color: "#6d6d6d", fontSize: "15px" } }}
                  />

                  <TextInput
                    size="md"
                    withAsterisk
                    radius={8}
                    label="Transaction Date"
                    placeholder="Transaction Date"
                    value={DateTimeUtils.getIsoDateWord(viewItems.transactionDate)}
                    className="w-full"
                    disabled
                    max={14}
                    classNames={{ input: "poppins" }}
                    styles={{ label: { color: "#6d6d6d", fontSize: "15px" } }}
                  />
                </Flex>
                <div>
                  <TextInput
                    label="Date Posted"
                    size="lg"
                    radius="md"
                    placeholder="Date Posted"
                    className="w-full"
                    value={DateTimeUtils.getIsoDateWord(viewItems.datePosted)}
                    disabled
                  />
                </div>
              </Stack>
            </div>
          </div>
        </Tabs.Panel>
        <Tabs.Panel value="report" className="h-auto md:h-[95%] py-4">
          <Stack className="w-full border-solid border-0.5 border-[#6d6d6d] p-4 rounded-lg h-full gap-3">
            <Text
              style={{ color: "#6d6d6d" }}
              fz={{ base: 15, sm: 16, md: 17 }}
              className="font-bold text-center md:text-start"
              children="Report"
            />

            <Stack className="flex flex-col gap-2 w-full h-full">
              <div>
                <Select
                  classNames={{ input: "poppins" }}
                  size={small ? "xs" : "lg"}
                  className="w-full"
                  styles={{ label: { color: "#6d6d6d", fontSize: "16px", paddingBottom: "8px" } }}
                  code="group"
                  label="Options"
                  placeholder="Select an option"
                  data={reportOptions}
                />
              </div>

              <Stack gap="sm" className="">
                <Text fw={500} size="lg">
                  Filters
                </Text>

                <Table withTableBorder>
                  <Table.Tbody>
                    <Table.Tr>
                      <Table.Td className="font-semibold">Filter By</Table.Td>
                      <Table.Td className="font-semibold">Filter Value</Table.Td>
                      <Table.Td className="font-semibold w-[10%] text-center">Action</Table.Td>
                    </Table.Tr>

                    {filters.map((row) => {
                      const availableOptions = getAvailableOptions(row.id);
                      return (
                        <Table.Tr key={row.id}>
                          <Table.Td className="py-1 w-[45%]">
                            <Select
                              placeholder="Select filter by"
                              data={availableOptions}
                              value={row.filterBy}
                              onChange={(val) => handleChange(row.id, "filterBy", val || "")}
                            />
                          </Table.Td>

                          <Table.Td className="w-[45%]">
                            {row.filterBy !== "" && (
                              <TextInput
                                size="md"
                                type={FieldType.LookUp}
                                placeholder={`Select ${row.filterBy.toLowerCase()} value`}
                                value={reportFilterValues[row.filterBy?.toLowerCase() as FilterKey]?.name || ""}
                                onClickLookUp={() => handleOpenLookUp(row.filterBy)}
                                readOnly
                              />
                            )}
                          </Table.Td>
                          <LookUpModal
                            selectedData={reportFilterValues[selectedLookUp.toLowerCase() as FilterKey]}
                            setSelectedData={(value) => {
                              handleUpdateReportFilter(value);
                              if (selectedLookUp === "Division") {
                                if (reportFilterValues["department"].id !== 0) {
                                  setReportFilterValues((prev) => ({ ...prev, department: { id: 0, name: "" } }));
                                }
                                setDivisionID(value.id);
                              } else if (selectedLookUp === "Branch") {
                                if (reportFilterValues["division"].id !== 0) {
                                  setReportFilterValues((prev) => ({ ...prev, division: { id: 0, name: "" } }));
                                }
                                setBranchID(value.id);
                              }
                            }}
                          />

                          <Table.Td className="w-[10%]">
                            <div className="flex justify-center items-center">
                              <IconTrash
                                color="#6d6d6d"
                                size={18}
                                onClick={() => {
                                  handleRemoveFilter(row.id, selectedLookUp.toLowerCase() as FilterKey);
                                  if (selectedLookUp === "Division") {
                                    setDivisionID(0);
                                  } else if (selectedLookUp === "Branch") {
                                    setBranchID(0);
                                  }
                                }}
                                className="cursor-pointer hover:text-red-500"
                              />
                            </div>
                          </Table.Td>
                        </Table.Tr>
                      );
                    })}
                    <Table.Tr>
                      {filters.length < FILTER_OPTIONS.length && hasAvailable && (
                        <Button
                          size="xs"
                          variant="outline"
                          leftSection={<IconSquarePlus size={16} />}
                          onClick={handleAddFilter}
                          className="w-fit text-[#559cda]">
                          <Text fz={14} fw={500}>
                            Add Filter
                          </Text>
                        </Button>
                      )}
                    </Table.Tr>
                  </Table.Tbody>
                </Table>
              </Stack>
              <Flex justify="end" gap={10}>
                <Button
                  leftSection={<IconDownload size={20} />}
                  size="sm"
                  variant="outlineBlue"
                  children="Download Excel"
                />
                <Button leftSection={<IconEye size={20} />} size="sm" variant="outlineBlue" children="View PDF" />
              </Flex>
            </Stack>
          </Stack>
        </Tabs.Panel>
      </Tabs>
    </Modal>
  );
}
