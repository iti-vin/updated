import { Box, Button, Flex, ModalProps, RingProgress, ScrollArea, Stack, Text } from "@mantine/core";
import { NewEmployeeProvider, StepName, steps, useNewEmployeeContext } from "./context";
import ModalFooterButton from "@shared/ui/modals/footer";
import { Modal } from "@shared/components";
import { JobInformationStep, PayrollInformationStep, PersonalInformationStep, ReviewDetailStep } from "./components";
import ErrorNotification from "@shared/components/error-toast";
import { useFiles201Store } from "../../../../store";
import { useEmployeeBuilderPersonalForm } from "@shared/hooks/useForm/EmployeeBuilderPersonal";
import { useEmployeeBuilderJobForm } from "@shared/hooks/useForm/EmployeeBuilderJob";
import { useEmployeeBuilderPayrollForm } from "@shared/hooks/useForm/EmployeeBuilderPayroll";
import { useEffect, useRef, useState } from "react";
import { DiscardConfirmation } from "../../confirmation";
import { ModalName } from "../../../../constant";

function NewEmployeeContent() {
  const { error } = useFiles201Store();
  const { currentStep, totalSteps } = useNewEmployeeContext();

  const headerRef = useRef<HTMLDivElement>(null);
  const [headerHeight, setHeaderHeight] = useState(0);

  useEffect(() => {
    if (headerRef.current) {
      setHeaderHeight(headerRef.current.offsetHeight);
    }
  }, [error, currentStep]);

  const currentStepProps = steps.find((step) => step.key === currentStep);
  const progressValue = currentStepProps?.progress ?? 0;
  const stepDescription = currentStepProps?.label ?? "";
  const stepNumber = currentStepProps?.step ?? 1;

  const personalForm = useEmployeeBuilderPersonalForm();
  const jobForm = useEmployeeBuilderJobForm();
  const payrollForm = useEmployeeBuilderPayrollForm();

  const renderStep = () => {
    switch (currentStep) {
      case StepName.PersonalInformation:
        return <PersonalInformationStep form={personalForm} />;

      case StepName.JobInformation:
        return <JobInformationStep form={jobForm} />;

      case StepName.PayrollInformation:
        return <PayrollInformationStep form={payrollForm} />;

      case StepName.ReviewDetails:
        return <ReviewDetailStep />;
    }
  };

  return (
    <ScrollArea h="90vh" type="never">
      <Stack ref={headerRef} className="w-full fixed left-0 right-0 px-5 pb-2 overflow-hidden z-[999999] bg-white">
        <ErrorNotification errors={error} />
        <Box className="w-full flex flex-row items-center gap-2">
          <RingProgress
            sections={[{ value: progressValue, color: "blue" }]}
            rootColor="#D0E2FF"
            transitionDuration={250}
            size={50}
            thickness={5}
          />
          <div className="w-full flex flex-col justify-center py-1">
            <Text fz={12} className="text-[#559cda]">
              {totalSteps !== 0 ? `Step ${stepNumber} of ${totalSteps}` : "Step 1"}
            </Text>
            <Text fz={14} className="text-[#696969]">
              {stepDescription}
            </Text>
          </div>
        </Box>
      </Stack>

      <Box style={{ paddingTop: headerHeight }}>{renderStep()}</Box>
    </ScrollArea>
  );
}

function NewEmployeeFooterBtn() {
  const { currentStep, prevStep, formId, onSaveAsDraft, onSaveProceedNext, onSaveFinish } = useNewEmployeeContext();

  return (
    <>
      {currentStep === StepName.PersonalInformation && (
        <ModalFooterButton
          labelClose="Save As Draft"
          labelSubmit="Next"
          handleClose={onSaveAsDraft}
          handleSubmit={onSaveProceedNext}
          formId={formId}
        />
      )}

      {(currentStep === StepName.JobInformation || currentStep === StepName.PayrollInformation) && (
        <Flex className="w-full justify-between items-center">
          <Button variant="transparent" color="var(--primary-blue" onClick={prevStep} children="Back" />
          <ModalFooterButton
            labelClose="Save As Draft"
            labelSubmit="Next"
            handleClose={onSaveAsDraft}
            handleSubmit={onSaveProceedNext}
            formId={formId}
          />
        </Flex>
      )}

      {currentStep === StepName.ReviewDetails && (
        <Flex className="w-full justify-between items-center">
          <Button variant="transparent" color="var(--primary-blue)" children="Back" onClick={prevStep} />
          <ModalFooterButton
            labelClose="Save As Draft"
            labelSubmit="Finish"
            handleClose={onSaveAsDraft}
            handleSubmit={onSaveFinish}
            formId={formId}
          />
        </Flex>
      )}
    </>
  );
}

function NewEmployeeModalShell({ opened }: { opened: boolean }) {
  const { onDiscard } = useNewEmployeeContext();

  const store = useFiles201Store();

  const personalForm = useEmployeeBuilderPersonalForm();

  return (
    <>
      <Modal
        onClose={onDiscard}
        opened={opened}
        header="New Employee"
        footer={<NewEmployeeFooterBtn />}
        children={<NewEmployeeContent />}
      />

      <DiscardConfirmation
        opened={store.isOpenDiscardConfirmation === ModalName.EmployeeBuilderPersonal}
        onHandleDiscard={() => {
          personalForm.reset();
          store.setDiscardConfirmation("");
          store.setDialog("");
          store.setSelectedEmployeeId(store.newEmployeeId);
          store.setViewRecord(true);
        }}
      />

      <DiscardConfirmation
        opened={store.isOpenDiscardConfirmation === ModalName.EmployeeBuilderJob}
        onHandleDiscard={() => {
          personalForm.reset();
          store.setDiscardConfirmation("");
          store.setDialog("");
          store.setSelectedEmployeeId(store.newEmployeeId);
          store.setViewRecord(true);
        }}
      />

      <DiscardConfirmation
        opened={store.isOpenDiscardConfirmation === ModalName.EmployeeBuilderPayroll}
        onHandleDiscard={() => {
          personalForm.reset();
          store.setDiscardConfirmation("");
          store.setDialog("");
          store.setSelectedEmployeeId(store.newEmployeeId);
          store.setViewRecord(true);
        }}
      />
      <DiscardConfirmation
        opened={store.isOpenDiscardConfirmation === ModalName.EmployeeBuilderComplete}
        onHandleDiscard={() => {
          personalForm.reset();
          store.setDiscardConfirmation("");
          store.setDialog("");
          store.setSelectedEmployeeId(store.newEmployeeId);
          store.setViewRecord(true);
        }}
      />
    </>
  );
}

export function NewEmployeeMultiStepModal({ ...props }: ModalProps) {
  return (
    <NewEmployeeProvider totalSteps={steps.length}>
      <NewEmployeeModalShell opened={props.opened} />
    </NewEmployeeProvider>
  );
}
