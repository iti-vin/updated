/**
 * @version    HRDotNet(v.2.0.0)
 * @author     Hersvin Fred De La Cruz Labastida
 */

import { Fragment } from "react";
import { Panel } from "@shared/assets/types/Global";
import { ModalNames, TabNames } from "@shared/assets/enums/Modal";
import { useEditRequestOTForm, useFileOnBehalfRequestOTForm, useNewRequestOTForm } from "@shared/hooks/useForm/OT";
import { useOvertimeStore } from "../../store";
import { ViewDetails, EditRequest, NewFilings, NewRequest } from "./dialog";
import {
  BatchApprove,
  BatchCancel,
  BatchEndorse,
  SingleCancel,
  SummaryDetails,
  SummaryRequest,
  SummaryOnBehalf,
} from "./confirmation";
import { Batch, Success } from "./alert";
import { PdfModal } from "@shared/components";
import { OvertimeServices } from "../../services/api";
import { DateTimeUtils } from "@shared/utils/DateTimeUtils";
import SingleEndorse from "./confirmation/SingleEndorse";
import SingleApprove from "./confirmation/SingleApprove";
import { toTitleCase } from "@shared/utils/sharedUtils";
import { DiscardConfirmation } from "@shared/template";
import { OvertimeItemsValue, suggestedOvertimeDate } from "../../models/response";
import { EmployeeValues } from "@shared/api/lookups/employee";
import { useProfileQuery } from "@shared/api/lookups";

interface ModalProps {
  panel: Panel;
  onHandleSingleEndorse?: () => void;
  onHandleSingleApprove?: () => void;
}

