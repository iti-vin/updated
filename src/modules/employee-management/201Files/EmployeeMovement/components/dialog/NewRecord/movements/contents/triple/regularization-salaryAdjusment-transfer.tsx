import { EmployeeMovementProps } from "@/modules/employee-management/201Files/EmployeeMovement/components/constants/types";
import { Stack } from "@mantine/core";
import SelectedEmployee from "../../shared/triple/SelectedEmployee";
import { useEffect, useState } from "react";
import { Employee } from "@shared/api/lookups/employee";
import { useEmployeeMovementStore } from "@/modules/employee-management/201Files/EmployeeMovement/store";
import PreviewEmployee from "../../shared/triple/PreviewEmployee";
import BottomPopover from "@shared/ui/display/BottomPopover";

export default function RegularizationSalaryAdjusmentTransfer(props: EmployeeMovementProps) {
  const [selectedEmployee, setSelectedEmployee] = useState<Employee[]>([]);
  const { title, setTitle } = useEmployeeMovementStore();

  useEffect(() => {
    if (props.currentStep === 3) {
      setTitle(props.movements![0]);
    } else if (props.currentStep === 4) {
      setTitle(props.movements![1]);
    } else if (props.currentStep === 5) {
      setTitle(props.movements![2]);
    }
  }, [props.currentStep, title]);

  return (
    <Stack className="w-full h-[80%]">
      {props.currentStep === 6 ? (
        <Stack className="w-full h-full">
          <PreviewEmployee employees={props.employees} movement={"regularization"} />
          <PreviewEmployee employees={props.employees} movement={"salaryAdjustment"} />
          <PreviewEmployee employees={props.employees} movement={"transfer"} />
        </Stack>
      ) : (
        <SelectedEmployee
          selectedEmployees={selectedEmployee}
          setSelectedEmployees={setSelectedEmployee}
          employees={props.employees}
          movements={props.movements!}
          currentStep={props.currentStep!}
          movement={props.movement!}
        />
      )}

      <BottomPopover
        visible={selectedEmployee.length >= 1}
        selectedCount={selectedEmployee.length}
        onClose={() => setSelectedEmployee([])}
      />
    </Stack>
  );
}
