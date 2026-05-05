/**
 * @version    HRDotNet(v.2.0.0)
 * @author     Hersvin Fred De La Cruz Labastida
 */

import { Fragment, useEffect, useState } from "react";
import { Group, ScrollArea, Stack } from "@mantine/core";
import { ModalProps } from "@shared/assets/types/Modal";
import { DateTimeUtils } from "@shared/utils/DateTimeUtils";
import { TimePickerInput, TextArea, TextInput, Modal, FileAttachment, FormGroup } from "@shared/components";
import { useEditRequestOTForm } from "@shared/hooks/useForm/OT";
import { ModalNames } from "@shared/assets/enums/Modal";
import { useOvertimeStore } from "../../../store";
import { SingleDataOvertime } from "../../../assets/Values";
import ErrorNotification from "@shared/components/error-toast";
import ModalFooterButton from "@shared/ui/modals/footer";
import { appendFormData } from "@shared/hooks/useAppendForm";
import { FieldType } from "@shared/components/input-fields/text-input";
import { useSetTimer } from "@shared/utils/SetTimer";
import { getChangedFields } from "@shared/hooks/useCheckChangeFields";
import { appendHistoryItem, generateHistoryItem } from "@shared/utils/useHistory";
import NewRequestOTDate from "./OvertimeDate/NewRequestOTDate";
import { useProfileQuery } from "@shared/api/lookups";
import { fieldDisplayNames, FieldKey, handleFormatName } from "@shared/utils/sharedUtils";
import { suggestedOvertimeDate } from "../../../models/response";

type EditRequestFormValues = ReturnType<typeof useEditRequestOTForm>;

interface EditRequestProps extends ModalProps {
  editForm: EditRequestFormValues;
}

