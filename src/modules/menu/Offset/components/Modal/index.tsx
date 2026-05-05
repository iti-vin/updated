/**
 * @version    HRDotNet(v.2.0.0)
 * @author     Hersvin Fred De La Cruz Labastida
 */

import { Fragment } from "react";
import { ViewDetails, EditRequest, NewFilings, NewRequest } from "./dialog";
import {
  BatchApprove,
  BatchCancel,
  BatchEndorse,
  SingleApprove,
  SingleCancel,
  SingleEndorse,
  SummaryRequest,
} from "./confirmation";
import { Batch, Cancel, Success } from "./alert";
import { Panel } from "@shared/assets/types/Global";
import { useOffsetStore } from "../../store";
import SummaryDetails from "./confirmation/SummaryDetails";
import { useEditRequestOffForm, useFileOnBehalfRequestOffForm, useNewRequestOffForm } from "@shared/hooks/useForm/OFF";
import { ModalNames, TabNames } from "@shared/assets/enums/Modal";
import DiscardRequest from "./confirmation/DiscardRequest";
import SummaryOnBehalf from "./confirmation/SummaryOnBehalf";
import { OffsetServices } from "../../services/api";
import { PdfModal } from "@shared/components";
import { DateTimeUtils } from "@shared/utils/DateTimeUtils";
import { useProfileQuery } from "@shared/api/lookups";
import { handleNameSuffixEmployee, toTitleCase } from "@shared/utils/sharedUtils";

interface ModalProps {
  panel: Panel;
  onHandleSingleEndorse?: () => void;
  onHandleSingleApprove?: () => void;
}

