import { Employee } from "@shared/api/lookups/employee";
import { movementTypes } from "./movementTypes";

type Movement = (typeof movementTypes)[number]["key"];

export interface EmployeeMovementProps {
  employees: Employee[];
  movement?: Movement;
  movements?: string[];
  currentStep?: number;

  refSubmit?: (fn: () => Promise<void> | void) => void;
}

export interface SelectedEmployeesProps {
  selectedEmployees: Employee[];
  setSelectedEmployees: React.Dispatch<React.SetStateAction<Employee[]>>;
}

export interface SelectedEmployeeProps extends SelectedEmployeesProps {
  employees: Employee[];
  movements: string[];
  currentStep?: number;
  movement: string;
}

export interface PreviewEmployeeProps {
  employees: Employee[];
  movement: "salaryAdjustment" | "transfer" | "promotion" | "regularization";
}
