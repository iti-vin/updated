/**
 * @version    HRDotNet(v.2.0.0)
 * @author     Hersvin Fred De La Cruz Labastida
 */

import { ModalProps } from "@shared/assets/types/Modal";
import { Panel } from "@shared/assets/types/Global";
import { AttachmentList, Modal, TabModal } from "@shared/components";
import { useCTOStore } from "@/modules/menu/CompensatoryTimeOff/store";
import ESSButton from "@shared/ui/Buttons";
import { DateTimeUtils } from "@shared/utils/DateTimeUtils";
import { ModalNames, TabNames } from "@shared/assets/enums/Modal";
import Overview from "./components/Overview";
import History from "./components/History";
import { useEffect } from "react";
import { useCTOViewDetailsById } from "@/modules/menu/CompensatoryTimeOff/api/query";
import ErrorNotification from "@shared/components/error-toast";
import { useSetTimer } from "@shared/utils/SetTimer";
import { useCTOContext } from "@/modules/menu/CompensatoryTimeOff/context";
import { CTOItemsValues } from "@/modules/menu/CompensatoryTimeOff/models/response";
import { queryClient } from "@/services/client";

interface ViewDetailsProps extends ModalProps {
  panel?: Panel;
  onHandleSingleEndorse?: () => void;
  onHandleSingleApprove?: () => void;
  initialTab?: string;
}

export default function ViewDetails({
  opened,
  onClose,
  onHandleSingleEndorse,
  onHandleSingleApprove,
  panel,
  initialTab = TabNames.Overview,
}: ViewDetailsProps) {
  const { singleItem, ...props } = useCTOStore();

  const onHandleSingleCancel = () => {
    props.setViewDetailsOpenDialog("");
    props.setViewDetailsActiveTab("");
    props.setOpenConfirmation(ModalNames.SingleCancel);
    props.setFiles("edit", []);
    props.setReason("");
  };

  const onHandleEditRequest = () => {
    props.setTrigger(true);
    props.setOpenDialog(ModalNames.Edit);
    queryClient.invalidateQueries({ queryKey: ["cto", "details"] });
    props.setFiles("edit", []);
  };

  const { data: viewDetailsItem, isFetching, refetch } = useCTOViewDetailsById(props.viewItems.filing.id, panel!);

  useEffect(() => {
    if (viewDetailsItem) {
      props.setSingleItem(viewDetailsItem);
    }
  }, [isFetching]);

  const handleFileClick = (filePath: string) => {
    props.setSelectedFile(filePath);
    props.setOpenDialog(ModalNames.Attachment);
  };

  const { cutoff } = useCTOContext();

  useEffect(() => {
    queryClient.invalidateQueries({ queryKey: ["cto", "details"] });
  }, [singleItem.filing.id, props.viewTrigger]);

  const isWithinCutOff = () => {
    const cutOffStart = DateTimeUtils.isoToDateDefault(cutoff?.dateRange.dateFrom!);
    const dateFiledStart = DateTimeUtils.isoToDateDefault(singleItem.filing.dateFiled.dateFrom!);
    return dateFiledStart >= cutOffStart;
  };

  const tabItems = [
    { value: TabNames.Overview, label: "Overview", component: <Overview panel={panel!} /> },
    {
      value: TabNames.Attachment,
      label: "Attachment",
      component: (
        <AttachmentList
          fileAttachment={props.viewItems.filing.fileAttachment}
          onClick={handleFileClick}
          label="Attachment"
          panel={panel!}
          fileStatus={props.viewItems.filing.filingStatus.name}
        />
      ),
    },
    { value: TabNames.History, label: "History", component: <History /> },
  ];

  useSetTimer(() => props.setError(""), opened);

  const onHandleClose = () => {
    onClose();
    props.clearFiles("edit");
    props.setError("");
    props.setSingleItem(CTOItemsValues);
    props.setFiles("edit", []);
  };

  return (
    <Modal
      header={``}
      size="xl"
      opened={opened}
      onClose={onHandleClose}
      isLoading={isFetching}
      onLoading={refetch}
      footer={
        <ESSButton
          panel={panel!}
          filingStatus={singleItem.filing.filingStatus.name}
          onHandleSingleCancel={onHandleSingleCancel}
          onHandleEditRequest={onHandleEditRequest}
          onHandleSingleEndorse={onHandleSingleEndorse}
          onHandleSingleApprove={onHandleSingleApprove}
          hide={{
            cancel: false,
            approve: !isWithinCutOff(),
            endorse: !isWithinCutOff(),
            edit: !isWithinCutOff(),
          }}
        />
      }>
      <ErrorNotification message="Alert" errors={props.error} />
      <TabModal
        tabs={tabItems}
        value={props.viewDetailsActiveTab || initialTab}
        onChange={(tab) => {
          if (tab) props.setViewDetailsActiveTab(tab);
        }}
      />
    </Modal>
  );
}
