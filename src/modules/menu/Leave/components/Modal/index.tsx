import { Fragment } from "react";
import NewRequest from "./dialog/NewRequest";
import "../../assets/Styles.css";
import { Panel } from "@shared/assets/types/Global";
import { useEditRequestLeaveForm, useNewRequestLeaveForm, useOnBehalfLeaveForm } from "@shared/hooks/useForm/LV";
import useLeaveStore from "../../store/LeaveStore";
import { ModalNames, TabNames } from "@shared/assets/enums/Modal";
import { Batch, Cancel, Success } from "./alert";
import ViewDetails from "./dialog/components/ViewDetails";
import EditRequest from "./dialog/EditRequest";
import NewFilings from "./dialog/NewFilings";
import SummaryDetails from "./confirmation/SummaryDetails";
import SummaryRequest from "./confirmation/SummaryRequest";
import SummaryOnBehalf from "./confirmation/SummaryOnBehalf";
import BatchEndorse from "./confirmation/BatchEndorse";
import BatchCancel from "./confirmation/BatchCancel";
import BatchApprove from "./confirmation/BatchApprove";
import SingleCancel from "./confirmation/SingleCancel";
import DiscardRequest from "./confirmation/DiscardRequest";
import { PdfModal } from "@shared/components";
import { LeaveServices } from "../../services";
import { DateTimeUtils } from "@shared/utils/DateTimeUtils";
import SingleApprove from "./confirmation/SingleApprove";
import SingleEndorse from "./confirmation/SingleEndorse";
import { handleNameSuffixEmployee, toTitleCase } from "@shared/utils/sharedUtils";
import { useEmployeeListStore } from "@shared/modules/store/EmployeeListStore";
import { useProfileQuery } from "@shared/api/lookups";

interface ModalProps {
  panel?: Panel;
  endorse?: () => void;
  approve?: () => void;
}

