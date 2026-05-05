import { useDashboardStore } from "../../store";
import { useNewRequestLeaveForm } from "@shared/hooks/useForm/LV";
import { ModalNames } from "@shared/assets/enums/Modal";
import { DiscardConfirmation } from "./confirmation/DiscardConfirmation";
import SummaryLeaveConfirmation from "./confirmation/SummaryLeaveConfirmation";
import SuccessAlert from "./alert/SuccessAlert";
import { NewLeaveModal } from "./dialog/NewLeaveModal";
import { NewCTOModal } from "./dialog/NewCTOModal";
import { useNewRequestCTOForm } from "@shared/hooks/useForm/CTO";
import { useProfileQuery } from "@shared/api/lookups";
import { handleFormatName } from "@shared/utils/sharedUtils";
import CutOffPeriodModal from "./dialog/CutOffPeriodModal";
import { MODAL_TYPE } from "../../constants";
import useLeaveStore from "@/modules/menu/Leave/store/LeaveStore";
import SummaryCTOConfirmation from "./confirmation/SummaryCTOConfirmation";

export default function Modal() {
  const { ...store } = useDashboardStore();
  const { ...leaveStore } = useLeaveStore();
  const { data: profile } = useProfileQuery();
  const employeeName = profile?.personalInformation.name;
  const formatName = handleFormatName(employeeName);

  const leaveForm = useNewRequestLeaveForm();
  const ctoForm = useNewRequestCTOForm();

  const onCloseAlert = () => {
    store.setOpenAlert(ModalNames.Empty);
    leaveStore.setFiles("new", []);
  };

  const useMessage = (name: string, added: string, module: string) =>
    `The ${module} request of ${name} has been successfully ${added}.`;

  return (
    <>
      <NewLeaveModal
        opened={store.openDialog === ModalNames.NewLeave}
        onClose={() => store.setOpenDialog(ModalNames.Empty)}
        newForm={leaveForm}
      />

      <DiscardConfirmation
        opened={store.openConfirmation === ModalNames.DiscardLeave}
        onHandleDiscard={() => {
          store.setOpenConfirmation(ModalNames.Empty);
          store.setOpenDialog(ModalNames.Empty);
        }}
        leaveForm={leaveForm}
      />

      <SummaryLeaveConfirmation opened={store.openConfirmation === ModalNames.NewLeave} newForm={leaveForm} />

      <SuccessAlert
        opened={store.openAlert === ModalNames.NewLeave}
        onClose={onCloseAlert}
        title="Successfully Submitted"
        message={useMessage(formatName, "submitted", "leave")}
      />

      <NewCTOModal newForm={ctoForm} />

      <SummaryCTOConfirmation opened={store.openConfirmation === ModalNames.NewCTO} newForm={ctoForm} />

      <DiscardConfirmation
        opened={store.openConfirmation === ModalNames.DiscardCTO}
        onHandleDiscard={() => {
          ctoForm.reset();
          store.setOpenConfirmation(ModalNames.Empty);
          store.setOpenDialog(ModalNames.Empty);
        }}
        ctoForm={ctoForm}
      />

      <SuccessAlert
        opened={store.openAlert === ModalNames.NewCTO}
        onClose={onCloseAlert}
        title="Successfully Submitted"
        message={useMessage(formatName, "submitted", "CTO")}
      />

      <CutOffPeriodModal
        opened={store.openDialog === MODAL_TYPE.CUTTOFF}
        onClose={() => store.setOpenDialog(ModalNames.Empty)}
      />
    </>
  );
}
