import { Stack } from "@mantine/core";
import Leaves from "./Leaves";
import Allowances from "./Allowances";

export function EmployeeBenefits() {
  return (
    <Stack className="w-full h-full">
      <Leaves />
      <Allowances />
    </Stack>
  );
}
