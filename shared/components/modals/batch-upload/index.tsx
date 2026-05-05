import { StepName, steps } from "@/modules/timekeeping/EmployeeTimeRecord/constant";
import { Flex, ScrollArea } from "@mantine/core";
import { Button, Modal } from "@shared/components";
import {
  MultiStepProvider,
  useMultiStepContext,
} from "@/modules/timekeeping/EmployeeTimeRecord/context/MultiStepContext";
import { DownloadFile, SubmitFile, ValidateFile } from "./component";
import { useBatchUploadStore } from "./store";

function BatchUploadContent() {
  const { currentStep } = useMultiStepContext();

  const renderStep = () => {
    switch (currentStep) {
      case StepName.DOWNLOAD:
        return <DownloadFile />;
      case StepName.VALIDATE:
        return <ValidateFile />;
      case StepName.SUBMIT:
        return <SubmitFile />;
      default:
        return null;
    }
  };
  return (
    <>
      <ScrollArea h={650} type="never">
        {renderStep()}
      </ScrollArea>
    </>
  );
}

function BatchUploadFooter() {
  const { currentStep, nextStep, prevStep } = useMultiStepContext();

  return (
    <Flex className="justify-between w-full mt-4">
      {currentStep !== StepName.DOWNLOAD && (
        <Button variant="outlineBlue" onClick={prevStep}>
          Back
        </Button>
      )}
      {currentStep !== StepName.SUBMIT ? (
        <Flex className="w-full justify-end">
          <Button variant="gradient" onClick={nextStep}>
            Next
          </Button>
        </Flex>
      ) : (
        <Button variant="gradient" onClick={() => console.log("Submit clicked!")}>
          Submit
        </Button>
      )}
    </Flex>
  );
}
export function BatchUpload() {
  const { isOpenBatchUpload, setOpenBatchUpload } = useBatchUploadStore();
  return (
    <MultiStepProvider totalSteps={steps.length}>
      <Modal
        opened={isOpenBatchUpload}
        onClose={() => setOpenBatchUpload(false)}
        header="Batch Upload"
        footer={<BatchUploadFooter />}>
        <BatchUploadContent />
      </Modal>
    </MultiStepProvider>
  );
}
