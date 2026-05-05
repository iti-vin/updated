/**
 * @version    HRDotNet(v.2.0.0)
 * @author     Hersvin Fred De La Cruz Labastida
 */

import { ActionIcon, Flex, Group, Text } from "@mantine/core";
import { ListFilter } from "lucide-react";
import { IconCirclePlus, IconRefresh, IconTrash } from "@tabler/icons-react";
import { Fragment } from "react";
import DrawerFilter from "./Drawer";
import { useGlobalStore } from "@shared/store";
import { usePayrollParameterStore } from "../../store/store";
import { usePayrollParameterFilterForm } from "./Form";

interface ContainerProps {
  refreshClick?: () => void;
}

export default function ContainerFilter({ refreshClick }: ContainerProps) {
  const { setTwoDate } = useGlobalStore();
  const { setFilterDrawer } = usePayrollParameterStore();

  const filterForm = usePayrollParameterFilterForm();

  const clearAllFilters = () => {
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
            <Group></Group>
          </Flex>

          <Flex pr={10} py={8} gap={5}>
            <ActionIcon variant="transparent" color="gray" size="md" aria-label="Settings">
              <IconCirclePlus
                style={{ width: "100%", height: "100%" }}
                stroke={1.5}
                color="#6d6d6d"
                onClick={() => {
                  setFilterDrawer(true);
                }}
              />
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

      <DrawerFilter filterForm={filterForm} />
    </Fragment>
  );
}
