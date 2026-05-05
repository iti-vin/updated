import { Button, Modal, TabModal } from "@shared/components";
import { Stack, Button as MantineButton, Popover, Flex } from "@mantine/core";
import { usePayrollProcessingStore } from "../store/main";
import { AbbreviatedMonthDateRange } from "@shared/utils/DateTimeUtils";
import { StatusName, TabNames } from "@shared/assets/enums/Modal";
import { OverviewTab, ReportTab } from "../tab";
import { usePayrollProcessingByIdQuery } from "../../api/query";
import { useEffect, useState } from "react";
import { Box } from "@mantine/core";
import { IconCaretDownFilled, IconCircleCheck, IconCircleX } from "@tabler/icons-react";

const enum ActionName {
  Generate = "generate",
  Verify = "verify",
  Cancel = "cancel",
}

export function ViewRecordModal() {
  const [openPopover, setOpenPopover] = useState(false);
  const { openView, setOpenView, setSingleItem, viewItems } = usePayrollProcessingStore();
  const { data: singleItem, isFetching, refetch } = usePayrollProcessingByIdQuery(viewItems.id);

  const [, setFormAction] = useState<ActionName | null>(null);

  useEffect(() => {
    if (singleItem) {
      setSingleItem(singleItem);
    }
  }, [singleItem]);

  const date = singleItem?.timekeeping.cutOff.dateRange;
  const from = date?.dateFrom;
  const to = date?.dateTo;
  const dateRange = AbbreviatedMonthDateRange(from!, to!);
  const header = `Process Payroll: ${dateRange}`;

  const isCancelled = singleItem?.filingStatus.name === StatusName.Cancelled;
  const isRegenerateStatus = singleItem?.filingStatus.name === StatusName.Regenerate;

  const tabItems = [
    { value: TabNames.Overview, label: "Overview", component: <OverviewTab /> },
    { value: TabNames.Report, label: "Report", component: <ReportTab /> },
  ];

  return (
    <Modal
      opened={openView === true}
      onClose={() => setOpenView(false)}
      header={header}
      isLoading={isFetching}
      onLoading={refetch}
      footer={
        isRegenerateStatus ? (
          <Button variant="gradient" children="Process Record" type="submit" />
        ) : !singleItem?.isPosted ? (
          <Stack className="flex flex-row justify-center md:justify-between gap-[1px]">
            <MantineButton
              className="border-none text-white custom-gradient h-[45px] rounded-l-md"
              children="Generate Tk"
              radius={0}
              type="submit"
              form="generate-tk-processing"
              onClick={() => setFormAction(ActionName.Generate)}
            />
            <Popover
              opened={openPopover}
              onChange={setOpenPopover}
              position="top"
              offset={{ mainAxis: 4, crossAxis: -75 }}>
              <Popover.Target>
                <div
                  className="border-none cursor-pointer text-white flex flex-row items-center px-3 bg-[#ed8028] h-[45px] rounded-r-md"
                  onClick={() => setOpenPopover((o) => !o)}>
                  <IconCaretDownFilled size={20} className="text-center" />
                </div>
              </Popover.Target>

              <Popover.Dropdown p={5}>
                <Flex direction={"column"} gap={5} p={0}>
                  <MantineButton
                    leftSection={<IconCircleCheck size={25} />}
                    className="border-none text-[#6d6d6d] bg-white hover:bg-gray-200 text-[15px]"
                    children="Post Payroll"
                    radius={0}
                    type="submit"
                    form="generate-tk-processing"
                    onClick={() => setFormAction(ActionName.Verify)}
                  />
                  <MantineButton
                    leftSection={<IconCircleX size={25} />}
                    className="border-none w-full text-[#6d6d6d] bg-white hover:bg-gray-200 text-[15px]"
                    children="Cancel Payroll"
                    radius={0}
                    type="submit"
                    form="generate-tk-processing"
                    onClick={() => setFormAction(ActionName.Cancel)}
                  />
                </Flex>
              </Popover.Dropdown>
            </Popover>
          </Stack>
        ) : null
      }
      children={
        isCancelled ? (
          <Box className="h-full">
            <OverviewTab />
          </Box>
        ) : (
          <TabModal tabs={tabItems} defaultValue={TabNames.Overview} />
        )
      }
    />
  );
}
