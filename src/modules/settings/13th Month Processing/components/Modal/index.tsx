import NewCutoff from "./dialog/New13thMonth";
import { useThirteenMonthStore } from "../../store/store";
import { ModalNames } from "@shared/assets/enums/Modal";
import ViewDetails from "./dialog/ViewDetails";
import SummaryNewThirteenthMonth from "./confirmation/SummaryNew13thMonth";
import SuccessGenerate from "./alert/SuccessGenerate";
import SuccessAlert from "./alert/Success";
import Discard from "./confirmation/Discard";
import { useEditThirteenthMonthForm, useNewThirteenthMonthForm } from "@shared/hooks/useForm/13thMonth";
import SummaryCancel from "./confirmation/SummaryCancel";
import SummaryPost from "./confirmation/SummaryPost";
import { formatSameYear } from "@shared/utils/DateTimeUtils";
import SummaryEditThirteenMonth from "./confirmation/SummaryEdit";

export default function Modal() {
  const newForm = useNewThirteenthMonthForm();
  const editForm = useEditThirteenthMonthForm();
  const {
    openDialog,
    setOpenDialog,
    setOpenConfirmation,
    openConfirmation,
    openAlert,
    setOpenAlert,
    thirteenMonthData,
  } = useThirteenMonthStore();

  const onCloseDialog = () => setOpenDialog(ModalNames.Empty);

  return (
    <>
      <NewCutoff
        opened={openDialog === ModalNames.New}
        onClose={() => setOpenDialog(ModalNames.Empty)}
        newForm={newForm}
      />
      <SummaryNewThirteenthMonth
        opened={openConfirmation === ModalNames.RequestConfirmation}
        onClose={() => setOpenConfirmation(ModalNames.Empty)}
        newForm={newForm}
      />

      <SummaryEditThirteenMonth
        opened={openConfirmation === ModalNames.DetailsConfirmation}
        onClose={() => setOpenConfirmation(ModalNames.Empty)}
        editForm={editForm}
      />

      <SummaryPost
        opened={openConfirmation === ModalNames.PostConfirmation}
        onClose={() => setOpenConfirmation(ModalNames.Empty)}
      />

      <SummaryCancel
        opened={openConfirmation === ModalNames.CancelConfirmation}
        onClose={() => setOpenConfirmation(ModalNames.Empty)}
      />

      <ViewDetails opened={openDialog === ModalNames.View} onClose={onCloseDialog} editForm={editForm} />

      <Discard opened={openConfirmation === ModalNames.DiscardConfirmation} newForm={newForm} editForm={editForm} />

      <SuccessGenerate
        opened={openAlert === ModalNames.SubmitSuccess}
        onClose={() => setOpenAlert(ModalNames.Empty)}
        title="Successfully Generated!"
        message={
          <>
            13th month for{" "}
            <span className="font-semibold">
              {formatSameYear(thirteenMonthData.coverageDate.DateFrom, thirteenMonthData.coverageDate.DateTo)}{" "}
            </span>{" "}
            has been successfully generated. Would you like to download the{" "}
            <span className="font-semibold">Daily Schedule Report (Summary)</span>?
          </>
        }
      />

      <SuccessAlert
        opened={openAlert === ModalNames.CancelSuccess}
        onClose={() => setOpenAlert(ModalNames.Empty)}
        title="Successfully Cancelled"
        message={
          <>
            13th month for{" "}
            <span className="font-semibold">
              {formatSameYear(thirteenMonthData.coverageDate.DateFrom, thirteenMonthData.coverageDate.DateTo)}{" "}
            </span>{" "}
            has been successfully cancelled
          </>
        }
      />
    </>
  );
}
