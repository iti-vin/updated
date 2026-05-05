/**
 * @version    HRDOffsetNet(v.2.0.0)
 * @author     Hersvin Fred De La Cruz Labastida
 */

import { Fragment, useEffect, useState } from "react";
import { Stack } from "@mantine/core";
import { ModalProps } from "@shared/assets/types/Modal";
import {
  DateRangePickerInput,
  FileAttachment,
  FormGroup,
  Modal,
  Select,
  TextArea,
  TextInput,
} from "@shared/components";
import { useCTOStore } from "../../../store";
import { DateTimeUtils, MonthDateSameDay } from "@shared/utils/DateTimeUtils";
import { useLeaveOptions, useProfileQuery } from "@shared/api/lookups";
import { LeaveOption } from "@shared/api/lookups/leave";
import { useEditRequestCTOForm } from "@shared/hooks/useForm/CTO";
import { ModalNames } from "@shared/assets/enums/Modal";
import { appendFormData } from "@shared/hooks/useAppendForm";
import ModalFooterButton from "@shared/ui/modals/footer";
import ErrorNotification from "@shared/components/error-toast";
import { appendHistoryItem, generateHistoryItem } from "@shared/utils/useHistory";
import { getChangedFields } from "@shared/hooks/useCheckChangeFields";
import { fieldDisplayNames, FieldKey, handleFormatName } from "@shared/utils/sharedUtils";
import { useCTOContext } from "../../../context";
import { useSetTimer } from "@shared/utils/SetTimer";

type EditRequestValues = ReturnType<typeof useEditRequestCTOForm>;

interface EditRequestProps extends ModalProps {
  editForm: EditRequestValues;
}