export default function index({ panel, onHandleSingleEndorse, onHandleSingleApprove }: ModalProps) {
  const {
    openDialog,
    setOpenDialog,
    openAlert,
    setOpenAlert,
    openConfirmation,
    setOpenConfirmation,
    warning,
    success,
    viewDetailsActiveTab,
    selectedFile,
    viewItems,
    selectedRecords,
    singleItem,
    setFiles,
  } = useOffsetStore();

  const newRequest = useNewRequestOffForm();
  const editRequest = useEditRequestOffForm();
  const fileOnBehalf = useFileOnBehalfRequestOffForm();
  const { data: profile } = useProfileQuery();

  const employeeName = profile?.personalInformation.name;
  const formatName = `${toTitleCase(employeeName?.lastName || "")}, ${toTitleCase(employeeName?.firstName || "")} ${toTitleCase(employeeName?.middleName || "")} ${employeeName?.suffix || ""}`;
  const useMessage = (name: string, added: string) => `The offset request of ${name} has been successfully ${added}`;

  const onCloseAlert = () => {
    setOpenAlert("");
    setFiles("edit", []);
  };

  return (
    <Fragment>
      {/* New Request Modal */}
      <NewRequest
        opened={openDialog === ModalNames.New}
        onClose={() => setOpenDialog(ModalNames.Empty)}
        buttonClose={() => setOpenDialog(ModalNames.Empty)}
        newForm={newRequest}
      />
      <SummaryRequest opened={openConfirmation === ModalNames.New} onClose={() => {}} newForm={newRequest} />
      <Success
        opened={openAlert === ModalNames.New}
        onClose={() => setOpenAlert(ModalNames.Empty)}
        title="Successfully Submitted"
        message={useMessage(formatName, "submitted.")}
      />
      {/* Edit Request Modal */}
      <EditRequest
        opened={openDialog === ModalNames.Edit}
        onClose={() => setOpenDialog(ModalNames.Empty)}
        buttonClose={() => setOpenDialog(ModalNames.Empty)}
        editForm={editRequest}
      />
      <SummaryDetails opened={openConfirmation === ModalNames.Edit} onClose={() => {}} editForm={editRequest} />
      <Success
        opened={openAlert === ModalNames.Edit}
        onClose={() => setOpenAlert(ModalNames.Empty)}
        title="Successfully Updated"
        message={useMessage(handleNameSuffixEmployee(formatName), "updated.")}
      />
      {/* New Filings Modal */}
      <NewFilings
        opened={openDialog === ModalNames.OnBehalf}
        onClose={() => setOpenDialog(ModalNames.Empty)}
        buttonClose={() => setOpenDialog(ModalNames.Empty)}
        fileOnBehalf={fileOnBehalf}
      />
      <SummaryOnBehalf
        opened={openConfirmation === ModalNames.OnBehalfConfirmation}
        onClose={() => setOpenConfirmation(ModalNames.Empty)}
        fileOnBehalfForm={fileOnBehalf}
      />
      <Success
        opened={openAlert === ModalNames.SubmitSuccessOnBehalf}
        onClose={() => setOpenAlert(ModalNames.Empty)}
        title="Successfully Submitted"
        message={useMessage(toTitleCase(singleItem.name), "submitted")}
      />
      {/* Single Approve Modal */}
      <SingleApprove opened={openConfirmation === ModalNames.SingleApprove} panel={panel!} />
      <Success
        opened={openAlert === ModalNames.SingleApprove}
        onClose={() => setOpenAlert(ModalNames.Empty)}
        title="Successfully Approved"
        message={useMessage(toTitleCase(handleNameSuffixEmployee(singleItem.name)), "approved.")}
      />
      {/* Single Endorse Modal */}
      <SingleEndorse opened={openConfirmation === ModalNames.SingleEndorse} panel={panel!} />
      <Success
        opened={openAlert === ModalNames.SingleEndorse}
        onClose={() => setOpenAlert(ModalNames.Empty)}
        title="Successfully Endorsed"
        message={useMessage(toTitleCase(handleNameSuffixEmployee(singleItem.name)), "endorsed.")}
      />
      {/* Single Cancel Modal */}
      <SingleCancel opened={openConfirmation === ModalNames.SingleCancel} panel={panel!} />
      <Cancel
        opened={openAlert === ModalNames.SingleCancel}
        onClose={() => setOpenAlert(ModalNames.Empty)}
        title="Successfully Cancelled"
        message={useMessage(toTitleCase(handleNameSuffixEmployee(singleItem.name)), "cancelled.")}
      />
      {/* Batch Approve Modal */}
      <BatchApprove
        opened={openConfirmation === ModalNames.BatchApprove}
        onClose={() => setOpenConfirmation("")}
        buttonClose={() => setOpenConfirmation("")}
      />
      <Batch
        opened={openAlert === ModalNames.BatchApprove}
        onClose={() => setOpenAlert("")}
        title="Successfully Approved"
        type="approved"
        count={selectedRecords.length}
        failedFilings={`${warning}`}
        successFilings={`${success}`}
      />
      {/* Batch Endorse Modal */}
      <BatchEndorse
        opened={openConfirmation === ModalNames.BatchEndorse}
        onClose={() => setOpenConfirmation("")}
        buttonClose={() => setOpenConfirmation("")}
      />
      <Batch
        opened={openAlert === ModalNames.BatchEndorse}
        onClose={onCloseAlert}
        title="Successfully Endorsed"
        type="endorsed"
        count={selectedRecords.length}
        failedFilings={`${warning}`}
        successFilings={`${success}`}
      />

      {/* Batch Cancel Modal */}
      <BatchCancel
        opened={openConfirmation === ModalNames.BatchCancel}
        onClose={() => setOpenConfirmation("")}
        buttonClose={() => setOpenConfirmation("")}
      />
      <Batch
        opened={openAlert === ModalNames.BatchCancel}
        onClose={onCloseAlert}
        title="Successfully Cancelled"
        type="cancel"
        count={selectedRecords.length}
        failedFilings={`${warning}`}
        successFilings={`${success}`}
      />

      {/* View Details Modal */}
      <ViewDetails
        panel={panel}
        initialTab={viewDetailsActiveTab || TabNames.Overview}
        onHandleSingleEndorse={onHandleSingleEndorse}
        onHandleSingleApprove={onHandleSingleApprove}
      />
      <PdfModal
        header={`Offset: ` + DateTimeUtils.getIsoDateWord(viewItems.filing.dateFiled)}
        opened={openDialog === ModalNames.Attachment}
        onClose={() => setOpenDialog(ModalNames.View)}
        filePath={selectedFile}
        getFileUrl={OffsetServices.getAttachment}
      />

      {/* Discard Request Modal */}
      <DiscardRequest
        opened={openConfirmation === ModalNames.DiscardConfirmation}
        onClose={() => setOpenConfirmation(ModalNames.Empty)}
        newForm={newRequest}
        editForm={editRequest}
        fileOnBehalfForm={fileOnBehalf}
      />
    </Fragment>
  );
}