export default function EditRequest({ opened, editForm }: EditRequestProps) {
  const {
    singleItem,
    viewItems,
    error,
    setError,
    setOpenDialog,
    setFormData,
    setRequestData,
    setOpenConfirmation,
    otDate,
    setOtDate,
    clearFiles,
    ...props
  } = useOvertimeStore();

  const { data: profile } = useProfileQuery();

  const employeeName = profile?.personalInformation.name;
  const formatName = handleFormatName(employeeName);
  const [open, setOpen] = useState(false);
  const [files, setFiles] = useState<File[]>([]);
  const [storedFiles, setStoredFiles] = useState(0);
  const [storedEditFiles, setStoredEditFiles] = useState(0);
  const editFiles = props.files["edit"] ?? [];

  useEffect(() => {
    if (viewItems) {
      editForm.setValues({
        DateFiled: singleItem.filing.dateFiled,
        Schedule: {
          ...editForm.values.Schedule,
          Id: singleItem.filing.shiftSchedule.id,
          Name: singleItem.filing.shiftSchedule.name,
          IsPremium: singleItem.filing.shiftSchedule.isPremium,
          ShiftType: singleItem.filing.shiftSchedule.shiftType.shiftType,
          ShiftTypeId: singleItem.filing.shiftSchedule.shiftType.shiftTypeId,
        },
        Requested: {
          TimeIn: DateTimeUtils.timeSecondsSetZeroSeconds(
            DateTimeUtils.timeWithSeconds(viewItems.filing.requested.dateFrom)
          ),
          TimeOut: DateTimeUtils.timeSecondsSetZeroSeconds(
            DateTimeUtils.timeWithSeconds(viewItems.filing.requested.dateTo)
          ),
        },
        Actual: {
          TimeIn: viewItems.filing.actual.dateFrom,
          TimeOut: viewItems.filing.actual.dateTo,
        },
        ReferenceNo: singleItem.filing.referenceNo,
        Reason: singleItem.filing.reason,
      });
    }
  }, [viewItems, singleItem]);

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
  }, [singleItem]);

  const handleUpdate = (values: typeof editForm.values) => {
    const formData = new FormData();
    const serializeFiles = (fileArray: File[]) => fileArray.length;
    const newFields = {
      OTDate: DateTimeUtils.getIsoDateWord(String(values.DateFiled)),
      "OT From": DateTimeUtils.isoToTimeSecondToPMAM(values.Requested.TimeIn),
      "OT To": DateTimeUtils.isoToTimeSecondToPMAM(values.Requested.TimeOut),
      Reason: values.Reason,
      ReferenceNo: values.ReferenceNo,
      FileAttachment: serializeFiles(files),
      UploadedFile: serializeFiles(editFiles),
    };

    const oldFields = {
      OTDate: DateTimeUtils.getIsoDateWord(String(viewItems.filing.dateFiled)),
      "OT From": DateTimeUtils.getIsoTimeDefaultWithUnits(viewItems.filing.requested.dateFrom),
      "OT To": DateTimeUtils.getIsoTimeDefaultWithUnits(viewItems.filing.requested.dateTo),
      Reason: viewItems.filing.reason,
      ReferenceNo: singleItem.filing.referenceNo,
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
    const dateToHistory = DateTimeUtils.getIsoDateWord(editForm.getValues().DateFiled!);

    const generateEditLog = generateHistoryItem(
      readableChanges || "No changes detected",
      formatName,
      "Edited",
      dateToHistory
    );

    const editLog = appendHistoryItem(singleItem.editLog!, generateEditLog);

    setOpenDialog(ModalNames.Empty);
    setRequestData({
      DateFiled: values.DateFiled ? values.DateFiled : DateTimeUtils.getIsoDateWord(viewItems.filing.dateFiled),
      Requested: {
        TimeIn: values.Requested.TimeIn,
        TimeOut: values.Requested.TimeOut,
      },
      Actual: {
        TimeIn: values.Actual.TimeIn,
        TimeOut: values.Actual.TimeOut,
      },
      ShiftDate: values.Schedule.Date ? values.Schedule.Date : singleItem.filing.dateFiled,
      Shift: values.Schedule.Name ? values.Schedule.Name : singleItem.filing.shiftSchedule.name,
      Reference: values.ReferenceNo !== undefined ? values.ReferenceNo : singleItem.filing.referenceNo,
    });
    appendFormData(formData, {
      ...values,
      ...SingleDataOvertime(viewItems),
      DateFiled: values.DateFiled ? values.DateFiled : DateTimeUtils.getIsoDateWord(viewItems.filing.dateFiled),
      Requested: {
        TimeIn: values.Requested.TimeIn
          ? values.Requested.TimeIn
          : DateTimeUtils.timeWithSeconds(viewItems.filing.requested.dateFrom),
        TimeOut: values.Requested.TimeOut
          ? values.Requested.TimeOut
          : DateTimeUtils.timeWithSeconds(viewItems.filing.requested.dateTo),
      },
      Actual: {
        TimeIn: values.Actual.TimeIn
          ? DateTimeUtils.timeWithSeconds(values.Actual.TimeIn)
          : viewItems.filing.actual.dateFrom,
        TimeOut: values.Actual.TimeOut
          ? DateTimeUtils.timeWithSeconds(values.Actual.TimeOut)
          : viewItems.filing.actual.dateTo,
      },
      ShiftType: {
        ShiftType: values.Schedule.ShiftType ?? singleItem.filing.shiftSchedule.shiftType.shiftType,
        ShiftTypeId: values.Schedule.ShiftTypeId ?? singleItem.filing.shiftSchedule.shiftType.shiftTypeId,
      },
      Schedule: {
        Id: values.Schedule.Id ? values.Schedule.Id : singleItem.filing.shiftSchedule.id,
        Name: values.Schedule.Name ? values.Schedule.Name : singleItem.filing.shiftSchedule.name,
        Date: values.Schedule.Date ? values.Schedule.Date : singleItem.filing.shiftSchedule.date,
        TimeIn: values.Schedule.TimeIn ? values.Schedule.TimeIn : singleItem.filing.shiftSchedule.timeIn,
        TimeOut: values.Schedule.TimeOut ? values.Schedule.TimeOut : singleItem.filing.shiftSchedule.timeOut,
        BreakTimeIn: values.Schedule.BreakTimeIn
          ? values.Schedule.BreakTimeIn
          : singleItem.filing.shiftSchedule.breakTimeIn,
        BreakTimeOut: values.Schedule.BreakTimeOut
          ? values.Schedule.BreakTimeOut
          : singleItem.filing.shiftSchedule.breakTimeOut,
        IsPremium: values.Schedule.IsPremium ?? singleItem.filing.shiftSchedule.isPremium,
        ShiftType: values.Schedule.ShiftType ?? singleItem.filing.shiftSchedule.shiftType.shiftType,
        ShiftTypeId: values.Schedule.ShiftTypeId ?? singleItem.filing.shiftSchedule.shiftType.shiftTypeId,
      },
      Reason: values.Reason ? values.Reason.trim() : viewItems.filing.reason,
      FileAttachment: files.length <= 0 ? "" : singleItem.filing.fileAttachment,
      ReferenceNo: values.ReferenceNo !== undefined ? values.ReferenceNo : singleItem.filing.referenceNo,

      EditLog: editLog,
    });
    editFiles.forEach((file) => formData.append("UploadedFile", file));
    setFormData(formData);
    setOpenConfirmation(ModalNames.Edit);
  };

  const handleClose = () => {
    if (editForm.isTouched() || otDate.otDate) {
      setOpenConfirmation(ModalNames.DiscardConfirmation);
    } else {
      props.setViewDetailsOpenDialog(ModalNames.View, {
        viewItems: singleItem,
        tab: props.viewDetailsActiveTab,
      });

      setError("");
      setOtDate({ otDate: "", shiftSchedule: "", actualIn: "", actualOut: "" });
      props.setSelectedOtDate(suggestedOvertimeDate["items"][0]);
    }
  };

  useSetTimer(() => setError(""), opened);

  return (
    <Fragment>
      <Modal
        opened={opened}
        onClose={handleClose}
        header="Edit Request"
        formProps={{
          id: "edit-request-overtime",
          onSubmit: editForm.onSubmit(handleUpdate),
        }}
        footer={<ModalFooterButton formId="edit-request-overtime" handleClose={handleClose} labelSubmit="Update" />}>
        <ScrollArea className="w-full" h="70vh" type="never">
          <Stack className="w-full h-full">
            <ErrorNotification errors={error} />
            <Group className="w-full">
              <NewRequestOTDate
                opened={open}
                onClose={() => setOpen(false)}
                selectedRecord={props.selectedOtDate}
                setSelectedRecord={(data) => {
                  props.setSelectedOtDate(data!);
                }}
                onSelect={(record) => {
                  editForm.setValues({
                    DateFiled: DateTimeUtils.getIsoDateToDash(record?.date!),
                    Schedule: {
                      Id: record?.schedule.id!,
                      Name: record?.schedule.name!,
                      Date: DateTimeUtils.getIsoDateToDash(record?.schedule.date!),
                      TimeIn: record?.schedule.timeIn!,
                      TimeOut: record?.schedule.timeOut!,
                      BreakTimeIn: record?.schedule.breakTimeIn!,
                      BreakTimeOut: record?.schedule.breakTimeOut!,
                      IsPremium: record?.schedule.isPremium!,
                      ShiftType: record?.schedule.shiftType.shiftType!,
                      ShiftTypeId: record?.schedule.shiftType.shiftTypeId!,
                    },
                    Actual: {
                      TimeIn: record?.actual.dateFrom!,
                      TimeOut: record?.actual.dateTo!,
                    },
                  });
                  setOtDate({
                    otDate: DateTimeUtils.isoToDateWord(record?.schedule.date!),
                    shiftSchedule: record?.schedule.name!,
                    actualIn: DateTimeUtils.timeWithSeconds(record?.actual.dateFrom!),
                    actualOut: DateTimeUtils.timeWithSeconds(record?.actual.dateTo!),
                  });
                  setOpen(false);
                }}
              />
              <FormGroup>
                <TextInput
                  withAsterisk
                  label="Overtime Date"
                  placeholder="Enter overtime date"
                  value={otDate.otDate ? otDate.otDate : DateTimeUtils.getIsoDateWord(viewItems.filing.dateFiled)}
                  onClickLookUp={() => setOpen(true)}
                  type={FieldType.LookUp}
                />
                <TextInput
                  isDisabled
                  label="Schedule"
                  value={otDate.shiftSchedule ? otDate.shiftSchedule : viewItems.filing.shiftSchedule.name}
                />
              </FormGroup>
              <FormGroup>
                <TextInput
                  isDisabled
                  label="Actual OT In"
                  value={
                    otDate.actualIn
                      ? DateTimeUtils.isoToTimeSecondToPMAM(otDate.actualIn!)
                      : DateTimeUtils.getIsoTimeDefaultWithUnits(viewItems.filing.actual.dateFrom)
                  }
                />

                <TextInput
                  isDisabled
                  label="Actual OT Out"
                  value={
                    otDate.actualOut
                      ? DateTimeUtils.isoToTimeSecondToPMAM(otDate.actualOut)
                      : DateTimeUtils.getIsoTimeDefaultWithUnits(viewItems.filing.actual.dateTo)
                  }
                />
              </FormGroup>
              <FormGroup>
                <TimePickerInput
                  label="OT From"
                  size="md"
                  value={
                    editForm.values.Requested.TimeIn
                      ? editForm.values.Requested.TimeIn
                      : DateTimeUtils.timeWithSeconds(viewItems.filing.requested.dateFrom)
                  }
                  setValue={(time) => editForm.setFieldValue("Requested.TimeIn", time!)}
                  withDropdown
                  required
                  {...editForm.getInputProps("Requested.TimeIn")}
                  key={editForm.key("Requested.TimeIn")}
                />
                <TimePickerInput
                  label="OT To"
                  size="md"
                  value={
                    editForm.values.Requested.TimeOut
                      ? editForm.values.Requested.TimeOut
                      : DateTimeUtils.timeWithSeconds(viewItems.filing.requested.dateTo)
                  }
                  setValue={(time) => editForm.setFieldValue("Requested.TimeOut", time!)}
                  withDropdown
                  required
                  {...editForm.getInputProps("Requested.TimeOut")}
                  key={editForm.key("Requested.TimeOut")}
                />
              </FormGroup>
              <TextInput
                label="Reference No."
                placeholder="Enter reference no."
                maxLength={14}
                key={editForm.key("ReferenceNo")}
                {...editForm.getInputProps("ReferenceNo")}
                onBlur={(e) => editForm.setFieldValue("ReferenceNo", e.target.value.trim() || "")}
              />
              <TextArea
                label="Reason"
                placeholder="Enter Reason"
                withAsterisk
                rows={3}
                className="w-full"
                value={editForm.values.Reason || ""}
                onChange={(event) => {
                  editForm.setFieldValue("Reason", event.target.value);
                  editForm.clearFieldError("Reason");
                }}
                error={editForm.errors.Reason}
                classNames={{ input: "poppins" }}
                size={"md"}
                styles={{ label: { color: "#6d6d6d", fontSize: "16px" } }}
              />
              <FileAttachment
                lz="md"
                required
                maxFiles={10}
                multiple={true}
                label="Attachment"
                value={editFiles}
                setFieldError={(msg) => editForm.setFieldError("FileAttachment", msg)}
                clearFieldError={() => editForm.clearFieldError("FileAttachment")}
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
            </Group>
          </Stack>
        </ScrollArea>
      </Modal>
    </Fragment>
  );
}
