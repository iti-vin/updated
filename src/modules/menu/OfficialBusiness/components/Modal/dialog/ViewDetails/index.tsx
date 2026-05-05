/**
 * @version    HRDotNet(v.2.0.0)
 * @author     Hersvin Fred De La Cruz Labastida
 */

import ESSButton from "@shared/ui/Buttons";
import { AttachmentList, Modal, TabModal } from "@shared/components";
import { Panel } from "@shared/assets/types/Global";
import { ModalNames, TabNames } from "@shared/assets/enums/Modal";
import { DateTimeUtils } from "@shared/utils/DateTimeUtils";
import { useOBViewDetailsById } from "@/modules/menu/OfficialBusiness/api/query";
import { useOfficialBusinessStore } from "../../../../store";
import Overview from "./components/Overview";
import History from "./components/History";
import ErrorNotification from "@shared/components/error-toast";
import { useGlobalStore } from "@shared/store";
import { useEditRequestOBForm } from "@shared/hooks/useForm/OB";
import { useOfficialBusinessContext } from "@/modules/menu/OfficialBusiness/context";
import { useLocationListStore } from "@shared/modules/store/LocationStore";
import { FileName } from "@/modules/menu/OfficialBusiness/constant";

interface Props {
  panel?: Panel;
  onHandleSingleEndorse?: () => void;
  onHandleSingleApprove?: () => void;
  initialTab?: string;
  opened?: boolean;
}

export default function ViewDetails({
  onHandleSingleEndorse,
  onHandleSingleApprove,
  panel,
  initialTab = TabNames.Overview,
}: Props) {
  const { ...props } = useOfficialBusinessStore();

  const onHandleSingleCancel = () => {
    props.setOpenDialog(ModalNames.Empty);
    props.setOpenConfirmation(ModalNames.SingleCancel);
  };

  const { isFetching, refetch } = useOBViewDetailsById(props.viewItems.filing.id, panel);

  const { setTwoDate } = useGlobalStore();

  const editForm = useEditRequestOBForm();

  const onHandleEditRequest = () => {
    const filing = props.viewItems.filing;

    editForm.setValues({
      DateFrom: filing.dateRange?.dateFrom ?? "",
      DateTo: filing.dateRange?.dateTo ?? "",
      TimeIn: filing.timeRange?.timeIn?.slice(0, 5) ?? "",
      TimeOut: filing.timeRange?.timeOut?.slice(0, 5) ?? "",
      Reason: filing.reason ?? "",
      Location: filing.location?.name ?? "",
      LocationId: filing.location?.id ?? 0,
    });

    setTwoDate([filing.dateRange.dateFrom, filing.dateRange.dateTo]);

    props.setOpenDialog(ModalNames.Edit);
  };

  const { setSelectedRecords } = useLocationListStore();
  const handleClose = () => {
    props.setViewDetailsOpenDialog("");
    props.setViewDetailsActiveTab("");

    props.setOBPeriod([null, null]);
    props.setError("");
    // props.setBranches([]);
    props.setFiles(FileName.Edit, []);
    setSelectedRecords([]);
  };

  const isWithinCutOff = () => {
    const cutOffStart = DateTimeUtils.isoToDateDefault(cutOffPeriod[0]?.toString()!);
    const cutOffEnd = DateTimeUtils.isoToDateDefault(cutOffPeriod[1]?.toString()!);
    const dateFiledStart = DateTimeUtils.isoToDateDefault(props.singleItem.filing.dateRange.dateFrom!);
    const dateFiledEnd = DateTimeUtils.isoToDateDefault(props.singleItem.filing.dateRange.dateTo!);
    return dateFiledStart >= cutOffStart && dateFiledEnd <= cutOffEnd;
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

  const handleFileClick = (filePath: string) => {
    props.setSelectedFile(filePath);
    props.setOpenDialog(ModalNames.Attachment);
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

  const { cutOffPeriod } = useOfficialBusinessContext();

  return (
    <Modal
      size="xl"
      header={""}
      opened={props.openDialog === ModalNames.View}
      onClose={handleClose}
      isLoading={isFetching}
      onLoading={refetch}
      footer={rndrBtnContent()}>
      <ErrorNotification errors={props.error} />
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
