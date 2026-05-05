/**
 * @version    HRDotNet(v.2.0.0)
 * @author     Hersvin Fred De La Cruz Labastida
 */

import { Stack } from "@mantine/core";
import { Employee } from "@shared/api/lookups/employee";
import { MOVEMENTS } from "../../../constants/movementEnums";
import Regularization from "./contents/single/regularization";
import Promotion from "./contents/single/promotion";
import Transfer from "./contents/single/transfer";
import SalaryAdjusment from "./contents/single/salary-adjusment";
import Resignation from "./contents/single/resignation";
import Termination from "./contents/single/termination";
import EndOfContract from "./contents/single/end-of-contract";
import Correction from "./contents/single/correction";
import Retirement from "./contents/single/retirement";
interface SingleMovementProps {
  movements: string[];
  currentStep: number;
  employees: Employee[];
}

export default function SingleMovement(props: SingleMovementProps) {
  const renderMovementView = () => {
    switch (props.movements.toString()) {
      case MOVEMENTS.REGULARIZATION:
        return (
          <Regularization
            employees={props.employees}
            currentStep={props.currentStep}
            movements={props.movements}
            movement="regularization"
          />
        );

      case MOVEMENTS.PROMOTION:
        return (
          <Promotion
            employees={props.employees}
            currentStep={props.currentStep}
            movements={props.movements}
            movement="promotion"
          />
        );

      case MOVEMENTS.TRANSFER:
        return (
          <Transfer
            employees={props.employees}
            currentStep={props.currentStep}
            movements={props.movements}
            movement="transfer"
          />
        );

      case MOVEMENTS.SALARYADJUSMENT:
        return (
          <SalaryAdjusment
            employees={props.employees}
            currentStep={props.currentStep}
            movements={props.movements}
            movement="salaryAdjustment"
          />
        );

      case MOVEMENTS.RESIGNATION:
        return (
          <Resignation
            employees={props.employees}
            currentStep={props.currentStep}
            movements={props.movements}
            movement="resignation"
          />
        );

      case MOVEMENTS.TERMINATION:
        return (
          <Termination
            employees={props.employees}
            currentStep={props.currentStep}
            movements={props.movements}
            movement="termination"
          />
        );

      case MOVEMENTS.ENDOFCONTRACT:
        return (
          <EndOfContract
            employees={props.employees}
            currentStep={props.currentStep}
            movements={props.movements}
            movement="endOfContract"
          />
        );

      case MOVEMENTS.CORRECTION:
        return (
          <Correction
            employees={props.employees}
            currentStep={props.currentStep}
            movements={props.movements}
            movement="correction"
          />
        );

      case MOVEMENTS.RETIREMENT:
        return (
          <Retirement
            employees={props.employees}
            currentStep={props.currentStep}
            movements={props.movements}
            movement="retirement"
          />
        );

      case MOVEMENTS.EARLYRETIRE:
        return (
          <Retirement
            employees={props.employees}
            currentStep={props.currentStep}
            movements={props.movements}
            movement="earlyRetirement"
          />
        );

      case MOVEMENTS.MANDATORYRETIRE:
        return (
          <Retirement
            employees={props.employees}
            currentStep={props.currentStep}
            movements={props.movements}
            movement="mandatoryRetirement"
          />
        );

      case MOVEMENTS.OPTIONALRETIRE:
        return (
          <Retirement
            employees={props.employees}
            currentStep={props.currentStep}
            movements={props.movements}
            movement="optionalRetirement"
          />
        );

      default:
        return null;
    }
  };

  return (
    <Stack gap={10} pt={60} className="w-full h-full">
      {renderMovementView()}
    </Stack>
  );
}
