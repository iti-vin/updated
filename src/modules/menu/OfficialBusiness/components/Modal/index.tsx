/**
 * @version    HRDotNet(v.2.0.0)
 * @author     Hersvin Fred De La Cruz Labastida
 */

import { Fragment } from "react";
import { Panel } from "@shared/assets/types/Global";
import { ModalNames, TabNames } from "@shared/assets/enums/Modal";
import { useEditRequestOBForm, useFilingOnBehalfOBForm, useNewRequestOBForm } from "@shared/hooks/useForm/OB";
import { Batch, Success } from "./alert";
import { useOfficialBusinessStore } from "../../store";
import { ViewDetails, EditRequest, NewFilings, NewRequest } from "./dialog";
import {
  BatchApprove,
  BatchCancel,
  BatchEndorse,
  SingleCancel,
  DiscardRequest,
  SummaryDetails,
  SummaryOnBehalf,
  SummaryRequest,
  SingleEndorse,
  SingleApprove,
} from "./confirmation";
import { PdfModal } from "@shared/components";
import { OfficialBusinessServices } from "../../services/api";
import { AbbreviatedMonthDateRange } from "@shared/utils/DateTimeUtils";
import { useEmployeeListStore } from "@shared/modules/store/EmployeeListStore";
import { formatName, toTitleCase } from "@shared/utils/sharedUtils";
import { useProfileQuery } from "@shared/api/lookups";
import { useLocationListStore } from "@shared/modules/store/LocationStore";

interface ModalProps {
  panel?: Panel;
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
    viewItems,
    selectedFile,
    viewDetailsActiveTab,
    singleItem,
    ...store
  } = useOfficialBusinessStore();

  const { employee, setEmployee } = useEmployeeListStore();
  const { setSelectedRecords } = useLocationListStore();

  const newRequest = useNewRequestOBForm();
  const onBehalf = useFilingOnBehalfOBForm();
  const editRequest = useEditRequestOBForm();

  const onCloseAlert = () => {
    setOpenAlert(ModalNames.Empty);
    store.setOBPeriod([null, null]);
    setEmployee({ id: 0, name: "" });
    setSelectedRecords([]);
  };

  const onCloseConfirmation = () => {
    setOpenConfirmation(ModalNames.Empty);
    store.setOBPeriod([null, null]);
  };

  const dateFiled = viewItems.filing.dateRange;
  const dateRange = `Official Business: ${AbbreviatedMonthDateRange(dateFiled.dateFrom, dateFiled.dateTo)}`;
  const useMessage = (name: string, added: string) =>
    `The official business request of ${name} has been successfully ${added}.`;

  const { data: profile } = useProfileQuery();
  const employeeName = profile?.personalInformation.name;
  const name = `${toTitleCase(employeeName?.lastName || "")}, ${toTitleCase(employeeName?.firstName || "")} ${toTitleCase(employeeName?.middleName || "")} ${employeeName?.suffix || ""}`;

  return (
    <Fragment>
      {/* Dialogs */}
      <EditRequest form={editRequest} />
      <NewRequest form={newRequest} />
      <NewFilings form={onBehalf} />

      <ViewDetails
        panel={panel}
        initialTab={viewDetailsActiveTab || TabNames.Overview}
        onHandleSingleEndorse={onHandleSingleEndorse}
        onHandleSingleApprove={onHandleSingleApprove}
      />
      <PdfModal
        header={dateRange}
        opened={openDialog === ModalNames.Attachment}
        onClose={() => setOpenDialog(ModalNames.View)}
        filePath={selectedFile}
        getFileUrl={OfficialBusinessServices.getAttachment}
      />

      {/* Confirmation */}
      <BatchEndorse opened={openConfirmation === ModalNames.EndorseConfirmation} onClose={onCloseConfirmation} />
      <BatchApprove opened={openConfirmation === ModalNames.ApproveConfirmation} onClose={onCloseConfirmation} />
      <BatchCancel opened={openConfirmation === ModalNames.CancelConfirmation} onClose={onCloseConfirmation} />

      <SingleCancel opened={openConfirmation === ModalNames.SingleCancel} onClose={onCloseConfirmation} />
      <SingleEndorse opened={openConfirmation === ModalNames.SingleEndorse} onClose={onCloseConfirmation} />
      <SingleApprove opened={openConfirmation === ModalNames.SingleApprove} onClose={onCloseConfirmation} />

      <SummaryDetails />
      <SummaryRequest form={newRequest} />
      <SummaryOnBehalf form={onBehalf} />

      {/* Alerts */}
      <Success
        opened={openAlert === ModalNames.SingleCancel}
        onClose={onCloseAlert}
        title="Successfully Cancelled"
        message={useMessage(formatName(singleItem.name), "cancelled")}
      />
      <Success
        opened={openAlert === ModalNames.SingleApprove}
        onClose={onCloseAlert}
        title="Successfully Approved"
        message={useMessage(formatName(singleItem.name), "approved")}
      />
      <Success
        opened={openAlert === ModalNames.SingleEndorse}
        onClose={onCloseAlert}
        title="Successfully Endorsed"
        message={useMessage(formatName(singleItem.name), "endorsed")}
      />

      <Success
        opened={openAlert === ModalNames.UpdateSuccess}
        onClose={() => setOpenAlert(ModalNames.Empty)}
        title="Successfully Updated"
        message={useMessage(name, "updated")}
      />
      <Success
        opened={openAlert === ModalNames.SubmitSuccess}
        onClose={onCloseAlert}
        title="Successfully Submitted"
        message={useMessage(name, "submitted")}
      />

      <Success
        opened={openAlert === ModalNames.SubmitSuccessOnBehalf}
        onClose={onCloseAlert}
        title="Successfully Submitted"
        message={useMessage(employee.name, "submitted")}
      />
      <Batch
        opened={openAlert === ModalNames.BatchApprove}
        onClose={() => setOpenAlert("")}
        title="Successfully Approved"
        type="approved"
        count={store.selectedRecords.length}
        failedFilings={warning}
        successFilings={success}
      />
      <Batch
        opened={openAlert === ModalNames.BatchEndorse}
        onClose={() => setOpenAlert("")}
        title="Successfully Endorsed"
        type="endorsed"
        count={store.selectedRecords.length}
        failedFilings={warning}
        successFilings={success}
      />
      <Batch
        opened={openAlert === ModalNames.BatchCancel}
        onClose={() => setOpenAlert("")}
        title="Successfully Cancel"
        type="cancel"
        count={store.selectedRecords.length}
        failedFilings={warning}
        successFilings={success}
      />
      <DiscardRequest newForm={newRequest} onBehalfForm={onBehalf} editForm={editRequest} />
    </Fragment>
  );
}
