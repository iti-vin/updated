import New from "./dialog/New/index";
import Edit from "./dialog/Edit/index";
import { useUserStore } from "../../store/store";
import { ModalNames } from "@shared/assets/enums/Modal";
import ViewDetails from "./dialog/ViewDetails";
import SummaryNew from "./confirmation/SummaryNew";
import SummaryEdit from "./confirmation/SummaryEdit";
import SuccessAlert from "./alert/Success";
import Discard from "./confirmation/Discard";
import { UserFormProvider } from "../../context";
import Resent from "./confirmation/Resent";

export default function Modal() {
  const { openDialog, setOpenDialog, setOpenConfirmation, openConfirmation, openAlert, setOpenAlert } = useUserStore();

  const onCloseDialog = () => setOpenDialog(ModalNames.Empty);

  return (
    <>
      <UserFormProvider>
        <New opened={openDialog === ModalNames.New} onClose={() => setOpenDialog(ModalNames.Empty)} />

        <SummaryNew
          opened={openConfirmation === ModalNames.RequestConfirmation}
          onClose={() => setOpenConfirmation(ModalNames.Empty)}
        />
        <SummaryEdit
          opened={openConfirmation === ModalNames.DetailsConfirmation}
          onClose={() => setOpenConfirmation(ModalNames.Empty)}
        />

        <Edit opened={openDialog === ModalNames.Edit} onClose={() => setOpenDialog(ModalNames.Empty)} />

        <Resent
          opened={openConfirmation === ModalNames.ResentConfirmation}
          onClose={() => setOpenConfirmation(ModalNames.Empty)}
        />

        <ViewDetails opened={openDialog === ModalNames.View} onClose={onCloseDialog} />

        <Discard opened={openConfirmation === ModalNames.DiscardConfirmation} />

        <SuccessAlert
          opened={openAlert === ModalNames.SubmitSuccess}
          onClose={() => setOpenAlert(ModalNames.Empty)}
          title="Successfully Saved"
          message="The user  has been successfully saved."
        />

        <SuccessAlert
          opened={openAlert === ModalNames.UpdateSuccess}
          onClose={() => setOpenAlert(ModalNames.Empty)}
          title="Successfully Saved"
          message="The user  has been successfully updated."
        />

        <SuccessAlert
          opened={openAlert === ModalNames.ResentSuccess}
          onClose={() => setOpenAlert(ModalNames.Empty)}
          title="Successfully Resent"
          message={"The email has been successfully resent"}
        />
      </UserFormProvider>
    </>
  );
}
