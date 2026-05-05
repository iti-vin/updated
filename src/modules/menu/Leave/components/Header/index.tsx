/**
 * @version    HRDotNet(v.2.0.0)
 * @author     Hersvin Fred De La Cruz Labastida
 */

import Header from "@/layout/main/container/header";
import { IconFileDiff, IconUserEdit } from "@tabler/icons-react";
import useLeaveStore from "../../store/LeaveStore";
import { ModalNames } from "@shared/assets/enums/Modal";
import { PanelNavList } from "@shared/assets/types/Global";
import { useAuthGlobalStore } from "@shared/store/auth";

interface LeaveHeaderProps {
  panel: "FILINGS" | "REQUEST" | "REVIEWAL" | "APPROVAL" | "LEDGER";
}

interface ButtonsProps {
  normalBtn?: {
    label: string;
    icon?: React.ReactNode;
    onClick: () => void;
  };

  popoverBtn?: {
    label: string;
    icon: React.ReactNode;
    innerLabel?: string;
    fOnClick: () => void;
    sOnClick: () => void;
    disabled?: boolean;
  };
}

export default function LeaveHeader({ panel }: LeaveHeaderProps) {
  const { setOpenDialog, setOpenConfirmation, selectedRecords } = useLeaveStore();
  const rndrNormalBtn = (): ButtonsProps["normalBtn"] | undefined => {
    if (panel === "REQUEST") {
      return {
        label: "New Request",
        onClick: () => setOpenDialog(ModalNames.New),
      };
    } else if (panel === PanelNavList.Filings) {
      return {
        label: "File On Behalf",
        onClick: () => setOpenDialog(ModalNames.OnBehalf),
        icon: <IconUserEdit size={25} stroke={2} />,
      };
    } else return undefined;
  };

  const rndrPopoverBtn = (): ButtonsProps["popoverBtn"] | undefined => {
    const { jwt } = useAuthGlobalStore();
    if (panel === "REVIEWAL") {
      return {
        label: "Batch Process",
        icon: <IconFileDiff size={25} stroke={2} />,
        fOnClick: () => {
          selectedRecords.length >= 1 && setOpenConfirmation(ModalNames.BatchEndorse);
        },
        sOnClick: () => {
          selectedRecords.length >= 1 && setOpenConfirmation(ModalNames.BatchCancel);
        },
        innerLabel: "ENDORSE",
        disabled: selectedRecords.length === 0,
      };
    } else if (panel === PanelNavList.Approval || (PanelNavList.Filings && jwt?.CanApprove)) {
      return {
        label: "Batch Process",
        icon: <IconFileDiff size={25} stroke={2} />,
        fOnClick: () => {
          selectedRecords.length >= 1 && setOpenConfirmation(ModalNames.BatchApprove);
        },
        sOnClick: () => {
          selectedRecords.length >= 1 && setOpenConfirmation(ModalNames.BatchCancel);
        },
        innerLabel: "APPROVE",
        disabled: selectedRecords.length === 0,
      };
    } else return undefined;
  };

  return (
    <Header
      title="Leave"
      normalBtn={panel !== "REVIEWAL" ? rndrNormalBtn() : undefined}
      popoverBtn={panel !== "REQUEST" ? rndrPopoverBtn() : undefined}
    />
  );
}
