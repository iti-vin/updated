import { MODAL_TYPE_KEY } from "../../constant";
import { useAccountSettingStore } from "../../store/indes";
import Success from "./Alert/Success";
import ChangeProfile from "./dialog/ChangeProfile";

export default function Modal() {
  const { openAlert, setOpenAlert, openDialog, setOpenDialog } = useAccountSettingStore();

  return (
    <>
      <Success
        opened={openAlert === MODAL_TYPE_KEY.SUCCESS}
        onClose={() => setOpenAlert("")}
        title="Successfully Update"
        message="Your account password has been successfully changed. Records have been updated"
      />
      <ChangeProfile opened={openDialog === MODAL_TYPE_KEY.CHANGE_PROFILE} onClose={() => setOpenDialog("")} />
      <Success
        opened={openAlert === MODAL_TYPE_KEY.UPLOAD_SUCCESS}
        onClose={() => setOpenAlert("")}
        title="Successfully Update Profile Photo"
        message="Your proifile picture has been successfully changed. Records have been updated"
      />
    </>
  );
}
