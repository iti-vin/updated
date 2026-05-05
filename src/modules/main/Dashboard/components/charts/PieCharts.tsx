import { Box, Flex, Select, Stack, Text, Loader, TextInput, SimpleGrid } from "@mantine/core";
import { DateTimeUtils, formatNumber } from "@shared/utils/DateTimeUtils";
import { IconChevronDown, IconDots } from "@tabler/icons-react";
import { useDashboardStore } from "../../store";
import { useDashboardQuery } from "../../hooks/useDashboardQuery";
import { MODAL_TYPE, TIME_RECORD_VIEW, TIME_RECORD_VIEW_OPTIONS, TimeRecordView } from "../../constants";
import { useEffect, useMemo, useState } from "react";
import ReactECharts from "echarts-for-react";
import { useDashboardContext } from "../../context";

const currentYear = Number(DateTimeUtils.getCurrYear());

const months = Array.from({ length: 12 }, (_, i) => ({
  label: DateTimeUtils.day().month(i).format("MMM"),
  value: String(i + 1),
}));

const years = Array.from({ length: 5 }, (_, i) => String(currentYear - i)).map((year) => ({
  label: year,
  value: year,
}));

export default function PieCharts() {
  const {
    setOpenDialog,
    selectedMonth,
    selectedYear,
    setSelectedMonth,
    setSelectedYear,
    selectedCutOffId,
    selectedCutOffLabel,
    setSelectedCutOff,
    setSelectedRecords,
  } = useDashboardStore();
  const { cutoff } = useDashboardContext();

  const [viewMode, setViewMode] = useState<TimeRecordView>(TIME_RECORD_VIEW.BY_MONTH);

  const {
    data: workHoursData,
    isLoading,
    isError,
  } = useDashboardQuery({
    workHoursParams: {
      month: Number(selectedMonth),
      year: Number(selectedYear),
      cutOffPeriodId: Number(selectedCutOffId),
    },
    viewMode,
  }).workHours;

  const hasAnyValue =
    workHoursData &&
    (workHoursData.totalWorkHours > 0 ||
      workHoursData.absences > 0 ||
      workHoursData.tardy > 0 ||
      workHoursData.undertime > 0);

  const pieData = useMemo(() => {
    const emptyData = [
      { name: "Attendance", value: 0, color: "#E0E0E0", renderValue: 1 },
      { name: "Absences", value: 0, color: "#E0E0E0", renderValue: 1 },
      { name: "Tardy", value: 0, color: "#E0E0E0", renderValue: 1 },
      { name: "Undertime", value: 0, color: "#E0E0E0", renderValue: 1 },
    ];

    if (!workHoursData) return emptyData;
    if (!hasAnyValue) return emptyData;

    return [
      {
        name: "Attendance",
        value: workHoursData.totalWorkHours,
        color: "#559CDA",
      },
      {
        name: "Absences",
        value: workHoursData.absences,
        color: "#FF4B34",
      },
      {
        name: "Tardy",
        value: workHoursData.tardy,
        color: "#ED8028",
      },
      {
        name: "Undertime",
        value: workHoursData.undertime,
        color: "#FFB703",
      },
    ]
      .filter((item) => item.value > 0)
      .map((item) => ({
        ...item,
        renderValue: item.value,
      }));
  }, [workHoursData, hasAnyValue]);

  useEffect(() => {
    setSelectedMonth(String(new Date().getMonth() + 1));
    setSelectedYear(String(new Date().getFullYear()));
  }, []);

  const overlay = (message: string) => (
    <Flex
      justify="center"
      align="center"
      className="absolute inset-0 bg-white/50 z-10"
      style={{ pointerEvents: "none" }}>
      <Text fz={14} fw={600} c="#6D6D6D">
        {message}
      </Text>
    </Flex>
  );

  const option = useMemo(
    () => ({
      tooltip: {
        trigger: "item",
        formatter: (params: any) => {
          const value = workHoursData ? formatNumber(params.value) : "-";

          return `${params.name}<br/>${value}`;
        },
      },
      series: [
        {
          type: "pie",
          radius: ["45%", "60%"],
          center: ["50%", "45%"],

          label: {
            show: true,
            position: "outside",
            formatter: (params: any) => {
              const value = workHoursData ? formatNumber(params.value) : "-";

              return `{value|${value}}\n{label|Hours}`;
            },
            rich: {
              value: {
                fontWeight: 600,
                fontSize: 16,
              },
              label: {
                fontSize: 10,
                color: "#6d6d6d",
              },
            },
          },
          labelLine: {
            show: true,
            length: 15,
            length2: 20,
          },
          data: pieData.map((item) => ({
            name: item.name,
            value: item.value,
            itemStyle: {
              color: item.color,
            },
            label: {
              color: item.color,
              fontSize: 14,
            },
          })),
        },
      ],
    }),
    [pieData]
  );

  const handleOpenCutoffModal = () => {
    setOpenDialog(MODAL_TYPE.CUTTOFF);
    setSelectedRecords([{ id: Number(selectedCutOffId), name: selectedCutOffLabel || "" }]);
  };

  return (
    <Stack className="w-full h-full md:w-full lg:w-full 2xl:w-1/2 bg-white rounded-lg p-4 gap-0 shadow-md relative overflow-hidden">
      <Flex direction="row" justify="space-between" className="h-[15%]">
        <Text fz={{ base: 13, md: 17 }} c="#6D6D6D" fw={600}>
          Time Record
        </Text>

        <Stack className="flex flex-row w-2/3 gap-0">
          <Box className="flex border border-[#CCCCCC] rounded-md m-0 p-0 items-center min-h-0 max-h-fit overflow-hidden">
            {viewMode === TIME_RECORD_VIEW.BY_MONTH && (
              <>
                <Select
                  size="xs"
                  placeholder={DateTimeUtils.day().format("MMM")}
                  data={months}
                  allowDeselect={false}
                  value={selectedMonth || workHoursData?.month?.toString()}
                  onChange={(value) => {
                    setSelectedMonth(value);
                    if (selectedCutOffId) {
                      useDashboardStore.setState({
                        selectedCutOffId: null,
                        selectedCutOffLabel: null,
                      });
                    }
                  }}
                  classNames={{
                    input: "border-0 border-r border-[#CCCCCC] rounded-none poppins leading-none text-[#6d6d6d]",
                    option: "text-[#6d6d6d]",
                  }}
                  rightSection={<IconChevronDown size={15} color="#969696" />}
                />
                <Select
                  size="xs"
                  placeholder={DateTimeUtils.getCurrWordYear()}
                  data={years}
                  allowDeselect={false}
                  value={selectedYear || workHoursData?.year?.toString()}
                  onChange={(value) => {
                    setSelectedYear(value);
                    if (selectedCutOffId) {
                      useDashboardStore.setState({
                        selectedCutOffId: cutoff?.id!,
                        selectedCutOffLabel: cutoff?.name!,
                      });
                    }
                  }}
                  classNames={{
                    input: "border-0 border-r border-[#CCCCCC] rounded-none poppins leading-none text-[#6d6d6d]",
                    option: "text-[#6d6d6d]",
                  }}
                  rightSection={<IconChevronDown size={15} color="#969696" />}
                />
              </>
            )}

            {viewMode === TIME_RECORD_VIEW.BY_YEARLY && (
              <Select
                size="xs"
                placeholder={DateTimeUtils.getCurrWordYear()}
                data={years}
                allowDeselect={false}
                value={selectedYear || workHoursData?.year?.toString()}
                onChange={(value) => {
                  setSelectedYear(value);

                  useDashboardStore.setState({
                    selectedMonth: "0",
                    selectedCutOffId: cutoff?.id!,
                    selectedCutOffLabel: cutoff?.name!,
                  });
                }}
                classNames={{
                  input: "border-0 border-r border-[#CCCCCC] rounded-none poppins leading-none text-[#6d6d6d]",
                  option: "text-[#6d6d6d]",
                }}
                rightSection={<IconChevronDown size={15} color="#969696" />}
              />
            )}

            {viewMode === TIME_RECORD_VIEW.BY_PERIOD && (
              <TextInput
                size="xs"
                placeholder="Select Cut off"
                value={selectedCutOffLabel || ""}
                readOnly
                className="w-full cursor-pointer"
                classNames={{
                  input: "border-0 border-r border-[#CCCCCC] poppins leading-none text-[#6d6d6d]",
                }}
                rightSection={<IconDots size={15} color="#969696" onClick={handleOpenCutoffModal} />}
                onClick={handleOpenCutoffModal}
              />
            )}
            <Select
              size="xs"
              placeholder="Select..."
              data={TIME_RECORD_VIEW_OPTIONS}
              allowDeselect={false}
              value={viewMode}
              onChange={(value) => {
                setViewMode(value as TimeRecordView);
                setSelectedCutOff(cutoff?.id!, cutoff?.name!, cutoff?.dateRange.dateFrom);
              }}
              className="w-full cursor-pointer"
              classNames={{
                input: "border-none rounded-none poppins leading-none text-[#6d6d6d]",
                option: "text-[#6d6d6d]",
              }}
              rightSection={<IconChevronDown size={15} color="#969696" />}
            />
          </Box>
        </Stack>
      </Flex>

      <Box className="relative  h-full min-h-[250px]">
        <Stack className=" h-full">
          <ReactECharts option={option} style={{ height: "100%", width: "100%" }} />
        </Stack>

        {isLoading && (
          <Flex justify="center" align="center" className="absolute inset-0 bg-white/70 z-10">
            <Loader size="lg" variant="dots" />
          </Flex>
        )}

        {(!workHoursData || isError) && !isLoading && overlay("No data found")}
      </Box>

      <SimpleGrid cols={4}>
        <Flex className="flex flex-row items-center gap-2 xl:flex-col 2xl:flex-row">
          <div className="p-2 rounded-full" style={{ backgroundColor: "#559CDA" }} />
          <Text fz={12} c="#6d6d6d">
            Attendance
          </Text>
        </Flex>
        <Flex className="flex flex-row items-center gap-2 xl:flex-col 2xl:flex-row">
          <div className="p-2 rounded-full" style={{ backgroundColor: "#FF4B34" }} />
          <Text fz={12} c="#6d6d6d">
            Absences
          </Text>
        </Flex>
        <Flex className="flex flex-row items-center gap-2 xl:flex-col 2xl:flex-row">
          <div className="p-2 rounded-full" style={{ backgroundColor: "#ED8028" }} />
          <Text fz={12} c="#6d6d6d">
            Tardy
          </Text>
        </Flex>
        <Flex className="flex flex-row items-center gap-2 xl:flex-col 2xl:flex-row">
          <div className="p-2 rounded-full" style={{ backgroundColor: "#FFB703" }} />
          <Text fz={12} c="#6d6d6d">
            Undertime
          </Text>
        </Flex>
      </SimpleGrid>
    </Stack>
  );
}
