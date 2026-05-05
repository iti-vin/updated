import { Stack } from "@mantine/core";
import { EmployeeMovementProps } from "@/modules/employee-management/201Files/EmployeeMovement/components/constants/types";
import SelectedEmployee from "../../shared/double/SelectedEmployee";
import { Employee } from "@shared/api/lookups/employee";
import { useEffect, useState } from "react";
import BottomPopover from "@shared/ui/display/BottomPopover";
import PreviewEmployee from "../../shared/double/PreviewEmployee";
import { useEmployeeMovementStore } from "@/modules/employee-management/201Files/EmployeeMovement/store";

export default function PromotionRegularization(props: EmployeeMovementProps) {
  const [selectedEmployee, setSelectedEmployee] = useState<Employee[]>([]);
  const { setTitle } = useEmployeeMovementStore();

  useEffect(() => {
    if (props.currentStep === 3) {
      setTitle(props.movements![1]);
    } else {
      setTitle(props.movements![0]);
    }
  }, [props.currentStep === 3]);

  return (
    <Stack className="w-full h-full">
      {(props.currentStep === 3 || props.currentStep === 4) && (
        <SelectedEmployee
          selectedEmployees={selectedEmployee}
          setSelectedEmployees={setSelectedEmployee}
          employees={props.employees}
          movements={props.movements!}
          currentStep={props.currentStep!}
          movement={props.movement!}
          refSubmit={props.refSubmit}
        />
      )}

      {props.currentStep === 5 && (
        <PreviewEmployee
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
