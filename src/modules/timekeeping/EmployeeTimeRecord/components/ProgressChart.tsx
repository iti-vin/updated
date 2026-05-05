import { Flex, Stack, Text } from "@mantine/core";
import { Cell, Pie, PieChart } from "recharts";

interface Step {
  step: number;
  label: string;
  progress: number;
}

interface ProgressChartProps {
  currentStep: number;
  steps: Step[];
}

export default function ProgressChart({ currentStep, steps }: ProgressChartProps) {
  const step = steps.find((progressStep) => progressStep.step === currentStep) ?? steps[0];

  const data = [
    { name: "Progress", value: step.progress },
    { name: "Remaining", value: 100 - step.progress },
  ];

  const COLORS = ["#559CDA", "#D0E2FF"];

  return (
    <Stack className="h-full">
      <Flex align="center" gap={12}>
        <PieChart width={80} height={80}>
          <Pie
            data={data}
            dataKey="value"
            startAngle={90}
            endAngle={-270}
            innerRadius="65%"
            outerRadius="89%"
            stroke="none">
            {data.map((_, index) => (
              <Cell key={`cell-${index}`} fill={COLORS[index]} />
            ))}
          </Pie>
        </PieChart>

        <Stack gap={4}>
          <Text className="text-[#559CDA] font-medium text-sm">
            Step {step.step} of {steps.length}
          </Text>
          <Text className="text-[#6D6D6D] font-medium text-base">{step.label}</Text>
        </Stack>
      </Flex>
    </Stack>
  );
}
