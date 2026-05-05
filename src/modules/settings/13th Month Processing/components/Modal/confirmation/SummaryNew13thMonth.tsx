import { ModalProps, Stack } from "@mantine/core";
import Details from "@shared/ui/display/Details";
import Confirmation from "@shared/ui/modals/confirmation";
import { DateTimeUtils, formatSameYear } from "@shared/utils/DateTimeUtils";
import { ModalNames } from "@shared/assets/enums/Modal";
import { useThirteenMonthStore } from "../../../store/store";
import { useGlobalStore } from "@shared/store";
import { useNewThirteenthMonthForm } from "@shared/hooks/useForm/13thMonth";
import { useEffect, useState } from "react";
import Generating from "@shared/ui/modals/generating";
// import { useCreateRequestLeave } from "../../../hooks/useMutation";

type NewFormValues = ReturnType<typeof useNewThirteenthMonthForm>;

interface SummaryNewThirteenthMonthProps extends ModalProps {
  newForm: NewFormValues;
}

export default function SummaryNewThirteenthMonth({ opened, onClose, newForm }: SummaryNewThirteenthMonthProps) {
  const { thirteenMonthData, setOpenDialog, setOpenAlert, setOpenConfirmation } = useThirteenMonthStore();
  const { setTwoDate } = useGlobalStore();

  const [isGenerating, setIsGenerating] = useState(false); // For Mockup

  //   const { mutate: createLeave, isPending } = useCreateRequestLeave({
  //     formData: formData,
  //     onSuccess: () => onHandleSubmit(),
  //   });

  //Mockup
  const handleGenerate = () => {
    setIsGenerating(true);
    setOpenConfirmation(ModalNames.Empty);
  };

  useEffect(() => {
    if (isGenerating) {
      const timer = setTimeout(() => {
        setIsGenerating(false);
        onHandleSubmit();
      }, 2000);

      return () => clearTimeout(timer);
    }
  }, [isGenerating]);

  const onHandleSubmit = () => {
    // queryClient.invalidateQueries({ queryKey: ["leave", "request"] });
    setOpenConfirmation(ModalNames.Empty);
    setOpenAlert(ModalNames.SubmitSuccess);
    newForm.reset();
    setTwoDate([null, null]);
  };

  const onHandleBack = () => {
    setOpenConfirmation(ModalNames.Empty);
    setOpenDialog(ModalNames.New);
    onClose();
  };

  if (isGenerating) {
    return (
      <>
        <Generating
          opened={isGenerating}
          onClose={() => {}}
          description={
            <>
              Please wait while we generate <br />
              13th month for{" "}
              <span className="font-semibold">
                {formatSameYear(thirteenMonthData.coverageDate.DateFrom, thirteenMonthData.coverageDate.DateTo)}{" "}
              </span>{" "}
              <br />
              This may take a few moments
            </>
          }
        />
      </>
    );
  }

  return (
    <Confirmation
      opened={opened}
      onClose={onHandleBack}
      variant="warning"
      title="Generate Record?"
      //   isLoading={isPending}
      yes={{ onClick: () => handleGenerate(), title: "Generate Record" }}
      no={{ onClick: () => onHandleBack(), title: "Back" }}>
      <Stack className="w-full h-full p-4">
        <Details direction="row" label="Payroll Group:" value={thirteenMonthData.group} />
        <Details
          direction="row"
          label="From:"
          value={DateTimeUtils.getMonthYear(thirteenMonthData.coverageDate.DateFrom)}
        />
        <Details
          direction="row"
          label="To:"
          value={DateTimeUtils.getMonthYear(thirteenMonthData.coverageDate.DateTo)}
        />
        <Details
          direction="row"
          label="Release Date:"
          value={thirteenMonthData.releaseDate ? DateTimeUtils.getIsoDateWord(thirteenMonthData.releaseDate) : "-"}
        />
      </Stack>
    </Confirmation>
  );
}
