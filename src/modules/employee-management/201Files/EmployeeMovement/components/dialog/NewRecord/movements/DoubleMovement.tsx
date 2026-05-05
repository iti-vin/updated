/**
 * @version    HRDotNet(v.2.0.0)
 * @author     Hersvin Fred De La Cruz Labastida
 */

import { Stack } from "@mantine/core";
import { MOVEMENTS } from "../../../constants/movementEnums";
import PromotionRegularization from "./contents/double/promotion-regularization";
import RegularizationTransfer from "./contents/double/regularization-transfer";
import RegularizationSalaryAdjustment from "./contents/double/regularization-salaryAdjustment";
import PromotionTransfer from "./contents/double/promotion-transfer";
import SalaryAdjustmentTransfer from "./contents/double/salaryAdjustment-transfer";
import { Employee } from "@shared/api/lookups/employee";

interface DoubleMovementProps {
  movements: string[];
  currentStep: number;
  employees: Employee[];
  refSubmit: (fn: () => Promise<void> | void) => void;
}

export default function DoubleMovement(props: DoubleMovementProps) {
  const combinedMovements = props.movements.sort().join("");
  return (
    <Stack className="w-full h-full" pt={60}>
      {combinedMovements === MOVEMENTS.PROMOREGULARIZE && (
        <PromotionRegularization
          employees={props.employees}
          movement={combinedMovements}
          currentStep={props.currentStep}
          movements={props.movements}
        />
      )}
      {combinedMovements === MOVEMENTS.REGULARIZETRANSFER && (
        <RegularizationTransfer
          employees={props.employees}
          movement={combinedMovements}
          currentStep={props.currentStep}
          movements={props.movements}
        />
      )}
      {combinedMovements === MOVEMENTS.REGULARIZESALARY && (
        <RegularizationSalaryAdjustment
          employees={props.employees}
          movement={combinedMovements}
          currentStep={props.currentStep}
          movements={props.movements}
        />
      )}
      {combinedMovements === MOVEMENTS.PROMOTRANSFER && (
        <PromotionTransfer
          employees={props.employees}
          movement={combinedMovements}
          currentStep={props.currentStep}
          movements={props.movements}
        />
      )}
      {combinedMovements === MOVEMENTS.SALARYTRANSFER && (
        <SalaryAdjustmentTransfer
          employees={props.employees}
          movement={combinedMovements}
          currentStep={props.currentStep}
          movements={props.movements}
        />
      )}
    </Stack>
  );
}
