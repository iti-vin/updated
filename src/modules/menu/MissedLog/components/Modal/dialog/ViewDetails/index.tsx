import { useEffect } from "react";
import { AttachmentList, Modal, TabModal } from "@shared/components";
import ESSButton from "@shared/ui/Buttons";
import { DateTimeUtils } from "@shared/utils/DateTimeUtils";
import { useMissedLogStore } from "../../../../store/main";
import { useMLViewDetailsById } from "@/modules/menu/MissedLog/api/query";
import { ModalNames, TabNames } from "@shared/assets/enums/Modal";
import { queryClient } from "@/services/client";
import OverView from "./components/Overview";
import History from "./components/History";
import ErrorNotification from "@shared/components/error-toast";
import { useCurrentCutoff } from "@shared/api/lookups";
import { MissedLogItemsInitialValue } from "@/modules/menu/MissedLog/models/response";

interface ViewDetailsProps {
  panel?: "FILINGS" | "REQUEST" | "REVIEWAL" | "APPROVAL";
  initialTab?: string;
  onHandleSingleEndorse?: () => void;
  onHandleSingleApprove?: () => void;
  opened: boolean;
}

export default function ViewDetails({
  opened,
  onHandleSingleEndorse,
  onHandleSingleApprove,
  panel,
  initialTab = TabNames.Overview,
}: ViewDetailsProps) {
  const {
    viewItems,
    singleItem,
    setOpenDialog,
    setOpenConfirmation,
    setSingleItem,
    setViewDetailsOpenDialog,
    viewDetailsActiveTab,
    setViewDetailsActiveTab,
    setSelectedFile,
    error,
    setError,
  } = useMissedLogStore();

  const onHandleSingleCancel = () => {
    setOpenDialog(ModalNames.Empty);
    setOpenConfirmation(ModalNames.SingleCancel);
    setError("");
  };

  const { data: viewDetailsItem, isFetching, refetch } = useMLViewDetailsById(viewItems.filing.id, panel);

  useEffect(() => {
    if (viewDetailsItem) {
      setSingleItem(viewDetailsItem);
    }
  }, [isFetching]);

  useEffect(() => {
    if (opened && !viewDetailsActiveTab) {
      setViewDetailsActiveTab(TabNames.Overview);
    }
  }, [opened, viewDetailsActiveTab, setViewDetailsActiveTab]);

  useEffect(() => {
    if (!opened) {
      setViewDetailsActiveTab("");
    }
  }, [opened, setViewDetailsActiveTab]);

  const handleFileClick = (filePath: string) => {
    setSelectedFile(filePath);
    setOpenDialog(ModalNames.Attachment);
  };

  const tabItems = [
    { value: "overview", label: "Overview", component: <OverView panel={panel!} /> },
    {
      value: "attachment",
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
    { value: "history", label: "History", component: <History /> },
  ];

  const onHandleEditRequest = () => {
    setOpenDialog(ModalNames.Edit);
  };

  const onHandleClose = () => {
    queryClient.invalidateQueries({ queryKey: ["missedLog", "details"] });
    setViewDetailsOpenDialog("");
    setError("");
    setSingleItem(MissedLogItemsInitialValue);
  };

  const { data: cutOff } = useCurrentCutoff();

  const isWithinCutOff = () => {
    const cutOffStart = DateTimeUtils.isoToDateDefault(cutOff?.dateRange.dateFrom!);
    const cutOffEnd = DateTimeUtils.isoToDateDefault(cutOff?.datePayoutSchedule!);
    const dateFiled = DateTimeUtils.isoToDateDefault(singleItem.filing.dateFiled?.toString()!);

    return dateFiled >= cutOffStart && dateFiled <= cutOffEnd;
  };

  const rndrBtnContent = () => (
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
  );

  return (
    <Modal
      header={""}
      size="xl"
      opened={opened}
      onClose={onHandleClose}
      isLoading={isFetching}
      onLoading={refetch}
      footer={rndrBtnContent()}>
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
