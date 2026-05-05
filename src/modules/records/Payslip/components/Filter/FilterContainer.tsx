/**
 * @version    HRDotNet(v.2.0.0)
 * @author     Hersvin Fred De La Cruz Labastida
 */

import { ActionIcon, Box, Flex, Group, Text } from "@mantine/core";
import { ListFilter } from "lucide-react";
import { IconCirclePlus, IconRefresh, IconTrash } from "@tabler/icons-react";
import { Fragment, useEffect, useRef } from "react";
import DrawerFilter from "./FilterDrawer";
import { usePayslipStore } from "../../store";
import { Button } from "@shared/components";
import { usePayslipRefresh } from "../../hooks/usePayslipRefresh";
import { PayrollServices } from "../../servicess/api";
import FilterPill from "@shared/components/pill/FilterPill";
import { useQuery } from "@tanstack/react-query";
import { DateTimeUtils } from "@shared/utils/DateTimeUtils";

export default function FilterContainer() {
  const { refreshCurrentPage } = usePayslipRefresh();
  const { setOpenDrawer, refresh, setStoredFilters, setCutoffRange, resetCutoffRange, storedFilters } = usePayslipStore();

  const { data: cutOffData, isSuccess: isCutOffSuccess } = useQuery({
    queryKey: ["payroll-cutOff"],
    queryFn: () => PayrollServices.getCutOff(),
  });

  const initialized = useRef(false);

  const applyCutoffAsFilter = () => {
    if (!cutOffData?.dateRange) return;

    const cutoffRange: [string, string] = [cutOffData.dateRange.dateFrom, cutOffData.dateRange.dateTo];

    setCutoffRange(cutoffRange);
    usePayslipStore.setState({ initialCutoffRange: cutoffRange });

    setStoredFilters({ PayrollPeriod: cutoffRange });
  };

  useEffect(() => {
    if (!initialized.current && isCutOffSuccess && cutOffData?.dateRange) {
      applyCutoffAsFilter();
      initialized.current = true;
    }
  }, [isCutOffSuccess, cutOffData]);

  const handleRefresh = async () => {
    try {
      resetCutoffRange();
      setStoredFilters({
        PayrollPeriod: usePayslipStore.getState().initialCutoffRange,
      });
      await refreshCurrentPage();
    } catch (error) {}
  };

  const handleRemoveFilterItem = (key: string) => {
    const updated = { ...storedFilters };
    delete updated[key];
    setStoredFilters(updated);
  };

  return (
    <Fragment>
      <Flex gap={10}>
        <Flex className="filter-container">
          <Flex className="h-full flex flex-row items-center justify-center">
            <Flex bg="#eeeeee" className="w-auto h-full items-center px-2 gap-4 rounded-l-md mr-4">
              <ListFilter size={20} color="#6d6d6d" />
              <Text fw={500} c="#6d6d6d" visibleFrom="md">
                FILTERS APPLIED
              </Text>
            </Flex>

            <Group gap={4} align="center">
              {storedFilters?.PayrollPeriod && (
                <Box className="px-1">
                  <FilterPill title="Payroll Period:" onRemove={() => handleRemoveFilterItem("PayrollPeriod")}>
                    {`${DateTimeUtils.getIsoDateWord(storedFilters.PayrollPeriod[0])} - ${DateTimeUtils.getIsoDateWord(storedFilters.PayrollPeriod[1])}`}
                  </FilterPill>
                </Box>
              )}
            </Group>
          </Flex>
          <Flex pr={10} py={8} gap={5}>
            <ActionIcon variant="transparent" color="gray" size="md" onClick={() => setOpenDrawer(true)}>
              <IconCirclePlus stroke={1.5} color="#6d6d6d" />
            </ActionIcon>
            <ActionIcon variant="transparent" color="gray" size="md" onClick={() => setStoredFilters({})}>
              <IconTrash stroke={1.5} color="#6d6d6d" />
            </ActionIcon>
          </Flex>
        </Flex>

        <Button variant="outlineGray" onClick={handleRefresh} disabled={refresh} leftSection={<IconRefresh className={refresh ? "animate-spin" : ""} />}>
          {refresh ? "Refreshing..." : "Refresh"}
        </Button>
      </Flex>
      <DrawerFilter />
    </Fragment>
  );
}
