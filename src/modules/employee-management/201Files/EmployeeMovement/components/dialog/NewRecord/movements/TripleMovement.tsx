/**
 * @version    HRDotNet(v.2.0.0)
 * @author     Hersvin Fred De La Cruz Labastida
 */

import { Stack } from "@mantine/core";
import { MOVEMENTS } from "../../../constants/movementEnums";
import PromotionRegularizationTransfer from "./contents/triple/promotion-regularization-transfer";
import { Employee } from "@shared/api/lookups/employee";
import RegularizationSalaryAdjusmentTransfer from "./contents/triple/regularization-salaryAdjusment-transfer";

interface TripleMovementProps {
  movements: string[];
  currentStep: number;
  employees: Employee[];
}

export default function TripleMovement(props: TripleMovementProps) {
  const combinedMovements = props.movements.sort().join("");
  return (
    <Stack className="w-full h-full" pt={60}>
      {combinedMovements === MOVEMENTS.PROMOTIONREGULARIZETRANSFER && (
        <PromotionRegularizationTransfer
          employees={props.employees}
          movement={combinedMovements}
          currentStep={props.currentStep}
          movements={props.movements}
        />
      )}

      {combinedMovements === MOVEMENTS.REGULARIZESALARYTRANSFER && (
        <RegularizationSalaryAdjusmentTransfer
          employees={props.employees}
          movement={combinedMovements}
          currentStep={props.currentStep}
          movements={props.movements}
        />
      )}
    </Stack>
  );
}
