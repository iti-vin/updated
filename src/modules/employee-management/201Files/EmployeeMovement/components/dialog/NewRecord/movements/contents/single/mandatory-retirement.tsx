/**
 * @version    HRDotNet(v.2.0.0)
 * @author     Hersvin Fred De La Cruz Labastida
 */

// Node Modules
import { Stack } from "@mantine/core";
import { useState } from "react";

// Shared Modules
import BottomPopover from "@shared/ui/display/BottomPopover";
import { Employee } from "@shared/api/lookups/employee";

// Employee Movement Module
import SelectedEmployee from "../../shared/single/SelectedEmployee";
import PreviewEmployee from "../../shared/single/PreviewEmployee";
import { EmployeeMovementProps } from "@/modules/employee-management/201Files/EmployeeMovement/components/constants/types";
import { GLOBAL_MOVEMENT_STEPS } from "@/modules/employee-management/201Files/EmployeeMovement/components/constants/movementEnums";

export default function MandatoryRetirement(props: EmployeeMovementProps) {
  const [selectedEmployee, setSelectedEmployee] = useState<Employee[]>([]);

  if (!props) return null;

  return (
    <Stack className="w-full h-full">
      {props.currentStep === GLOBAL_MOVEMENT_STEPS.FOURTH_STEP ? (
        <PreviewEmployee employees={props.employees} movements={props.movements!} />
      ) : (
        <SelectedEmployee
          employees={props.employees}
          movement={props.movement}
          selectedEmployees={selectedEmployee}
          setSelectedEmployees={setSelectedEmployee}
        />
      )}
      {props.currentStep === GLOBAL_MOVEMENT_STEPS.THIRD_STEP && (
        <BottomPopover
          visible={selectedEmployee.length >= 1}
          selectedCount={selectedEmployee.length}
          onClose={() => setSelectedEmployee([])}
          onDelete={() => {}}
          onSelectAll={() => setSelectedEmployee(props.employees)}
          onEditFields={() => {}}
        />
      )}
    </Stack>
  );
}
