/**
 * @version    HRDotNet(v.2.0.0)
 * @author     Hersvin Fred De La Cruz Labastida
 */

import { Fragment } from "react";

// Modals
import { Batch, Cancel, Success } from "./alert";
import { ViewDetails, EditRequest, NewFilings } from "./dialog";
import {
  BatchApprove,
  BatchCancel,
  BatchEndorse,
  SingleCancel,
  SummaryRequest,
  DiscardRequest,
  SummaryDetails,
  SummaryOnBehalf,
  SingleApprove,
  SingleEndorse,
} from "./confirmation";
import { useCTOStore } from "../../store";
import { Panel } from "@shared/assets/types/Global";
import { ModalNames, TabNames } from "@shared/assets/enums/Modal";
import { useEditRequestCTOForm, useFilingOnBehalfForm, useNewRequestCTOForm } from "@shared/hooks/useForm/CTO";
import { NewRequest } from "./dialog/NewRequest";
import { PdfModal } from "@shared/components";
import { AbbreviatedMonthDateRange } from "@shared/utils/DateTimeUtils";
import { CTOServices } from "../../services/api";
import { useProfileQuery } from "@shared/api/lookups";
import { handleFormatName, handleNameSuffixEmployee } from "@shared/utils/sharedUtils";

interface Props {
  panel?: Panel;
  onHandleSingleEndorse?: () => void;
  onHandleSingleApprove?: () => void;
}