export default function index({ panel, onHandleSingleEndorse, onHandleSingleApprove }: ModalProps) {
  const {
    employee,
    openDialog,
    setOpenDialog,
    openAlert,
    setOpenAlert,
    openConfirmation,
    setOpenConfirmation,
    warning,
    success,
    viewDetailsActiveTab,
    viewItems,
    selectedFile,
    singleItem,
    selectedRecords,
    setError,
    setOtDate,
    setSelectedEmployee,
    setSingleItem,
    setEmployee,
    setSelectedOtDate,
    clearFiles,
  } = useOvertimeStore();

  const newRequest = useNewRequestOTForm();
  const editRequest = useEditRequestOTForm();
  const fileOnBehalf = useFileOnBehalfRequestOTForm();

  const onCloseAlert = () => {
    setOpenAlert("");
  };
  const { data: profile } = useProfileQuery();

  const employeeName = profile?.personalInformation.name;
  const formatName = `${toTitleCase(employeeName?.lastName || "")}, ${toTitleCase(employeeName?.firstName || "")} ${toTitleCase(employeeName?.middleName || "")} ${employeeName?.suffix || ""}`;

  const useMessage = (name: string, added: string) => `The overtime request of ${name} has been successfully ${added}`;

  const onHandleDiscard = () => {
    setSelectedOtDate(suggestedOvertimeDate["items"][0]);
    setOpenConfirmation(ModalNames.Empty);
    setOpenDialog(ModalNames.Empty);
    setEmployee({ id: 0, name: "" });
    if (openDialog === ModalNames.New) {
      newRequest?.reset();
      clearFiles("new");
    } else if (openDialog === ModalNames.Edit) {
      editRequest?.reset();
      clearFiles("edit");
    } else if (openDialog === ModalNames.OnBehalf) {
      fileOnBehalf?.reset();
      clearFiles("onBehalf");
    } else undefined;
    setError("");
    setOtDate({ otDate: "", shiftSchedule: "", actualIn: "", actualOut: "" });
    setSelectedEmployee([EmployeeValues]);
    setSingleItem(OvertimeItemsValue);
  };

  return (
    <Fragment>
      {/* New Request Modal */}
      <NewRequest
        opened={openDialog === ModalNames.New}
        onClose={() => setOpenDialog("")}
        buttonClose={() => setOpenDialog("")}
        newForm={newRequest}
      />
      <SummaryRequest opened={openConfirmation === ModalNames.New} onClose={() => {}} newForm={newRequest} />
      <Success
        opened={openAlert === ModalNames.New}
        onClose={() => setOpenAlert("")}
        title="Successfully Submitted"
        message={useMessage(formatName, "submitted.")}
      />

      {/* Edit Request Modal */}
      <EditRequest
        opened={openDialog === ModalNames.Edit}
        onClose={() => setOpenDialog("")}
        buttonClose={() => setOpenDialog("")}
        editForm={editRequest}
      />
      <SummaryDetails opened={openConfirmation === ModalNames.Edit} onClose={() => {}} editForm={editRequest} />
      <Success
        opened={openAlert === ModalNames.Edit}
        onClose={onCloseAlert}
        title="Successfully Updated"
        message={useMessage(formatName, "updated.")}
      />

      {/* OnBehalf Request Modal */}
      <NewFilings
        opened={openDialog === ModalNames.OnBehalf}
        onClose={() => setOpenDialog("")}
        buttonClose={() => setOpenDialog("")}
        fileOnBehalfForm={fileOnBehalf!}
      />
      <SummaryOnBehalf
        opened={openConfirmation === ModalNames.OnBehalf}
        onClose={() => {}}
        fileOnBehalfForm={fileOnBehalf}
      />
      <Success
        opened={openAlert === ModalNames.OnBehalf}
        onClose={() => {
          setOpenAlert("");
          setEmployee({ id: 0, name: "" });
        }}
        title="Successfully Submitted"
        message={useMessage(toTitleCase(employee.name), "submitted")}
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
        type="cancelled"
        count={selectedRecords.length}
        failedFilings={`${warning}`}
        successFilings={`${success}`}
      />

      {/* Single Cancel Modal */}
      <SingleCancel opened={openConfirmation === ModalNames.SingleCancel} panel={panel!} />
      <Success
        opened={openAlert === ModalNames.SingleCancel}
        onClose={onCloseAlert}
        title="Successfully Cancelled"
        message={useMessage(toTitleCase(singleItem.name), "cancelled.")}
      />

      {/* Single Endorse Modal */}
      <SingleEndorse opened={openConfirmation === ModalNames.SingleEndorse} />
      <Success
        opened={openAlert === ModalNames.SingleEndorse}
        onClose={onCloseAlert}
        title="Successfully Endorsed"
        message={useMessage(toTitleCase(singleItem.name), "endorsed.")}
      />

      {/* Single Approve Modal */}
      <SingleApprove opened={openConfirmation === ModalNames.SingleApprove} panel={panel!} />
      <Success
        opened={openAlert === ModalNames.SingleApprove}
        onClose={onCloseAlert}
        title="Successfully Approved"
        message={useMessage(toTitleCase(singleItem.name), "approved.")}
      />

      {/* Discard Request Modal */}
      <DiscardConfirmation
        type={openDialog === ModalNames.Edit ? "Changes" : "Request"}
        opened={openConfirmation === ModalNames.DiscardConfirmation}
        onClose={() => setOpenConfirmation(ModalNames.Empty)}
        onContinue={() => setOpenConfirmation(ModalNames.Empty)}
        onDiscard={onHandleDiscard}
      />

      {/* View Request Modal */}
      <ViewDetails
        panel={panel}
        initialTab={viewDetailsActiveTab || TabNames.Overview}
        onHandleSingleEndorse={onHandleSingleEndorse}
        onHandleSingleApprove={onHandleSingleApprove}
      />

      {/* PDF View Modal */}
      <PdfModal
        header={`Overtime: ` + DateTimeUtils.getIsoDateWord(viewItems.filing.dateFiled)}
        opened={openDialog === ModalNames.Attachment}
        onClose={() => setOpenDialog(ModalNames.View)}
        filePath={selectedFile}
        getFileUrl={OvertimeServices.getAttachment}
      />
    </Fragment>
  );
}
