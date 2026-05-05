import { ActionIcon, Box, Flex, Group, Text } from "@mantine/core";
import { ListFilter } from "lucide-react";
import { IconCirclePlus, IconRefresh, IconTrash } from "@tabler/icons-react";
import DrawerFilter from "./FilterDrawer";
import { useLoanLedgerStore } from "../../store";
import FilterPill from "@shared/components/pill/FilterPill";
import styles from "@shared/components/pill/filter.module.css";
import { loanLedgerFilters } from "../../constant/data/filterConfig";
import { useLoanFiling, useLoanLedgerOptions } from "../../hooks/useLoanLedgerQueries";
import { Button } from "@shared/components";
import { ICutOffResponse } from "../../service/api";

interface IFilterProps {
  initialFilters: any;
  refetchFn: () => Promise<any>;
  cutoffData?: ICutOffResponse;
}

export default function Filter({ refetchFn, cutoffData }: IFilterProps) {
  const { setOpenDrawer, storedFilters, setDataFilter, setStoredFilters, removeStoredIds, removeStoredFilter, setRefresh, refresh } = useLoanLedgerStore();

  const { data: optionsData } = useLoanLedgerOptions();
  const { refetch } = useLoanFiling(storedFilters?.apiFilters);

  const handleRefresh = async () => {
    setRefresh(true);
    try {
      const refreshFilters = {
        DocumentNo: "",
        DateFrom: cutoffData?.dateRange.dateFrom || null,
        DateTo: cutoffData?.dateRange.dateTo || null,
        dateTransaction: null,
        filingStatus: [],
        apiFilters: cutoffData
          ? {
              DateFrom: cutoffData.dateRange.dateFrom,
              DateTo: cutoffData.dateRange.dateTo,
              DateField: "dateTransaction",
            }
          : {},
      };

      setStoredFilters(refreshFilters);
      setDataFilter({
        documentNo: "",
        dateTransaction: "",
        filingStatus: [],
      });

      await Promise.all([refetchFn(), new Promise((resolve) => setTimeout(resolve, 500))]);
    } finally {
      setRefresh(false);
    }
  };

  const handleClearAllFilters = () => {
    setDataFilter({ documentNo: "", dateTransaction: "", filingStatus: [] });
    setStoredFilters({
      DocumentNo: "",
      DateFrom: null,
      DateTo: null,
      dateTransaction: null,
      filingStatus: [],
      apiFilters: {},
    });
    refetch();
  };

  const handleRemoveDateRange = () => {
    const updatedFilters = { ...storedFilters };
    delete updatedFilters.DateFrom;
    delete updatedFilters.DateTo;
    if (updatedFilters.apiFilters) {
      const updatedApiFilters = { ...updatedFilters.apiFilters };
      delete updatedApiFilters.DateFrom;
      delete updatedApiFilters.DateTo;
      delete updatedApiFilters.DateField;
      updatedFilters.apiFilters = updatedApiFilters;
    }
    setStoredFilters(updatedFilters);
    refetch();
  };

  return (
    <>
      <Flex gap={8}>
        <Flex className="filter-container">
          <Flex className="h-full flex flex-row items-center justify-center">
            <Flex bg="#eeeeee" className="w-auto h-full items-center px-2 gap-4 rounded-l-md">
              <ListFilter size={20} color="#6d6d6d" />
              <Text fw={500} c="#6d6d6d" visibleFrom="md">
                FILTERS APPLIED
              </Text>
            </Flex>

            <Group gap={0} align="center">
              {loanLedgerFilters(storedFilters, optionsData, removeStoredFilter, handleRemoveDateRange).map((filterItem) => {
                if (!filterItem.value || (filterItem.isArray && filterItem.value.length === 0)) return null;

                if (filterItem.isArray) {
                  return (
                    <Box key={filterItem.key} className={styles.boxDivider}>
                      <Flex gap={4} align="center">
                        {filterItem.value.map((filterOption: any, index: number) => (
                          <FilterPill key={filterOption.id} title={index === 0 ? filterItem.title : undefined} onRemove={() => removeStoredIds("filingStatus", filterOption.id)}>
                            {filterOption.name}
                          </FilterPill>
                        ))}
                      </Flex>
                    </Box>
                  );
                }

                return (
                  <Box key={filterItem.key} className={styles.boxDivider}>
                    <FilterPill title={filterItem.title} onRemove={filterItem.onRemove ?? (() => {})}>
                      {filterItem.value instanceof Date ? filterItem.value.toLocaleDateString() : filterItem.value}
                    </FilterPill>
                  </Box>
                );
              })}
            </Group>
          </Flex>

          <Flex pr={10} py={8} gap={5}>
            <ActionIcon variant="transparent" color="gray" size="md" aria-label="Add Filter" onClick={() => setOpenDrawer(true)}>
              <IconCirclePlus style={{ width: "100%", height: "100%" }} stroke={1.5} color="#6d6d6d" />
            </ActionIcon>

            <ActionIcon variant="transparent" color="gray" size="md" aria-label="Clear All Filters" onClick={handleClearAllFilters}>
              <IconTrash style={{ width: "100%", height: "100%" }} stroke={1.5} color="#6d6d6d" />
            </ActionIcon>
          </Flex>
        </Flex>

        <Button variant="outlineGray" onClick={handleRefresh} leftSection={<IconRefresh className={refresh ? "animate-spin" : ""} />}>
          Refresh
        </Button>
      </Flex>
      <DrawerFilter />
    </>
  );
}
