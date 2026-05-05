/**
 * @version    HRDotNet(v.2.0.0)
 * @author     Hersvin Fred De La Cruz Labastida
 */

import { useEffect } from "react";
import { Panel } from "@shared/assets/types/Global";
import ESSButton from "@shared/ui/Buttons";
import { AttachmentList, Modal, TabModal } from "@shared/components";
import { useChangeOfScheduleStore } from "../../../../store";
import { DateTimeUtils } from "@shared/utils/DateTimeUtils";
import { ModalNames, TabNames } from "@shared/assets/enums/Modal";
import { History, Overview } from "./components";
import { useCosViewDetailsByIdQuery } from "@/modules/menu/ChangeSchedule/api/query";
import ErrorNotification from "@shared/components/error-toast";
import { useChangeOfScheduleContext } from "@/modules/menu/ChangeSchedule/context";

interface ViewDetailsProps {
  panel: Panel;
  initialTab?: string;
}

export default function ViewDetails({ panel, initialTab = TabNames.Overview }: ViewDetailsProps) {
  const { ...props } = useChangeOfScheduleStore();

  const onHandleSingleCancel = () => {
    props.setOpenDialog("");
    props.setOpenConfirmation(ModalNames.CancelSummaryConfirmation);
  };

  const onHandleEditRequest = () => {
    props.setOpenDialog(ModalNames.Edit);
  };

  const handleSingleEndorse = () => {
    props.setOpenDialog("");
    props.setOpenEndorse(true);
  };

  const onHandleSingleApprove = () => {
    props.setOpenDialog("");
    props.setOpenApprove(true);
  };

  const { cutoff } = useChangeOfScheduleContext();

  const isWithinCutOff = () => {
    const cutOffStart = DateTimeUtils.isoToDateDefault(cutoff?.dateRange.dateFrom!);
    const dateFiledStart = DateTimeUtils.isoToDateDefault(props.singleItem.filing.dateFiled.dateFrom!);
    return dateFiledStart >= cutOffStart;
  };

  const filing = props.viewItems.filing;
  const rndrBtnContent = () => (
    <ESSButton
      panel={panel}
      filingStatus={filing.filingStatus.name}
      onHandleSingleCancel={onHandleSingleCancel}
      onHandleEditRequest={onHandleEditRequest}
      onHandleSingleEndorse={handleSingleEndorse}
      onHandleSingleApprove={onHandleSingleApprove}
      hide={{
        cancel: false,
        approve: !isWithinCutOff(),
        endorse: !isWithinCutOff(),
        edit: !isWithinCutOff(),
      }}
    />
  );

  const { data: viewDetailsItem, isFetching, refetch } = useCosViewDetailsByIdQuery(filing.id, panel);

  useEffect(() => {
    if (viewDetailsItem) {
      props.setSingleItem(viewDetailsItem);
      props.setIsRestDayChecked(viewDetailsItem.filing.requested.isRestDay!);
    }
  }, [viewDetailsItem]);

  const handleFileClick = (filePath: string) => {
    props.setSelectedFile(filePath);
    props.setOpenDialog(ModalNames.Attachment);
  };

  const handleClose = () => {
    props.setViewDetailsOpenDialog("");
    props.setViewDetailsActiveTab("");
    props.setIsRestDayChecked(false);
    props.clearFiles("edit");
    props.setError("");
  };

  const TabItems = [
    { value: TabNames.Overview, label: "Overview", component: <Overview /> },
    {
      value: TabNames.Attachment,
      label: "Attachment",
      component: (
        <AttachmentList
          fileAttachment={filing.fileAttachment}
          onClick={handleFileClick}
          label="Attachment"
          panel={panel}
          fileStatus={props.viewItems.filing.filingStatus.name}
        />
      ),
    },
    { value: TabNames.History, label: "History", component: <History /> },
  ];

  return (
    <Modal
      size="xl"
      opened={props.openDialog === ModalNames.View}
      onClose={handleClose}
      onLoading={refetch}
      isLoading={isFetching}
      header=""
      footer={rndrBtnContent()}>
      <ErrorNotification message="Alert" errors={props.error} />

      <TabModal
        tabs={TabItems}
        value={props.viewDetailsActiveTab || initialTab}
        onChange={(tab) => {
          if (tab) props.setViewDetailsActiveTab(tab);
        }}
      />
    </Modal>
  );
}
