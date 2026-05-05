import New from "./dialog/New";
import { useUserGroupStore } from "../../store/store";
import { ModalNames } from "@shared/assets/enums/Modal";
import ViewDetails from "./dialog/ViewDetails/index";
import SummaryNew from "./confirmation/SummaryNew";
import SummaryEdit from "./confirmation/SummaryEdit";
import SuccessAlert from "./alert/Success";
import Discard from "./confirmation/Discard";
import { useEditUserGroupForm, useNewUserGroupForm } from "@shared/hooks/useForm/UserGroup";

export default function Modal() {
  const newForm = useNewUserGroupForm();
  const editForm = useEditUserGroupForm();

  const { openDialog, setOpenDialog, setOpenConfirmation, openConfirmation, openAlert, setOpenAlert, userGroupData } =
    useUserGroupStore();

  const onCloseDialog = () => setOpenDialog(ModalNames.Empty);

  return (
    <>
      <New opened={openDialog === ModalNames.New} onClose={() => setOpenDialog(ModalNames.Empty)} newForm={newForm} />

      <SummaryNew
        opened={openConfirmation === ModalNames.RequestConfirmation}
        onClose={() => setOpenConfirmation(ModalNames.Empty)}
        newForm={newForm}
      />
      <SummaryEdit
        opened={openConfirmation === ModalNames.DetailsConfirmation}
        onClose={() => setOpenConfirmation(ModalNames.Empty)}
        editForm={editForm}
      />

      <Discard opened={openConfirmation === ModalNames.DiscardConfirmation} editForm={editForm} newForm={newForm} />

      <ViewDetails opened={openDialog === ModalNames.View} onClose={onCloseDialog} editForm={editForm} />

      <SuccessAlert
        opened={openAlert === ModalNames.SubmitSuccess}
        onClose={() => setOpenAlert(ModalNames.Empty)}
        title="Successfully Saved"
        message="The user group  has been successfully saved."
      />

      <SuccessAlert
        opened={openAlert === ModalNames.UpdateSuccess}
        onClose={() => setOpenAlert(ModalNames.Empty)}
        title="Successfully Saved"
        message={
          <>
            All changes made to the <span className="font-bold">{userGroupData.userGroupName}</span> user group has been
            successfully saved.
          </>
        }
      />
    </>
  );
}
