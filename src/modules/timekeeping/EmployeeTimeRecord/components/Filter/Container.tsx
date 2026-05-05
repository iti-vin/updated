/**
 * @version    HRDotNet(v.2.0.0)
 * @author     Hersvin Fred De La Cruz Labastida
 */

import { ActionIcon, Flex, Group, Pill, Text } from "@mantine/core";
import { ListFilter } from "lucide-react";
import { IconCirclePlus, IconRefresh, IconTrash } from "@tabler/icons-react";
import { Fragment } from "react";
import DrawerFilter from "./Drawer";
import { camelCaseToTwoWordPascalCase } from "@shared/hooks/useFormatText";
import { DateTimeUtils } from "@shared/utils/DateTimeUtils";
import { useEmployeeTimeRecordForm } from "./Form";
import { useGlobalStore } from "@shared/store";
import { useEmployeeTimeRecordStore } from "../../store";
import { MultiStepProvider } from "../../context/MultiStepContext";
import { steps } from "../../constant";

interface ContainerProps {
  refreshClick?: () => void;
}

export default function ContainerFilter({ refreshClick }: ContainerProps) {
  const { setOpenDrawer, storedFilters, setStoredFilters } = useEmployeeTimeRecordStore();
  const { setTwoDate } = useGlobalStore();

  const filterForm = useEmployeeTimeRecordForm();

  const selectedStatus = () => {
    const statusPill = [
      { value: 1, label: "Filed" },
      { value: 2, label: "Approve" },
      { value: 3, label: "Cancelled" },
      { value: 4, label: "Reviewed" },
    ];

    if (!storedFilters || !storedFilters.DocStatusIds || storedFilters.DocStatusIds.length === 0) {
      return null;
    }

    const selected = statusPill.filter(
      (pill) => Array.isArray(storedFilters.DocStatusIds) && storedFilters.DocStatusIds.includes(pill.value)
    );
    const handleRemove = (valueToRemove: number) => {
      const filtered = storedFilters.DocStatusIds.filter((id: number) => id !== valueToRemove);

      setStoredFilters({
        ...storedFilters,
        DocStatusIds: filtered.length > 0 ? filtered : undefined,
      });
    };
    return (
      <Pill.Group>
        {selected.map((item) => (
          <Pill key={item.value} onRemove={() => handleRemove(item.value)} withRemoveButton>
            {item.label}
          </Pill>
        ))}
      </Pill.Group>
    );
  };

  const clearFilter = (label: string) => {
    setStoredFilters({ ...storedFilters, [label]: undefined });
    filterForm.setFieldValue(label, null);
  };

  const clearDateRange = () => {
    setStoredFilters({ ...storedFilters, DateField: undefined, DateFrom: undefined, DateTo: undefined });
    setTwoDate([null, null]);
  };

  const clearAllFilters = () => {
    setStoredFilters({});
    filterForm.reset();
    setTwoDate([null, null]);
  };

  return (
    <Fragment>
      <Flex gap={8}>
        <Flex className="filter-container">
          <Flex className="h-full flex flex-row items-center justify-center">
            <Flex bg="#eeeeee" className="w-auto h-full items-center px-2 gap-4 rounded-l-md">
              <ListFilter size={20} color="#6d6d6d" />
              <Text fw={500} c="#6d6d6d" visibleFrom="md">
                FILTERS APPLIED
              </Text>
            </Flex>
            <Group>
              {storedFilters.DocumentNo && (
                <Flex direction="row" align="center" gap={7} mx={8} visibleFrom="md">
                  <Text>Doc No:</Text>

                  <Pill
                    classNames={{ root: "bg-[#d9d9d9]", label: "text-[#6D6D6D] font-semibold" }}
                    withRemoveButton
                    onRemove={() => clearFilter("DocumentNo")}>
                    {storedFilters.DocumentNo}
                  </Pill>
                  <Text size="xl" c="#eeeeee">
                    |
                  </Text>
                </Flex>
              )}

              {storedFilters.DateField && storedFilters.DateFrom && storedFilters.DateTo && (
                <Flex direction="row" align="center" gap={7} mx={8} visibleFrom="md">
                  <Text>{camelCaseToTwoWordPascalCase(storedFilters.DateField ?? "")}:</Text>

                  <Pill
                    classNames={{ root: "bg-[#d9d9d9]", label: "text-[#6D6D6D] font-semibold" }}
                    withRemoveButton
                    onRemove={() => {
                      clearDateRange();
                    }}>
                    {DateTimeUtils.getIsoDateWord(storedFilters.DateFrom)}-{" "}
                    {DateTimeUtils.getIsoDateWord(storedFilters.DateTo)}
                  </Pill>
                  <Text size="xl" c="#eeeeee">
                    |
                  </Text>
                </Flex>
              )}

              {storedFilters.LogTypeId && (
                <Flex direction="row" align="center" gap={7} mx={8} visibleFrom="md">
                  <Text>Log Type:</Text>

                  <Pill
                    classNames={{ root: "bg-[#d9d9d9]", label: "text-[#6D6D6D] font-semibold" }}
                    withRemoveButton
                    onRemove={() => clearFilter("LogTypeId")}>
                    {storedFilters.LogTypeId === "1" ? "Time In" : "Time Out"}
                  </Pill>
                  <Text size="xl" c="#eeeeee">
                    |
                  </Text>
                </Flex>
              )}

              {storedFilters.TimeInOut && (
                <Flex direction="row" align="center" gap={7} mx={8} visibleFrom="md">
                  <Text>Log Type:</Text>

                  <Pill
                    classNames={{ root: "bg-[#d9d9d9]", label: "text-[#6D6D6D] font-semibold" }}
                    withRemoveButton
                    onRemove={() => clearFilter("TimeInOut")}>
                    {DateTimeUtils.timeSecondsToUnits(storedFilters.TimeInOut)}
                  </Pill>
                  <Text size="xl" c="#eeeeee">
                    |
                  </Text>
                </Flex>
              )}
              {storedFilters.DocStatusIds! && (
                <Flex direction="row" align="center" gap={7} mx={8} visibleFrom="md">
                  <Text>Status:</Text>
                  {selectedStatus()}
                </Flex>
              )}
            </Group>
          </Flex>

          <Flex pr={10} py={8} gap={5}>
            <ActionIcon
              variant="transparent"
              color="gray"
              size="md"
              aria-label="Settings"
              onClick={() => setOpenDrawer(true)}>
              <IconCirclePlus style={{ width: "100%", height: "100%" }} stroke={1.5} color="#6d6d6d" />
            </ActionIcon>
            <ActionIcon variant="transparent" color="gray" size="md" aria-label="Settings">
              <IconTrash
                style={{ width: "100%", height: "100%" }}
                stroke={1.5}
                color="#6d6d6d"
                onClick={clearAllFilters}
              />
            </ActionIcon>
          </Flex>
        </Flex>
        <div
          className="flex flex-row gap-2 justify-center items-center py-[3px] px-4 border border-[#A8A8A8] hover:border-[#a8a8a8c3] rounded-lg text-[#6D6D6D] hover:text-[#6d6d6dc8] hover:scale-95"
          onClick={refreshClick}>
          <IconRefresh />
          <Text>Refresh</Text>
        </div>
      </Flex>
      <MultiStepProvider totalSteps={steps.length}>
        <DrawerFilter filterForm={filterForm} />
      </MultiStepProvider>
    </Fragment>
  );
}
