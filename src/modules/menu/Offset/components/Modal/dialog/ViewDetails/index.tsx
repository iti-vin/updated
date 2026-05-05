/**
 * @version    HRDotNet(v.2.0.0)
 * @author     Hersvin Fred De La Cruz Labastida
 */

import { Stack } from "@mantine/core";
import { Panel } from "@shared/assets/types/Global";
import { useOffsetStore } from "../../../../store";
import { useEffect } from "react";
import { DateTimeUtils } from "@shared/utils/DateTimeUtils";
import ESSButton from "@shared/ui/Buttons";
import { AttachmentList, Modal, TabModal } from "@shared/components";
import { ModalNames, TabNames } from "@shared/assets/enums/Modal";
import { useSetTimer } from "@shared/utils/SetTimer";
import { OverviewTab } from "./components/OverviewTab";
import HistoryTab from "./components/HistoryTab";
import ErrorNotification from "@shared/components/error-toast";
import { useOFFViewDetailsById } from "@/modules/menu/Offset/api/query";
import { useOffsetContext } from "@/modules/menu/Offset/context";

interface ViewDetailsProps {
  panel: Panel;
  onHandleSingleEndorse?: () => void;
  onHandleSingleApprove?: () => void;
  initialTab?: string;
  opened?: boolean;
}

export default function ViewDetails({
  onHandleSingleEndorse,
  onHandleSingleApprove,
  panel,
  opened,
  initialTab = TabNames.Overview,
}: ViewDetailsProps) {
  const { ...props } = useOffsetStore();

  const onHandleSingleCancel = () => {
    props.setOpenDialog(ModalNames.Empty);
    props.setOpenConfirmation(ModalNames.SingleCancel);
  };

  const { data: viewDetailsItem, isFetching, refetch } = useOFFViewDetailsById(props.viewItems.filing.id, panel);

  useEffect(() => {
    if (viewDetailsItem) {
      props.setSingleItem(viewDetailsItem);
    }
  }, [isFetching]);

  const onHandleEditRequest = () => {
    props.setOpenDialog(ModalNames.Edit);
  };

  const handleFileClick = (filePath: string) => {
    props.setSelectedFile(filePath);
    props.setOpenDialog(ModalNames.Attachment);
  };

  const tabItems = [
    { value: TabNames.Overview, label: "Overview", component: <OverviewTab panel={panel} /> },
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
    { value: TabNames.History, label: "History", component: <HistoryTab /> },
  ];

  const { cutoff } = useOffsetContext();

  const isWithinCutOff = () => {
    const cutOffStart = DateTimeUtils.isoToDateDefault(cutoff?.dateRange.dateFrom!);
    const dateFiled = DateTimeUtils.isoToDateDefault(props.singleItem.filing.dateFiled?.toString()!);
    return dateFiled >= cutOffStart;
  };

  const rndrBtnContent = () => (
    <ESSButton
      panel={panel!}
      filingStatus={props.singleItem.filing.filingStatus.name}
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
  );

  const handleClose = () => {
    props.setViewDetailsOpenDialog("");
    props.setViewDetailsActiveTab("");
    props.setError("");
    props.setFiles("edit", []);
  };
  useSetTimer(() => props.setError(""), opened!);

  return (
    <Modal
      header={``}
      size="xl"
      opened={props.openDialog === ModalNames.View}
      onClose={handleClose}
      isLoading={isFetching}
      onLoading={refetch}
      footer={<Stack className="flex flex-row justify-center md:justify-between">{rndrBtnContent()}</Stack>}>
      <ErrorNotification message={"Alert"} errors={props.error} />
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
