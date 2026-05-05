/**
 * @version    HRDotNet(v.2.0.0)
 * @author     Hersvin Fred De La Cruz Labastida
 */

//--- Tabler Icons Modules
import { IconFileDiff, IconUserEdit } from "@tabler/icons-react";
//--- Shared Modules
import { PanelNavList } from "@shared/assets/types/Global";
//--- Container Layout
import Header from "@/layout/main/container/header";
import { useOvertimeStore } from "../../store";
import { HeaderButtonProps } from "../../assets/types";
import { useAuthGlobalStore } from "@shared/store/auth";
import { ModalNames } from "@shared/assets/enums/Modal";

interface MissedLogHeaderI {
  panel: "FILINGS" | "REQUEST" | "REVIEWAL" | "APPROVAL" | "LEDGER";
}

export default function index({ panel }: MissedLogHeaderI) {
  const { selectedRecords, setOpenDialog, setOpenConfirmation } = useOvertimeStore();

  // Single Usage Button On Header
  const rndrNormalBtn = (): HeaderButtonProps["normalBtn"] | undefined => {
    if (panel === PanelNavList.Request) {
      return {
        label: "New Request",
        onClick: () => setOpenDialog(ModalNames.New),
      };
    } else if (panel === PanelNavList.Filings) {
      return {
        label: "File on Behalf",
        onClick: () => setOpenDialog(ModalNames.OnBehalf),
        icon: <IconUserEdit size={25} stroke={2} />,
      };
    } else return undefined;
  };

  // Popover Option Button on Header
  const rndrPopOverBtn = (): HeaderButtonProps["popoverBtn"] | undefined => {
    const { jwt } = useAuthGlobalStore();
    if (panel === PanelNavList.Reviewal) {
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
      title="Overtime"
      normalBtn={panel !== PanelNavList.Reviewal ? rndrNormalBtn() : undefined}
      popoverBtn={panel !== PanelNavList.Request ? rndrPopOverBtn() : undefined}
    />
  );
}
