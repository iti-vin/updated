import useLeaveStore from "../../../../../store/LeaveStore";
import { Panel } from "@shared/assets/types/Global";
import ESSButton from "@shared/ui/Buttons";
import { ModalProps } from "@shared/assets/types/Modal";
import { ModalNames, TabNames } from "@shared/assets/enums/Modal";
import { useLVViewDetailsById } from "../../../../../hooks/useFilings";
import { useEffect } from "react";
import { AttachmentList, Modal, TabModal } from "@shared/components";
import { DateTimeUtils } from "@shared/utils/DateTimeUtils";
import { queryClient } from "@/services/client";
import { OverviewTab } from "./components/OverviewTab";
import HistoryTab from "./components/HistoryTab";
import { useLeaveContext } from "@/modules/menu/Leave/context";
import ErrorNotification from "@shared/components/error-toast";
import { LeaveItemsValues } from "@/modules/menu/Leave/assets/Values";

interface ViewDetailsProps extends ModalProps {
  panel?: Panel;
  initialTab?: string;
  onHandleSingleEndorse?: () => void;
  onHandleSingleApprove?: () => void;
}

export default function ViewDetails({
  panel,
  opened,
  onClose,
  onHandleSingleEndorse,
  onHandleSingleApprove,
  initialTab = TabNames.Overview,
}: ViewDetailsProps) {
  const {
    error,
    setOpenDialog,
    viewItems,
    setOpenConfirmation,
    setSingleItem,
    singleItem,
    viewDetailsActiveTab,
    setViewDetailsActiveTab,
    setSelectedFile,
    setFiles,
    setError,
    setTriggerRender,
  } = useLeaveStore();

  const { data: viewDetailsItem, isFetching, refetch } = useLVViewDetailsById(viewItems.filing.id, panel!);

  const onHandleSingleCancel = () => {
    setOpenDialog(ModalNames.Empty);
    setOpenConfirmation(ModalNames.SingleCancel);
  };

  const onHandleEditRequest = () => {
    setTriggerRender(true);
    setOpenDialog(ModalNames.Edit);
  };

  useEffect(() => {
    if (viewDetailsItem) {
      setSingleItem(viewDetailsItem);
      setFiles("edit", []);
    }
  }, [isFetching]);

  const onHandleClose = () => {
    queryClient.invalidateQueries({ queryKey: ["leave", "details"] });
    onClose();
    setError("");
    setSingleItem(LeaveItemsValues);
  };

  const handleFileClick = (filePath: string) => {
    setSelectedFile(filePath);
    setOpenDialog(ModalNames.Attachment);
  };

  const tabItems = [
    { value: TabNames.Overview, label: "Overview", component: <OverviewTab panel={panel!} /> },
    {
      value: TabNames.Attachment,
      label: "Attachment",
      component: (
        <AttachmentList
          fileAttachment={viewItems.filing.fileAttachment}
          onClick={handleFileClick}
          label="Attachment"
          panel={panel!}
          fileStatus={viewItems.filing.filingStatus.name}
        />
      ),
    },
    { value: TabNames.History, label: "History", component: <HistoryTab /> },
  ];

  const { cutoff } = useLeaveContext();

  const isWithinCutOff = () => {
    const cutOffStart = DateTimeUtils.isoToDateDefault(cutoff?.dateRange.dateFrom!);
    const dateFiledStart = DateTimeUtils.isoToDateDefault(singleItem.filing.dateFiled.dateFrom!);
    return dateFiledStart >= cutOffStart;
  };

  return (
    <Modal
      header={""}
      opened={opened}
      onClose={onHandleClose}
      isLoading={isFetching}
      onLoading={refetch}
      size="xl"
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
      <ErrorNotification message={"Alert"} errors={error} />
      <TabModal
        tabs={tabItems}
        value={viewDetailsActiveTab || initialTab}
        onChange={(tab) => {
          if (tab) setViewDetailsActiveTab(tab);
        }}
      />
    </Modal>
  );
}