export default function LeaveModals({ panel, endorse, approve }: ModalProps) {
  const { openDialog, openConfirmation, openAlert, warning, success, viewDetailsActiveTab, selectedFile, singleItem } =
    useLeaveStore();
  const { setOpenDialog, setOpenAlert, ...props } = useLeaveStore();

  const { employee, setEmployee } = useEmployeeListStore();

  const { data: profile } = useProfileQuery();

  const employeeName = profile?.personalInformation.name;
  const formatName = `${toTitleCase(employeeName?.lastName || "")}, ${toTitleCase(employeeName?.firstName || "")} ${toTitleCase(employeeName?.middleName || "")} ${employeeName?.suffix || ""}`;

  // Forms Area
  const newForm = useNewRequestLeaveForm();
  const editForm = useEditRequestLeaveForm();
  const onBehalf = useOnBehalfLeaveForm();

  // Functions for Closing Modals
  const onCloseDialog = () => setOpenDialog(ModalNames.Empty);
  const onCloseAlert = () => {
    setOpenAlert(ModalNames.Empty);
    props.setSelectedRecords([]);
    setEmployee({ id: 0, name: "" });
  };

  const onHandleCloseToViewDetails = () => {
    setOpenAlert(ModalNames.Empty);
  };

  const useMessage = (name: string, added: string) => `The leave request of ${name} has been successfully ${added}.`;

  return (
    <Fragment>
      {/* New Request Modals  */}
      <NewRequest opened={openDialog === ModalNames.New} onClose={onCloseDialog} newForm={newForm} />
      <SummaryRequest opened={openConfirmation === ModalNames.New} newForm={newForm} />
      <Success
        opened={openAlert === ModalNames.New}
        onClose={onCloseAlert}
        title="Request Submitted"
        message={useMessage(formatName, "submitted")}
      />

      {/* Edit Request Modals */}
      <EditRequest opened={openDialog === ModalNames.Edit} onClose={onCloseDialog} editForm={editForm} />
      <SummaryDetails opened={openConfirmation === ModalNames.Edit} editForm={editForm} />
      <Success
        opened={openAlert === ModalNames.Edit}
        onClose={onHandleCloseToViewDetails}
        title="Request Updated"
        message={useMessage(handleNameSuffixEmployee(props.singleItem.name), "updated")}
      />

      {/* File On Behalf Modals */}
      <NewFilings opened={openDialog === ModalNames.OnBehalf} onClose={onCloseDialog} onBehalf={onBehalf} />
      <SummaryOnBehalf opened={openConfirmation === ModalNames.OnBehalf} onBehalfForm={onBehalf} />
      <Success
        opened={openAlert === ModalNames.OnBehalf}
        onClose={onCloseAlert}
        title="Request Submitted"
        message={useMessage(employee.name, "submitted")}
      />

      {/* Batch Endorse Modals */}
      <BatchEndorse opened={openConfirmation === ModalNames.BatchEndorse} />
      <Batch
        opened={openAlert === ModalNames.BatchEndorse}
        onClose={onCloseAlert}
        title="Successfully Endorsed"
        type="endorsed"
        count={props.selectedRecords.length}
        failedFilings={`${warning}`}
        successFilings={`${success}`}
      />

      {/* Batch Approve Modals */}
      <BatchApprove opened={openConfirmation === ModalNames.BatchApprove} panel={panel!} />
      <Batch
        opened={openAlert === ModalNames.BatchApprove}
        onClose={onCloseAlert}
        title="Successfully Approve"
        type="approve"
        count={props.selectedRecords.length}
        failedFilings={`${warning}`}
        successFilings={`${success}`}
      />

      {/* Batch Cancel Modals */}
      <BatchCancel opened={openConfirmation === ModalNames.BatchCancel} panel={panel!} />
      <Batch
        opened={openAlert === ModalNames.BatchCancel}
        onClose={onCloseAlert}
        title="Successfully Cancelled"
        type="cancel"
        count={props.selectedRecords.length}
        failedFilings={`${warning}`}
        successFilings={`${success}`}
      />

      {/* Single Approve Modal */}
      <SingleApprove opened={openConfirmation === ModalNames.SingleApprove} panel={panel!} />
      <Success
        opened={openAlert === ModalNames.SingleApprove}
        onClose={onHandleCloseToViewDetails}
        title="Successfully Approved"
        message={useMessage(handleNameSuffixEmployee(props.singleItem.name), "approved")}
      />

      {/* Single Endorse Modal */}
      <SingleEndorse opened={openConfirmation === ModalNames.SingleEndorse} />
      <Success
        opened={openAlert === ModalNames.SingleEndorse}
        onClose={onHandleCloseToViewDetails}
        title="Successfully Endorsed"
        message={useMessage(handleNameSuffixEmployee(props.singleItem.name), "endorsed")}
      />

      {/* Single Cancel Modal */}
      <SingleCancel opened={openConfirmation === ModalNames.SingleCancel} panel={panel!} />
      <Cancel
        opened={openAlert === ModalNames.SingleCancel}
        onClose={onHandleCloseToViewDetails}
        title="Successfully Cancelled"
        message={useMessage(handleNameSuffixEmployee(props.singleItem.name), "cancelled")}
      />

      <DiscardRequest
        opened={openConfirmation === ModalNames.DiscardConfirmation}
        newForm={newForm}
        editForm={editForm}
        onBehalf={onBehalf}
      />

      <ViewDetails
        opened={openDialog === ModalNames.View}
        panel={panel!}
        onClose={onCloseDialog}
        initialTab={viewDetailsActiveTab || TabNames.Overview}
        onHandleSingleApprove={approve}
        onHandleSingleEndorse={endorse}
      />

      <PdfModal
        header={`Leave: ` + DateTimeUtils.getIsoDateWord(singleItem.filing.dateFiled.dateFrom)}
        opened={openDialog === ModalNames.Attachment}
        onClose={() => setOpenDialog(ModalNames.View)}
        filePath={selectedFile}
        getFileUrl={LeaveServices.getAttachment}
      />
    </Fragment>
  );
}
