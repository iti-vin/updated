import { Flex, Stack, Text, Box, Loader } from "@mantine/core";
import DateRangeNavigator from "../DateRangeNavigator";
import { IconAlarmFilled } from "@tabler/icons-react";
import { Bar, BarChart, CartesianGrid, LabelList, ResponsiveContainer, XAxis, YAxis } from "recharts";
import { DateTimeUtils } from "@shared/utils/DateTimeUtils";
import { useDashboardStore } from "../../store";
import DataField from "../DataField";
import { useEffect, useMemo } from "react";
import { useDashboardQuery } from "../../hooks/useDashboardQuery";
import { queryClient } from "@/services/client";

export default function BarCharts() {
  const { currentDate, setCurrentDate } = useDashboardStore();
  const weekParams = useMemo(() => DateTimeUtils.getWeekRangeParams(currentDate), [currentDate]);
  const { workDays } = useDashboardQuery({ workDaysParams: weekParams });

  const chartData = useMemo(() => {
    if (!workDays.data || workDays.isError) {
      const weekdays = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
      return weekdays.map((day) => ({ name: day, value: 0 }));
    }

    return workDays.data.workDays.map((item) => ({
      name: item.dayName,
      value: Number(item.hours),
    }));
  }, [workDays.data, workDays.isError]);

  const totalHours = useMemo(() => {
    if (!chartData.length) return 0;
    return chartData.reduce((sum, item) => sum + item.value, 0);
  }, [chartData]);
  const weekRange = DateTimeUtils.getWeekRange(currentDate.toISOString().split("T")[0]);
  useEffect(() => {
    setCurrentDate(new Date());
    queryClient.invalidateQueries({ queryKey: ["dashboard", "workHours"] });
    queryClient.invalidateQueries({ queryKey: ["dashboard", "workDays"] });
  }, []);

  return (
    <Stack className="w-full h-full md:w-full lg:w-full 2xl:w-1/2 bg-white rounded-lg p-4 shadow-md relative">
      <Stack className="flex flex-col gap-4 mb-1">
        <Flex className="justify-between">
          <Text fz={{ base: 13, md: 17 }} fw={600} c="#6D6D6D">
            Time at work
          </Text>
          <DateRangeNavigator />
        </Flex>

        <Flex className="justify-between items-center">
          <DataField label="This Week:" value={weekRange} />
          <DataField label={<IconAlarmFilled />} value={DateTimeUtils.formatHoursToHM(totalHours)} />
        </Flex>
      </Stack>

      <Box className="relative h-full">
        {workDays.isError && (
          <Text className="text-[var(--dark-gray)] text-sm font-semibold absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20">
            No data found
          </Text>
        )}

        <ResponsiveContainer width="100%" height="99%">
          <BarChart data={chartData} barSize={40} barGap={-40}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} horizontal={false} stroke="#E0E0E0" />
            <XAxis dataKey="name" tick={{ fontSize: 12, fill: "#6d6d6d" }} />
            <YAxis hide domain={[0, "dataMax + 5"]} />

            <Bar dataKey="max" fill="#EAEAEA" />
            <Bar dataKey="value" fill="#559CDA">
              <LabelList
                dataKey="value"
                position="top"
                formatter={(val: number) => (val > 0 ? `${val.toFixed(1)} hrs` : "")}
                fill="#559CDA"
                fontSize={12}
                fontWeight={600}
              />
            </Bar>
          </BarChart>
        </ResponsiveContainer>

        {workDays.isLoading && (
          <Box className="absolute top-0 left-0 w-full h-full bg-white/70 flex items-center justify-center z-10">
            <Loader size="lg" variant="dots" />
          </Box>
        )}
      </Box>
    </Stack>
  );
}
