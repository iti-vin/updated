/**
 * @version    HRDotNet(v.2.0.0)
 * @author     Hersvin Fred De La Cruz Labastida
 */

import { ViewDetails, EditRequest, NewRequest, FileOnBehalf } from "./dialog";
import { BatchApprove, BatchCancel, BatchEndorse, CancelConfirmation } from "./confirmation";
import { Batch, Cancel, Success } from "./alert";
import { Panel } from "@shared/assets/types/Global";
import { useChangeOfScheduleStore } from "../../store";
import DiscardRequest from "./confirmation/DiscardRequest";
import { useEditRequestForm, useNewRequestFormCOS, useOnBehalfFormCOS } from "@shared/hooks/useForm/COS";
import SummaryRequestConfirmation from "./confirmation/SumaryRequestConfirmation";
import SummaryOnBehalfConfirmation from "./confirmation/SummaryOnBehalfConfirmation";
import { AbbreviatedMonthDateRange } from "@shared/utils/DateTimeUtils";
import { CosServices } from "../../services/api";
import { ModalNames, TabNames } from "@shared/assets/enums/Modal";
import { PdfModal } from "@shared/components";
import SummaryUpdateConfirmation from "./confirmation/SummaryUpdateConfirmation";
import SingleEndorse from "./confirmation/SingleEndorse";
import SingleApprove from "./confirmation/SingleApprove";
import { handleFormatName, handleNameSuffixEmployee } from "@shared/utils/sharedUtils";
import { useProfileQuery } from "@shared/api/lookups";

interface ModalProps {
  panel: Panel;
}

export default function index({ panel }: ModalProps) {
  const { ...props } = useChangeOfScheduleStore();
  const newForm = useNewRequestFormCOS();
  const editForm = useEditRequestForm();
  const onBehalfForm = useOnBehalfFormCOS();

  const dateFiled = props.viewItems.filing.dateFiled;
  const dateRange = `Change of Schedule: ${AbbreviatedMonthDateRange(dateFiled.dateFrom, dateFiled.dateTo)}`;
  const useMessage = (name: string, added: string) =>
    `The change of schedule request of ${name} has been successfully ${added}.`;

  const handleCloeBatchAlert = () => {
    props.setOpenAlert("");
    props.setSelectedRecords([]);
  };

  const { data: profile } = useProfileQuery();
  const employeeName = profile?.personalInformation.name;
  const formatName = handleFormatName(employeeName);

  return (
    <>
      {/* Dialogs */}
      <NewRequest form={newForm} />
      <SummaryOnBehalfConfirmation form={onBehalfForm} />
      <FileOnBehalf form={onBehalfForm} />
      <EditRequest key={props.singleItem.id} form={editForm} />
      <ViewDetails panel={panel} initialTab={props.viewDetailsActiveTab || TabNames.Overview} />
      <SingleEndorse opened={props.isOpenEndorse} />
      <SingleApprove opened={props.isOpenApprove} />
      <PdfModal
        header={dateRange}
        opened={props.openDialog === ModalNames.Attachment}
        onClose={() => props.setOpenDialog(ModalNames.View)}
        filePath={props.selectedFile}
        getFileUrl={CosServices.getAttachment}
      />
      {/* Confirmation */}
      <BatchEndorse opened={props.openConfirmation === ModalNames.EndorseConfirmation} />
      <BatchApprove opened={props.openConfirmation === ModalNames.ApproveConfirmation} />
      <BatchCancel opened={props.openConfirmation === ModalNames.CancelConfirmation} />
      <CancelConfirmation opened={props.openConfirmation === ModalNames.CancelSummaryConfirmation} panel={panel} />

      <SummaryRequestConfirmation form={newForm} />
      <SummaryUpdateConfirmation form={editForm} />
      {/* Alerts */}
      <Cancel
        opened={props.openAlert === ModalNames.SingleCancel}
        onClose={() => props.setOpenAlert("")}
        title="Successfully Cancelled"
        message={useMessage(handleNameSuffixEmployee(props.singleItem.name), "cancelled")}
      />
      <Success
        opened={props.openAlert === ModalNames.UpdateSuccess}
        title="Successfully Updated"
        message={useMessage(handleNameSuffixEmployee(props.singleItem.name), "updated")}
      />
      <Success
        opened={props.openAlert === ModalNames.SubmitSuccess}
        title="Successfully Submitted"
        message={useMessage(formatName, "submitted")}
      />
      <Success
        opened={props.isOpenAlertOnBehalf}
        title="Successfully Submitted"
        message={useMessage(handleNameSuffixEmployee(props.requestData.EmployeeName ?? ""), "submitted")}
      />
      <Success
        opened={props.openAlert === ModalNames.SingleApprove}
        title="Successfully Approved"
        message={useMessage(handleNameSuffixEmployee(props.singleItem.name), "approved")}
      />
      <Success
        opened={props.openAlert === ModalNames.SingleEndorse}
        title="Successfully Endorsed"
        message={useMessage(handleNameSuffixEmployee(props.singleItem.name), "endorsed")}
      />

      <Batch
        opened={props.openAlert === ModalNames.BatchApprove}
        onClose={handleCloeBatchAlert}
        type="Approved"
        count={props.batchCount}
        status={props.batchStatus}
        successFilings={props.success || undefined}
        failedFilings={props.warning || undefined}
      />

      <Batch
        opened={props.openAlert === ModalNames.BatchEndorse}
        onClose={handleCloeBatchAlert}
        type="Endorsed"
        count={props.batchCount}
        status={props.batchStatus}
        successFilings={props.success || undefined}
        failedFilings={props.warning || undefined}
      />

      <Batch
        opened={props.openAlert === ModalNames.BatchCancel}
        onClose={handleCloeBatchAlert}
        type="Cancelled"
        count={props.batchCount}
        status={props.batchStatus}
        successFilings={props.success || undefined}
        failedFilings={props.warning || undefined}
      />

      <DiscardRequest
        opened={props.openConfirmation === ModalNames.DiscardNew}
        newForm={newForm}
        onBehalfForm={onBehalfForm}
      />
      <DiscardRequest
        opened={props.openConfirmation === ModalNames.DiscardOnBehalf}
        newForm={newForm}
        onBehalfForm={onBehalfForm}
      />
    </>
  );
}
