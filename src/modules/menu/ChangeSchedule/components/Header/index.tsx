/**
 * @version    HRDotNet(v.2.0.0)
 * @author     Hersvin Fred De La Cruz Labastida
 */

import { IconFileDiff, IconUserEdit } from "@tabler/icons-react";
import { Panel, PanelNavList } from "@shared/assets/types/Global";
import Header from "@/layout/main/container/header";
import { HeaderButtonProps } from "@shared/assets/types/Component";
import { useChangeOfScheduleStore } from "../../store";
import { useAuthGlobalStore } from "@shared/store/auth";
import { ModalNames } from "@shared/assets/enums/Modal";

interface Props {
  panel: Panel;
}

export default function index({ panel }: Props) {
  const { selectedRecords, setOpenDialog, setOpenConfirmation, ...store } = useChangeOfScheduleStore();

  const handleOpenDialog = (dialogName: ModalNames) => {
    setOpenDialog(dialogName);
    store.setIsRestDayChecked(false);
  };

  const rndrNormalBtn = (): HeaderButtonProps["normalBtn"] | undefined => {
    if (panel === PanelNavList.Request) {
      return {
        label: "New Request",
        onClick: () => {
          handleOpenDialog(ModalNames.New);
        },
      };
    } else if (panel === PanelNavList.Filings) {
      return {
        label: "File on Behalf",
        onClick: () => {
          handleOpenDialog(ModalNames.OnBehalf);
        },
        icon: <IconUserEdit size={20} stroke={2} />,
      };
    } else return undefined;
  };

  const rndrPopOverBtn = (): HeaderButtonProps["popoverBtn"] | undefined => {
    const isDisabled = selectedRecords.length === 0;
    const { jwt } = useAuthGlobalStore();
    if (panel === PanelNavList.Reviewal) {
      return {
        label: "Batch Process",
        icon: <IconFileDiff size={25} stroke={2} />,

        disabled: selectedRecords.length === 0,
        fOnClick: () => !isDisabled && setOpenConfirmation(ModalNames.EndorseConfirmation),
        sOnClick: () => !isDisabled && setOpenConfirmation(ModalNames.CancelConfirmation),
        innerLabel: "ENDORSE",
      };
    } else if (panel === PanelNavList.Approval || (PanelNavList.Filings && jwt?.CanApprove)) {
      return {
        label: "Batch Process",
        icon: <IconFileDiff size={25} stroke={2} />,
        disabled: selectedRecords.length === 0,
        fOnClick: () => !isDisabled && setOpenConfirmation(ModalNames.ApproveConfirmation),
        sOnClick: () => !isDisabled && setOpenConfirmation(ModalNames.CancelConfirmation),

        innerLabel: "APPROVE",
      };
    } else return undefined;
  };

  return (
    <Header
      title="Change of Schedule"
      normalBtn={panel !== PanelNavList.Reviewal ? rndrNormalBtn() : undefined}
      popoverBtn={panel !== PanelNavList.Request ? rndrPopOverBtn() : undefined}
    />
  );
}
