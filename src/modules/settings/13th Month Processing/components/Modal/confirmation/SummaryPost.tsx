/**
 * @version    HRDotNet(v.2.0.0)
 * @author     Hersvin Fred De La Cruz Labastida
 */

import Confirmation from "@shared/ui/modals/confirmation";
import { ModalProps, Stack } from "@mantine/core";
import { ModalNames } from "@shared/assets/enums/Modal";
import { useThirteenMonthStore } from "../../../store/store";
import { useGlobalStore } from "@shared/store";
import { useEditThirteenthMonthForm, useNewThirteenthMonthForm } from "@shared/hooks/useForm/13thMonth";
import Details from "@shared/ui/display/Details";
import { DateTimeUtils, formatSameYear } from "@shared/utils/DateTimeUtils";
import { useEffect, useState } from "react";
import Generating from "@shared/ui/modals/generating";

type ThirteenthMonthFormValues = ReturnType<typeof useNewThirteenthMonthForm>;
type EditThirteenMonthFormValues = ReturnType<typeof useEditThirteenthMonthForm>;

interface IPostRecord extends ModalProps {
  opened: boolean;
  newForm?: ThirteenthMonthFormValues;
  editForm?: EditThirteenMonthFormValues;
}

export default function SummaryPost({ opened, onClose, newForm, editForm }: IPostRecord) {
  const { setOpenConfirmation, setOpenDialog, thirteenMonthData, setOpenAlert } = useThirteenMonthStore();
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
    newForm?.reset();
    editForm?.reset();
    setTwoDate([null, null]);
  };

  const onHandleBack = () => {
    setOpenConfirmation(ModalNames.Empty);
    setOpenDialog(ModalNames.View);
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
      onClose={() => setOpenConfirmation(ModalNames.Empty)}
      variant="warning"
      title="Post Record?"
      yes={{ onClick: handleGenerate, title: "Post Record" }}
      no={{ onClick: onHandleBack, title: "Back" }}>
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
