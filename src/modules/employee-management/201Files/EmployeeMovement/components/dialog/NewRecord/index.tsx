/**
 * @version    HRDotNet(v.2.0.0)
 * @author     Hersvin Fred De La Cruz Labastida
 */

import { useMemo, useRef, useState } from "react";
import { ModalProps, RingProgress, Stack, Text } from "@mantine/core";

import { cn } from "@/lib/utils";
import { Button, Modal } from "@shared/components";
import ModalContainer from "@shared/ui/container/ModalContainer";

import { movementSteps } from "../../constants/movementSteps";

import SingleMovement from "./movements/SingleMovement";
import DoubleMovement from "./movements/DoubleMovement";
import TripleMovement from "./movements/TripleMovement";

import { Employee } from "@shared/api/lookups/employee";
import { useEmployeeMovementStore } from "../../../store";
import SelectMovement from "./movements/shared/Step1";
import SelectEmployee from "./movements/shared/Step2";
import { GLOBAL_MOVEMENT_STEPS } from "../../constants/movementEnums";
import BatchEdit from "../BatchEdit";
import { useEmployeeMovementContext } from "../../../context";
import { appendFormData } from "@shared/hooks/useAppendForm";

interface NewRecordProps extends ModalProps {
  handleSubmit?: () => void;
  form?: any;
}

export default function EmployeeMovementNewRecord(props: NewRecordProps) {
  // const [selectedMovements, setSelectedMovements] = useState<string[]>([]);
  const { currentStep, selectedMovements, selectedCorrection, setCurrentStep, setSelectedMovements, setOpenModal } =
    useEmployeeMovementStore();

  const [movement, setMovements] = useState("");

  const { triggerSubmit } = useEmployeeMovementContext();
  // const [currentStep, setCurrentStep] = useState(1);

  const currentSteps = useMemo(() => {
    if (selectedMovements.length === 0) return [];

    // make the selected movement key are alphabetically arrange
    // it equals to the movement steps
    const normalizedKey = [...selectedMovements].sort().join("+");

    setMovements(normalizedKey);
    if (movementSteps[normalizedKey]) return movementSteps[normalizedKey];

    // return the single movement if selected movement = 1
    const singleKey = selectedMovements[0];
    return movementSteps[singleKey] || [];
  }, [selectedMovements]);

  const totalSteps = currentSteps.length;
  const progressValue = totalSteps > 0 ? (100 / totalSteps) * currentStep : 0;
  let stepDescription = currentSteps[currentStep - 1] || "Select employee movement type";

  const handleBack = () => {
    setCurrentStep(Math.max(1, currentStep - 1));
  };

  const handleNext = () => {
    if (currentStep === GLOBAL_MOVEMENT_STEPS.FIRST_STEP) {
      setSelectedEmployee([]);
    }

    movementSubmitRef.current?.();

    triggerSubmit();

    setCurrentStep(Math.min(totalSteps, currentStep + 1));
  };

  const { movementData, setFormData } = useEmployeeMovementStore();

  const handleSubmit = () => {
    triggerSubmit();
    const formData = new FormData();
    appendFormData(formData, movementData);

    setOpenModal("SaveRecord");
    setFormData(formData);
  };

  const [selectedEmployee, setSelectedEmployee] = useState<Employee[]>([]);

  const handleChoose = () => {};

  const isSubmitDisabled = (): boolean => {
    // Step 1 Must select a one or more Movement Type
    if (currentStep === GLOBAL_MOVEMENT_STEPS.FIRST_STEP) {
      return selectedMovements.length === 0;
    }
    // Step 2 Must select a one or more employee
    if (currentStep === GLOBAL_MOVEMENT_STEPS.SECOND_STEP) {
      return selectedEmployee.length === 0;
    }

    if (movement.toString() === "correction" && currentStep === GLOBAL_MOVEMENT_STEPS.THIRD_STEP) {
      return selectedCorrection.length === 0;
    }

    return false;
  };

  if (movement.toString() === "correction") {
    if (selectedMovements.length === 1 && currentStep === 4 && selectedEmployee.length === 1) {
      stepDescription = "Set correction types information";
    } else if (selectedMovements.length === 1 && currentStep === 4 && selectedEmployee.length > 1) {
      stepDescription = "Set new employment status and provide reason";
    }
  }

  const movementSubmitRef = useRef<(() => Promise<void> | void) | null>(null);

  return (
    <Modal
      size="lg"
      centered
      opened={props.opened}
      onClose={() => {
        props.onClose();
        setCurrentStep(1);
        setSelectedMovements([]);
      }}
      header="New Employee Movement"
      formProps={{ onSubmit: undefined, id: "new-payroll-processing" }}
      footer={
        <Stack className={cn("w-full h-full flex flex-row", currentStep != 1 ? "justify-between" : "justify-end")}>
          {currentStep != 1 && <Button variant="outlineBlue" onClick={handleBack} children="Back" />}
          <Button
            variant="gradient"
            form="new-payroll-processing"
            onClick={currentStep === totalSteps ? handleSubmit : handleNext}
            disabled={isSubmitDisabled()}
            children={currentStep === totalSteps ? "Submit" : "Next"}
          />
        </Stack>
      }>
      <ModalContainer>
        {/* Ring Progress of Movements */}
        <Stack className="w-full h-auto flex flex-row items-start justify-start fixed left-0 right-0 px-5 overflow-hidden z-[999999] bg-white">
          <RingProgress
            sections={[{ value: progressValue, color: "blue" }]}
            rootColor="#D0E2FF"
            transitionDuration={250}
            size={50}
            thickness={5}
          />
          <div className="w-full flex flex-col justify-center py-1">
            <Text fz={12} className="text-[#559cda] poppins">
              {totalSteps !== 0 ? `Step ${currentStep} of ${totalSteps} ` : "Step 1"}
            </Text>
            <Text fz={14} className="text-[#696969] poppins">
              {stepDescription}
            </Text>
          </div>
        </Stack>

        {/* Step 1 Choose Employee Movement Type */}
        {currentStep === GLOBAL_MOVEMENT_STEPS.FIRST_STEP && (
          <SelectMovement selectedMovements={selectedMovements} setSelectedMovements={setSelectedMovements} />
        )}

        {/* Step 2 Select Employees on Datatable */}
        {currentStep === GLOBAL_MOVEMENT_STEPS.SECOND_STEP && (
          <Stack gap={10} pt={10} className="w-full h-full">
            <SelectEmployee
              selectedRecords={selectedEmployee}
              onSelect={handleChoose}
              setSelectedRecords={setSelectedEmployee}
              movements={selectedMovements}
            />
          </Stack>
        )}

        {/* Start of step 3 for each movements */}
        {currentStep >= GLOBAL_MOVEMENT_STEPS.THIRD_STEP && (
          <Stack className="w-full h-full">
            {selectedMovements.length === 1 && (
              <SingleMovement movements={selectedMovements} currentStep={currentStep} employees={selectedEmployee} />
            )}
            {selectedMovements.length === 2 && (
              <DoubleMovement
                refSubmit={(fn) => {
                  movementSubmitRef.current = fn;
                }}
                movements={selectedMovements}
                employees={selectedEmployee}
                currentStep={currentStep}
              />
            )}
            {selectedMovements.length === 3 && (
              <TripleMovement movements={selectedMovements} employees={selectedEmployee} currentStep={currentStep} />
            )}
          </Stack>
        )}

        <BatchEdit opened={false} movement="promotion" totalRecords={2} />
      </ModalContainer>
    </Modal>
  );
}
