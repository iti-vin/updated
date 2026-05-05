/**
 * @version    HRDotNet(v.2.0.0)
 * @author     Hersvin Fred De La Cruz Labastida
 */

import { Fragment } from "react";
import { NewRequest, NewFilings, ViewDetails, EditRequest } from "./dialog";
import {
  BatchApprove,
  BatchCancel,
  BatchEndorse,
  DiscardRequest,
  SingleCancel,
  SingleApprove,
  SingleEndorse,
  NewRequestConfirmation,
  EditConfirmation,
  OnBehalfConfirmation,
} from "./confirmation";
import { Batch, Success } from "./alert";
import { useMissedLogStore } from "../../store/main";
import { ModalNames } from "@shared/assets/enums/Modal";
import { useEditMissedLogForm, useFilingOnBehalfForm, useNewMissedLogForm } from "@shared/hooks/useForm/ML";
import { PdfModal } from "@shared/components";
import { MissedLogServices } from "../../services";
import { DateTimeUtils } from "@shared/utils/DateTimeUtils";
import { handleFormatName, handleNameSuffixEmployee } from "@shared/utils/sharedUtils";
import { useEmployeeListStore } from "@shared/modules/store/EmployeeListStore";
import { useProfileQuery } from "@shared/api/lookups";

interface ModalProps {
  panel?: "FILINGS" | "REQUEST" | "REVIEWAL" | "APPROVAL";
  endorse?: () => void;
  approve?: () => void;
}

export default function index({ panel, approve, endorse }: ModalProps) {
  const {
    warning,
    success,
    openAlert,
    setOpenAlert,
    openDialog,
    setOpenDialog,
    openConfirmation,
    setOpenConfirmation,
    viewDetailsActiveTab,
    singleItem,
    selectedFile,
    ...store
  } = useMissedLogStore();

  const { setEmployee } = useEmployeeListStore();

  const newForm = useNewMissedLogForm();
  const editForm = useEditMissedLogForm();
  const onBehalfForm = useFilingOnBehalfForm();

  const onCloseAlert = () => {
    setOpenAlert(ModalNames.Empty);
    setEmployee({ id: 0, name: "" });
    store.setSelectedRecords([]);
  };
  const onCloseDialog = () => setOpenDialog(ModalNames.Empty);
  const onCloseConfirmation = () => setOpenConfirmation(ModalNames.Empty);

  const { employee } = useEmployeeListStore();

  const { data: profile } = useProfileQuery();
  const employeeName = profile?.personalInformation.name;
  const formatName = handleFormatName(employeeName);
  return (
    <Fragment>
      {/* New Request Modal */}
      <NewRequest form={newForm} />

      <NewRequestConfirmation form={newForm} />

      <Success
        opened={openAlert === ModalNames.New}
        onClose={onCloseAlert}
        title="Successfully Submitted"
        message={`The missed log request of ${formatName} has been successfully submitted.`}
      />

      {/* Edit Request Modal */}
      <EditRequest form={editForm} />

      <EditConfirmation form={editForm} />

      <Success
        opened={openAlert === ModalNames.Edit}
        onClose={onCloseAlert}
        title="Successfully Updated"
        message={`The missed log request of ${formatName} has been successfully updated.`}
      />

      {/* File On Behalf Modal */}
      <NewFilings opened={openDialog === ModalNames.OnBehalf} onClose={onCloseDialog} form={onBehalfForm} />

      <OnBehalfConfirmation form={onBehalfForm} />

      <Success
        opened={openAlert === ModalNames.OnBehalf}
        onClose={onCloseAlert}
        title="Successfully Submitted"
        message={`The missed log request of ${employee.name} has been successfully submitted.`}
      />

      {/* Batch Approve Modal */}
      <BatchApprove opened={openConfirmation === ModalNames.BatchApprove} />

      <Batch
        opened={openAlert === ModalNames.BatchApprove}
        onClose={onCloseAlert}
        title="Successfully Approved"
        type="approved"
        count={store.selectedRecords.length}
        failedFilings={`${warning}`}
        successFilings={`${success}`}
      />

      {/* Batch Endorse Modal */}
      <BatchEndorse opened={openConfirmation === ModalNames.BatchEndorse} />

      <Batch
        opened={openAlert === ModalNames.BatchEndorse}
        onClose={onCloseAlert}
        title="Successfully Endorsed"
        type="endorsed"
        count={store.selectedRecords.length}
        failedFilings={`${warning}`}
        successFilings={`${success}`}
      />

      {/* Batch Cancel Modal */}
      <BatchCancel opened={openConfirmation === ModalNames.BatchCancel} />

      <Batch
        opened={openAlert === ModalNames.BatchCancel}
        onClose={onCloseAlert}
        title="Successfully Cancelled"
        type="cancelled"
        count={store.selectedRecords.length}
        failedFilings={`${warning}`}
        successFilings={`${success}`}
      />

      {/* Single Approve Modal */}
      <SingleApprove opened={openConfirmation === ModalNames.SingleApprove} onClose={onCloseConfirmation} />

      <Success
        opened={openAlert === ModalNames.SingleApprove}
        onClose={onCloseAlert}
        title="Successfully Approved"
        message={`The missed log request of ${handleNameSuffixEmployee(singleItem.name || "")} has been successfully approved.`}
      />

      {/* Single Endorse Modal */}
      <SingleEndorse opened={openConfirmation === ModalNames.SingleEndorse} onClose={onCloseConfirmation} />

      <Success
        opened={openAlert === ModalNames.SingleEndorse}
        onClose={onCloseAlert}
        title="Successfully Endorse"
        message={`The missed log request of ${handleNameSuffixEmployee(singleItem.name || "")} has been successfully endorsed.`}
      />

      {/* Single Cancel Modal */}
      <SingleCancel opened={openConfirmation === ModalNames.SingleCancel} onClose={onCloseConfirmation} />

      <Success
        opened={openAlert === ModalNames.SingleCancel}
        onClose={onCloseAlert}
        title="Successfully Cancelled"
        message={`The missed log request of ${handleNameSuffixEmployee(singleItem.name || "")} has been successfully cancelled.`}
      />

      <DiscardRequest
        opened={openConfirmation === ModalNames.DiscardConfirmation}
        newForm={newForm}
        onBehalfForm={onBehalfForm}
        editForm={editForm}
      />

      <ViewDetails
        opened={openDialog === ModalNames.View}
        panel={panel}
        onHandleSingleApprove={approve}
        onHandleSingleEndorse={endorse}
        initialTab={viewDetailsActiveTab}
      />

      <PdfModal
        header={`Missed Log:  ` + DateTimeUtils.getIsoDateWord(singleItem.filing.dateFiled!)}
        opened={openDialog === ModalNames.Attachment}
        onClose={() => setOpenDialog(ModalNames.View)}
        filePath={selectedFile}
        getFileUrl={MissedLogServices.getAttachment}
      />
    </Fragment>
  );
}