export default function index({ panel, onHandleSingleEndorse, onHandleSingleApprove }: Props) {
  const { ...props } = useCTOStore();

  const newRequestForm = useNewRequestCTOForm();
  const filingOnBehalfForm = useFilingOnBehalfForm();
  const editRequestForm = useEditRequestCTOForm();

  const { data: profile } = useProfileQuery();

  const employeeName = profile?.personalInformation.name;
  const formatName = handleFormatName(employeeName);

  const useMessage = (name: string, added: string) => `The CTO request of ${name} has been successfully ${added}.`;

  const onCloseAlert = () => {
    props.setOpenAlert(ModalNames.Empty);
    props.setSelectedRecords([]);
    props.setTrigger(false);
    props.setViewTrigger(false);
    props.setFiles("edit", []);
    props.setEmployee({ id: 0, name: "" });
  };

  const onCloseDialog = () => {
    props.setOpenDialog(ModalNames.Empty);
    props.setViewDetailsActiveTab("");
  };

  const onHandleCloseToViewDetails = () => {
    props.setTrigger(false);
    props.setViewTrigger(false);
    props.setOpenAlert(ModalNames.Empty);
  };

  return (
    <Fragment>
      {/* New Request Modal */}
      <NewRequest opened={props.openDialog === ModalNames.New} onClose={onCloseAlert} newForm={newRequestForm} />
      <SummaryRequest
        opened={props.openConfirmation === ModalNames.New}
        onClose={() => props.setOpenConfirmation(ModalNames.Empty)}
        newForm={newRequestForm}
      />
      <Success
        opened={props.openAlert === ModalNames.New}
        onClose={onCloseAlert}
        title="Successfully Submitted"
        message={useMessage(formatName, "submitted")}
      />

      {/* Edit Request Modal */}
      <EditRequest opened={props.openDialog === ModalNames.Edit} onClose={onCloseAlert} editForm={editRequestForm} />
      <SummaryDetails
        opened={props.openConfirmation === ModalNames.Edit}
        onClose={() => props.setOpenConfirmation(ModalNames.Empty)}
      />
      <Success
        opened={props.openAlert === ModalNames.Edit}
        onClose={onCloseAlert}
        title="Successfully Updated"
        message={useMessage(handleNameSuffixEmployee(props.singleItem.name), "updated")}
      />

      {/* OnBehalf Request Modal */}
      <NewFilings
        opened={props.openDialog === ModalNames.OnBehalf}
        onClose={() => props.setOpenDialog(ModalNames.Empty)}
        fileOnBehalfForm={filingOnBehalfForm}
      />
      <SummaryOnBehalf
        opened={props.openConfirmation === ModalNames.OnBehalf}
        onClose={() => props.setOpenConfirmation(ModalNames.Empty)}
        fileOnBehalfForm={filingOnBehalfForm}
      />
      <Success
        opened={props.openAlert === ModalNames.OnBehalf}
        onClose={onCloseAlert}
        title="Successfully Submitted"
        message={useMessage(props.employee.name, "submitted")}
      />

      {/* Single Cancel Modal */}
      <SingleCancel opened={props.openConfirmation === ModalNames.SingleCancel} panel={panel!} />
      <Cancel
        opened={props.openAlert === ModalNames.SingleCancel}
        onClose={onHandleCloseToViewDetails}
        title="Successfully Cancelled"
        message={useMessage(handleNameSuffixEmployee(props.singleItem.name), "cancelled")}
      />

      {/* Single Approve Modal */}
      <SingleApprove opened={props.openConfirmation === ModalNames.SingleApprove} panel={panel!} />
      <Success
        opened={props.openAlert === ModalNames.SingleApprove}
        onClose={onHandleCloseToViewDetails}
        title="Successfully Approved"
        message={useMessage(handleNameSuffixEmployee(props.singleItem.name), "approved")}
      />

      {/* Single Endorse Modal */}
      <SingleEndorse opened={props.openConfirmation === ModalNames.SingleEndorse} />
      <Success
        opened={props.openAlert === ModalNames.SingleEndorse}
        onClose={onHandleCloseToViewDetails}
        title="Successfully Endorsed"
        message={useMessage(handleNameSuffixEmployee(props.singleItem.name), "endorsed")}
      />

      {/* Batch Approve Modal */}
      <BatchApprove
        opened={props.openConfirmation === ModalNames.BatchApprove}
        onClose={() => props.setOpenConfirmation(ModalNames.Empty)}
        buttonClose={() => props.setOpenConfirmation(ModalNames.Empty)}
      />

      <Batch
        opened={props.openAlert === ModalNames.BatchApprove}
        onClose={onCloseAlert}
        title="Successfully Approve"
        type="approve"
        count={props.selectedRecords.length}
        failedFilings={`${props.warning}`}
        successFilings={`${props.success}`}
      />

      {/* Batch Endorse Modal */}
      <BatchEndorse
        opened={props.openConfirmation === ModalNames.BatchEndorse}
        onClose={() => props.setOpenConfirmation(ModalNames.Empty)}
        buttonClose={() => props.setOpenConfirmation(ModalNames.Empty)}
      />

      <Batch
        opened={props.openAlert === ModalNames.BatchEndorse}
        onClose={onCloseAlert}
        title="Successfully Endorsed"
        type="endorsed"
        count={props.selectedRecords.length}
        failedFilings={`${props.warning}`}
        successFilings={`${props.success}`}
      />

      {/* Batch Cancel Modal */}
      <BatchCancel
        opened={props.openConfirmation === ModalNames.BatchCancel}
        onClose={() => props.setOpenConfirmation(ModalNames.Empty)}
        buttonClose={() => props.setOpenConfirmation(ModalNames.Empty)}
      />

      <Batch
        opened={props.openAlert === ModalNames.BatchCancel}
        onClose={onCloseAlert}
        title="Successfully Cancelled"
        type="cancel"
        count={props.selectedRecords.length}
        failedFilings={`${props.warning}`}
        successFilings={`${props.success}`}
      />

      {/* View Request Modal */}
      <ViewDetails
        opened={props.openDialog === ModalNames.View}
        panel={panel}
        onClose={onCloseDialog}
        initialTab={props.viewDetailsActiveTab || TabNames.Overview}
        onHandleSingleEndorse={onHandleSingleEndorse}
        onHandleSingleApprove={onHandleSingleApprove}
      />

      {/* Discard Request Modal */}
      <DiscardRequest
        opened={props.openConfirmation === ModalNames.DiscardConfirmation}
        onClose={() => {}}
        newForm={newRequestForm}
        editForm={editRequestForm}
        fileOnBehalfForm={filingOnBehalfForm}
      />

      {/* PDF View Modal */}
      <PdfModal
        header={`Compensatory Time Off: ${AbbreviatedMonthDateRange(
          props.viewItems.filing.dateFiled.dateFrom,
          props.viewItems.filing.dateFiled.dateTo
        )}`}
        opened={props.openDialog === ModalNames.Attachment}
        onClose={() => props.setOpenDialog(ModalNames.View)}
        filePath={props.selectedFile}
        getFileUrl={CTOServices.getAttachment}
      />
    </Fragment>
  );
}