export default function EditRequest({ opened, editForm }: EditRequestProps) {
  const { viewItems, singleItem, error, setRequestData, setOpenConfirmation, setOpenDialog, setFormData, ...props } =
    useCTOStore();
  const [dateDuration, setDateDuration] = useState<[string | null, string | null]>([null, null]);

  const { cutoff } = useCTOContext();

  const { data: profile } = useProfileQuery();

  const employeeName = profile?.personalInformation.name;
  const formatName = handleFormatName(employeeName);
  const { data: leaveOptions } = useLeaveOptions();

  const editFiles = props.files["edit"] ?? [];
  const [storedFiles, setStoredFiles] = useState(0);
  const [storedEditFiles, setStoredEditFiles] = useState(0);

  useEffect(() => {
    setDateDuration([singleItem.filing.dateFiled.dateFrom, singleItem.filing.dateFiled.dateTo]);
  }, [singleItem]);

  useEffect(() => {
    if (opened && singleItem) {
      editForm.setValues({
        DateFiled: {
          DateFrom: DateTimeUtils.isoToDateDash(String(singleItem.filing.dateFiled.dateFrom)),
          DateTo: DateTimeUtils.isoToDateDash(String(singleItem.filing.dateFiled.dateTo)),
        },
        LeaveParameter: {
          Id: singleItem.filing.leaveParameter.id,
          Code: singleItem.filing.leaveParameter.code!,
          Name: singleItem.filing.leaveParameter.name,
        },
        Offsets: singleItem.filing.offsets
          ? singleItem.filing.offsets.map((item) => ({
              Id: item.id,
              DocumentNo: item.documentNo,
              Used: item.amount,
              Amount: item.amount,
            }))
          : viewItems.filing.offsets.map((item) => ({
              Id: item.id,
              DocumentNo: item.documentNo,
              Used: item.amount,
              Amount: item.amount,
            })),
        LeaveOption: {
          Id: singleItem.filing.leaveOption.id,
          Name: singleItem.filing.leaveOption.name,
          Type: singleItem.filing.leaveOption.type,
          Amount: singleItem.filing.leaveOption.amount,
        },
        ReferenceNo: singleItem.filing.referenceNo,
        Reason: singleItem.filing.reason,
      });
    }
  }, [singleItem, props.trigger]);

  const [files, setFiles] = useState<File[]>([]);

  useEffect(() => {
    if (!singleItem?.filing?.fileAttachment) return;

    const rawAttachment = singleItem.filing.fileAttachment;

    const attachments = typeof rawAttachment === "string" ? JSON.parse(rawAttachment) : rawAttachment;

    if (!Array.isArray(attachments) || attachments.length === 0) {
      props.setFiles("edit", []);
      setStoredEditFiles(0);
      setFiles([]);
      setStoredFiles(0);
      return;
    }

    const attachmentsAsFiles = attachments.map((file: any) => {
      const blobContent = new Uint8Array(file.fileSize);
      const fileObj = new File([blobContent], file.name, {
        type: file.type || "application/octet-stream",
      });
      return fileObj;
    });

    const validFiles = attachmentsAsFiles.filter(Boolean) as File[];
    const existingFiles = editFiles || [];

    const mergedFiles = [
      ...existingFiles,
      ...validFiles.filter(
        (newFile) => !existingFiles.some((existing) => existing.name === newFile.name && existing.size === newFile.size)
      ),
    ];

    setFiles(mergedFiles);
    setStoredFiles(mergedFiles.length);
    props.setFiles("edit", mergedFiles);
    editForm.setValues({
      FileAttachment: mergedFiles,
    });
    setStoredEditFiles(mergedFiles.length);
  }, [singleItem, props.trigger]);

  const handleSubmit = (values: typeof editForm.values) => {
    const formData = new FormData();
    setOpenDialog(ModalNames.Empty);
    const serializeFiles = (fileArray: File[]) => fileArray.length;

    setOpenConfirmation(ModalNames.Edit);

    const newFields = {
      Reason: values.Reason,
      LeaveOption: values.LeaveOption.Name,
      LeaveDatesFrom: DateTimeUtils.isoToDateDash(values.DateFiled.DateFrom!),
      LeaveDatesTo: DateTimeUtils.isoToDateDash(values.DateFiled.DateTo!),
      ReferenceNo: values.ReferenceNo.trim(),
      FileAttachment: serializeFiles(files),
      UploadedFile: serializeFiles(editFiles),
    };

    const oldFields = {
      Reason: singleItem.filing.reason,
      LeaveOption: singleItem.filing.leaveOption.name,
      LeaveDatesFrom: DateTimeUtils.isoToDateDash(values.DateFiled.DateFrom!),
      LeaveDatesTo: DateTimeUtils.isoToDateDash(values.DateFiled.DateTo!),
      ReferenceNo: singleItem.filing.referenceNo.trim(),
      FileAttachment: storedFiles,
      UploadedFile: storedEditFiles,
    };

    const changedFields = getChangedFields(newFields, oldFields, ["ReferenceNo"]);
    const originalAttachments =
      typeof singleItem?.filing?.fileAttachment === "string"
        ? JSON.parse(singleItem.filing.fileAttachment)
        : singleItem?.filing?.fileAttachment || [];

    const attachmentChanges = (() => {
      const originalNames: string[] = originalAttachments.map((f: any) => f.name);
      const newNames: string[] = editFiles.map((f: File) => f.name);

      const added = newNames.filter((name) => !originalNames.includes(name));
      const removed = originalNames.filter((name) => !newNames.includes(name));

      const attachmentHistory: string[] = [];

      if (originalNames.length === newNames.length && added.length && removed.length) {
        attachmentHistory.push(`${formatName} modified the attachment`);
      } else {
        if (added.length || removed.length) attachmentHistory.push(`${formatName} modified the attachment`);
      }

      return attachmentHistory;
    })();

    const readableChanges = [
      ...Object.entries(changedFields)
        .filter(([key]) => !["FileAttachment", "UploadedFile"].includes(key))
        .map(([key, { from, to }]) => {
          const displayKey = fieldDisplayNames[key] ?? key;

          if (key === FieldKey.ReferenceNo) {
            if (!from && to) {
              return `${displayKey}: Added "${to}"`;
            }

            if (from && !to) {
              return `${displayKey}: Removed "${from}"`;
            }

            return `${displayKey}: from "${from}" into "${to}"`;
          }

          return `${displayKey}: from "${from}" into "${to}"`;
        }),

      ...attachmentChanges,
    ].join(", ");

    const dateToHistory = MonthDateSameDay(
      editForm.getValues().DateFiled.DateFrom!,
      editForm.getValues().DateFiled.DateTo!
    );

    const generateEditLog = generateHistoryItem(
      readableChanges || "No changes detected",
      formatName,
      "Edited",
      dateToHistory
    );

    const editLog = appendHistoryItem(singleItem.editLog!, generateEditLog);

    appendFormData(formData, {
      ...values,
      UploadedFile: "",
      Id: viewItems.filing.id,
      Guid: viewItems.filing.guid,
      DocumentNo: viewItems.filing.documentNo,
      EmployeeId: viewItems.id,
      EmployeeCode: viewItems.code,
      EmployeeName: viewItems.name,
      CompanyId: viewItems.companyId,
      BranchId: viewItems.branchId,
      DepartmentId: viewItems.departmentId,
      DateFiled: {
        DateFrom: DateTimeUtils.isoToDateDash(viewItems.filing.dateFiled.dateFrom),
        DateTo: DateTimeUtils.isoToDateDash(viewItems.filing.dateFiled.dateFrom),
      },
      LeaveParameter: {
        Id: viewItems.filing.leaveParameter.id,
        Code: viewItems.filing.leaveParameter.code!,
        Name: viewItems.filing.leaveParameter.name,
      },
      LeaveOption: {
        Id: viewItems.filing.leaveOption.id,
        Name: viewItems.filing.leaveOption.name,
        Type: viewItems.filing.leaveOption.type,
        Amount: viewItems.filing.leaveOption.amount,
      },
      FilingStatusId: viewItems.filing.filingStatus.id,
      FilingStatus: viewItems.filing.filingStatus.name,
      ReferenceNo: values.ReferenceNo.trim() ?? viewItems.filing.referenceNo,
      DateTransaction: viewItems.filing.dateTransaction,
      FileAttachment: viewItems.filing.fileAttachment,
      Offsets: singleItem.filing.offsets
        ? singleItem.filing.offsets.map((item) => ({
            Id: item.id,
            DocumentNo: item.documentNo,
            Used: item.amount,
            Amount: item.amount,
          }))
        : viewItems.filing.offsets.map((item) => ({
            Id: item.id,
            DocumentNo: item.documentNo,
            Used: item.amount,
            Amount: item.amount,
          })),
      Reason: values.Reason ? values.Reason.trim() : singleItem.filing.reason,
      EditLog: editLog,
    });
    setFormData(formData);

    props.files["edit"].forEach((file) => formData.append("UploadedFile", file));

    setRequestData({
      ...values,
      DateFiled: {
        DateFrom: values.DateFiled.DateFrom
          ? DateTimeUtils.isoToDateDash(values.DateFiled.DateFrom)
          : DateTimeUtils.isoToDateDash(String(singleItem.filing.dateFiled.dateFrom)),
        DateTo: values.DateFiled.DateTo
          ? DateTimeUtils.isoToDateDash(values.DateFiled.DateTo)
          : DateTimeUtils.isoToDateDash(String(singleItem.filing.dateFiled.dateTo)),
      },
      LeaveOption: {
        Id: viewItems.filing.leaveOption.id,
        Name: values.LeaveOption.Name ? values.LeaveOption.Name : viewItems.filing.leaveOption.name,
        Type: viewItems.filing.leaveOption.type,
        Amount: viewItems.filing.leaveOption.amount,
      },
      Reason: values.Reason ? values.Reason : singleItem.filing.reason,
    });
  };

  const onHandleBack = () => {
    if (editForm.isTouched()) {
      setOpenConfirmation(ModalNames.DiscardConfirmation);
    } else {
      props.setViewDetailsOpenDialog(ModalNames.View, {
        viewItems: singleItem,
        tab: props.viewDetailsActiveTab,
      });
      props.setViewTrigger(false);
      props.setTrigger(false);
      props.setFiles("edit", []);
      editForm.reset();
    }

    props.setError("");
  };

  useSetTimer(() => props.setError(""), opened);

  return (
    <Fragment>
      <Modal
        opened={opened}
        onClose={onHandleBack}
        header="Edit Request"
        formProps={{ id: "edit-request-cto", onSubmit: editForm.onSubmit(handleSubmit) }}
        footer={<ModalFooterButton formId="edit-request-cto" handleClose={onHandleBack} labelSubmit="Update" />}>
        <Stack className="w-full h-full">
          <ErrorNotification message="Alert" errors={error} />
          <DateRangePickerInput
            fl="Leave Period"
            direction="row"
            isDisabled
            dateValue={dateDuration}
            addAsterisk
            setDateValue={(date) => {
              setDateDuration(date);
              editForm.setFieldValue("DateFiled.DateFrom", date[0]!);
              editForm.setFieldValue("DateFiled.DateTo", date[1]!);
              editForm.clearFieldError(["DateFiled.DateFrom"]);
              editForm.clearFieldError(["DateFiled.DateTo"]);
            }}
            dateErrors={{
              DateFrom: editForm.errors["DateFiled.DateFrom"],
              DateTo: editForm.errors["DateFiled.DateTo"],
            }}
            numberOfMonths={1}
            minDate={DateTimeUtils.isoToDateDash(String(cutoff?.dateRange?.dateFrom))}
          />
          <FormGroup>
            <Select
              withAsterisk
              isDisabled
              label="Leave option"
              placeholder="Enter leave option"
              defaultValue={String(viewItems.filing.leaveOption.id)}
              data={leaveOptions?.items
                ?.slice()
                .reverse()
                .map((items: LeaveOption) => ({
                  value: String(items.id),
                  label: items.name,
                  amount: items.amount,
                }))}
            />
            <TextInput
              maxLength={14}
              code="cto"
              label="Reference No."
              placeholder="Enter reference no."
              {...editForm.getInputProps("ReferenceNo")}
              key={editForm.key("ReferenceNo")}
            />
          </FormGroup>
          <TextArea
            withAsterisk
            label="Reason"
            placeholder="Enter a reason"
            value={editForm.values.Reason || ""}
            onChange={(event) => {
              editForm.setFieldValue("Reason", event.target.value);
              editForm.clearFieldError("Reason");
            }}
            error={editForm.errors.Reason}
          />
          <FileAttachment
            required
            label={"Attachment"}
            multiple={true}
            maxFiles={10}
            lz="md"
            setFieldError={(msg) => editForm.setFieldError("FileAttachment", msg)}
            clearFieldError={() => editForm.clearFieldError("FileAttachment")}
            value={props.files["edit"]}
            errors={editForm.errors.FileAttachment}
            {...editForm.getInputProps("UploadedFile")}
            onChange={(fileList) => {
              props.setFiles("edit", fileList);
              if (files.length > 0) {
                setFiles(fileList);
              }
              editForm.setFieldValue("FileAttachment", fileList.length ? fileList : []);
              editForm.setFieldValue("UploadedFile", fileList.length ? fileList : undefined);
            }}
          />
        </Stack>
      </Modal>
    </Fragment>
  );
}
