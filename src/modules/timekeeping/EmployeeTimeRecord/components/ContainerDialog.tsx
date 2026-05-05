import { Stack, Text } from "@mantine/core";
import { ContainerDialogName, ContainerDialogProps, ContainerDialogType, FileValidationStep } from "../constant";

import ErrorNotification from "@shared/components/error-toast";
import { Button } from "@shared/components";
import { useEmployeeTimeRecordStore } from "../store";

interface ContainerProps {
  currentState: ContainerDialogType;
  states: ContainerDialogProps[];
}

export default function ContainerDialog({ currentState, states }: ContainerProps) {
  const { setValidateStep } = useEmployeeTimeRecordStore();
  const state = states.find((statusValue) => statusValue.key === currentState) ?? states[0];

  return (
    <>
      {state.key !== ContainerDialogName.FAILED && (
        <Stack className="border border-[#CCCCCC] rounded-xl shadow-sm w-full h-[50vh] items-center justify-center gap-[23px]">
          {state.icon}

          <Text className="font-bold text-[#6D6D6D] text-[22px]">{state.label}</Text>
          {state.description}
        </Stack>
      )}

      {state.key === ContainerDialogName.FAILED && (
        <Stack className="border border-[#CCCCCC] rounded-xl shadow-sm w-full h-[50vh] gap-4 p-6">
          <Text className="font-semibold text-[#6D6D6D]">{state.label}</Text>
          <ErrorNotification errors={null} />
          <Button variant="outlineBlue" onClick={() => setValidateStep(FileValidationStep.UPLOAD)}>
            Replace File
          </Button>
        </Stack>
      )}
    </>
  );
}
