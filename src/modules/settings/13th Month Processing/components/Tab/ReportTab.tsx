import { Flex, Stack, Table, Text } from "@mantine/core";
import { Button, Select, TextInput } from "@shared/components";
import { useMediaQuery } from "@mantine/hooks";
import { FILTER_OPTIONS, FilterKey, FilterRow, LookUpItems, reportOptions } from "../../assets/Values";
import { useState } from "react";
import { useThirteenMonthStore } from "../../store/store";
import { IconDots, IconDownload, IconEye, IconSquarePlus, IconTrash } from "@tabler/icons-react";
import LookUpModal from "../Modal/dialog/Lookup";

export function ReportTab() {
  const { setOpenLookUp, setSelectedLookUp } = useThirteenMonthStore();
  const small = useMediaQuery("(max-width: 40em)");
  const [filters, setFilters] = useState<FilterRow[]>([]);
  const selectedValues = filters.map((f) => f.filterBy).filter(Boolean);
  const hasDivision = selectedValues.includes("Division");
  const hasDepartment = selectedValues.includes("Department");
  const [reportFilterValues, setReportFilterValues] = useState<Record<FilterKey, LookUpItems>>({
    branch: { id: 0, name: "" },
    division: { id: 0, name: "" },
    department: { id: 0, name: "" },
  });

  const availableOptions = FILTER_OPTIONS.filter((option) => {
    if (selectedValues.includes(option.value)) return false;
    if (hasDivision && option.value === "Branch") return false;
    if (hasDepartment && (option.value === "Division" || option.value === "Branch")) return false;
    return true;
  });

  const hasAvailable = availableOptions.length > 0;
  const getAvailableOptions = (rowId: number) => {
    return FILTER_OPTIONS.filter((option) => {
      const selectedByOthers = filters.some((f) => f.id !== rowId && f.filterBy === option.value);
      if (selectedByOthers) return false;
      if (hasDivision && option.value === "Branch") return false;
      if (hasDepartment && (option.value === "Division" || option.value === "Branch")) return false;

      return true;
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

  const handleOpenLookUp = (value: string) => {
    setOpenLookUp(true);
    setSelectedLookUp(value);
  };

  const handleUpdateReportFilter = (key: FilterKey, value: LookUpItems) => {
    setReportFilterValues((prev) => ({ ...prev, [key]: value }));
  };

  return (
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
                          placeholder={`Select ${row.filterBy.toLowerCase()} value`}
                          value={reportFilterValues[row.filterBy?.toLowerCase() as FilterKey]?.name || ""}
                          rightSection={
                            <IconDots
                              onClick={() => {
                                handleOpenLookUp(row.filterBy);
                              }}
                            />
                          }
                          onClick={() => handleOpenLookUp(row.filterBy)}
                          readOnly
                        />
                      )}
                    </Table.Td>

                    <LookUpModal
                      selectedData={reportFilterValues[row.filterBy.toLowerCase() as FilterKey]}
                      setSelectedData={(value) =>
                        handleUpdateReportFilter(row.filterBy.toLowerCase() as FilterKey, value)
                      }
                    />

                    <Table.Td className="w-[10%]">
                      <div className="flex justify-center items-center">
                        <IconTrash
                          color="#6d6d6d"
                          size={18}
                          onClick={() => handleRemoveFilter(row.id, row.filterBy.toLowerCase() as FilterKey)}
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
          <Button leftSection={<IconDownload size={20} />} size="sm" variant="outlineBlue" children="Download Excel" />
          <Button leftSection={<IconEye size={20} />} size="sm" variant="outlineBlue" children="View PDF" />
        </Flex>
      </Stack>
    </Stack>
  );
}
