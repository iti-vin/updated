/**
 * @version    HRDOffsetNet(v.2.0.0)
 * @author     Hersvin Fred De La Cruz Labastida
 */

import { Fragment, useEffect, useState } from "react";
import { Group, Stack } from "@mantine/core";
import { DateTimeUtils } from "@shared/utils/DateTimeUtils";
import { ModalProps } from "@shared/assets/types/Modal";
import { FileAttachment, FormGroup, Modal, TextArea, TextInput, TimePickerInput } from "@shared/components";
import { useEditRequestOffForm } from "@shared/hooks/useForm/OFF";
import { ModalNames } from "@shared/assets/enums/Modal";
import { useOffsetStore } from "../../../store";
import { useSetTimer } from "@shared/utils/SetTimer";
import { SingleDataOffset } from "../../../assets/Values";
import ErrorNotification from "@shared/components/error-toast";
import ModalFooterButton from "@shared/ui/modals/footer";
import { appendFormData } from "@shared/hooks/useAppendForm";
import { FieldType } from "@shared/components/input-fields/text-input";
import { getChangedFields } from "@shared/hooks/useCheckChangeFields";
import { appendHistoryItem, generateHistoryItem } from "@shared/utils/useHistory";
import { useProfileQuery } from "@shared/api/lookups";
import { handleFormatName } from "@shared/utils/sharedUtils";
import OffsetDateLookup from "./OffsetDate/OffsetDateLookup";

type EditRequestFormValues = ReturnType<typeof useEditRequestOffForm>;

interface Props extends ModalProps {
  editForm: EditRequestFormValues;
}

export default function EditRequest({ opened, editForm }: Props) {
  const {
    setFormData,
    setRequestData,
    setOpenDialog,
    setOpenConfirmation,
    setError,
    selectedOffDate,
    setSelectedOffDate,
  } = useOffsetStore();
  const { offDate, error, singleItem, viewItems, viewDetailsActiveTab, ...props } = useOffsetStore();

  const { data: profile } = useProfileQuery();
  const employeeName = profile?.personalInformation.name;
  const formatName = handleFormatName(employeeName);
  const [open, setOpen] = useState<boolean>(false);
  const [files, setFiles] = useState<File[]>([]);
  const [storedFiles, setStoredFiles] = useState(0);
  const [storedEditFiles, setStoredEditFiles] = useState(0);
  const editFiles = props.files["edit"] ?? [];
  const [uploadedFileError, setUploadedFileError] = useState("");

  useEffect(() => {
    if (opened && viewItems && !editForm.isTouched()) {
      editForm.setValues({
        DateFiled: singleItem.filing.dateFiled,
        Schedule: {
          ...editForm.values.Schedule,
          Id: singleItem.filing.shiftSchedule.id,
          Name: singleItem.filing.shiftSchedule.name,
          ShiftType: singleItem.filing.shiftSchedule.shiftType,
          ShiftTypeId: singleItem.filing.shiftSchedule.shiftTypeId,
        },
        Reason: singleItem.filing.reason,
        ReferenceNo: singleItem.filing.referenceNo ?? "",
        Requested: {
          TimeIn: DateTimeUtils.timeSecondsSetZeroSeconds(
            DateTimeUtils.timeWithSeconds(viewItems.filing.requested.dateFrom)
          ),
          TimeOut: DateTimeUtils.timeSecondsSetZeroSeconds(
            DateTimeUtils.timeWithSeconds(viewItems.filing.requested.dateTo)
          ),
        },
        Actual: {
          TimeIn: DateTimeUtils.timeSecondsSetZeroSeconds(
            DateTimeUtils.timeWithSeconds(viewItems.filing.actual.dateFrom)
          ),
          TimeOut: DateTimeUtils.timeSecondsSetZeroSeconds(
            DateTimeUtils.timeWithSeconds(viewItems.filing.actual.dateTo)
          ),
        },
        FileAttachment: editFiles.length > 0 ? editFiles : [],
      });
    }
  }, [opened, viewItems, editFiles, singleItem]);

  useEffect(() => {
    props.setFiles("edit", []);
    if (!singleItem?.filing?.fileAttachment) return;
    const rawAttachment = viewItems.filing.fileAttachment;
    const attachments = typeof rawAttachment === "string" ? JSON.parse(rawAttachment) : rawAttachment;
    if (!Array.isArray(attachments) || attachments.length === 0) {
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
    setStoredEditFiles(mergedFiles.length);
  }, [singleItem]);

  const handleSubmit = (values: typeof editForm.values) => {
    const formData = new FormData();
    if (!hasExistingFiles && !hasNewFiles) {
      setUploadedFileError("Attachment is required.");
      return;
    } else {
      const serializeFiles = (fileArray: File[]) => fileArray.length;
      const normalize = (val: any) => (val ?? "").toString().trim();
      const newFields = {
        "Date Filed": DateTimeUtils.getIsoDateWord(String(values.DateFiled)),
        "Offset Time From": DateTimeUtils.isoToTimeSecondToPMAM(values.Requested.TimeIn),
        "Offset Time To": DateTimeUtils.isoToTimeSecondToPMAM(values.Requested.TimeOut),
        "Actual Offset Time In": DateTimeUtils.isoToTimeSecondToPMAM(values.Actual.TimeIn),
        "Actual Offset Time Out": DateTimeUtils.isoToTimeSecondToPMAM(values.Actual.TimeOut),
        Reason: values.Reason,
        "Reference No": normalize(values.ReferenceNo),
        FileAttachment: serializeFiles(files),
        UploadedFile: serializeFiles(editFiles),
      };

      const oldFields = {
        "Date Filed": DateTimeUtils.getIsoDateWord(String(viewItems.filing.dateFiled)),
        "Offset Time From": DateTimeUtils.getIsoTimeDefaultWithUnits(viewItems.filing.requested.dateFrom),
        "Offset Time To": DateTimeUtils.getIsoTimeDefaultWithUnits(viewItems.filing.requested.dateTo),
        "Actual Offset Time In": DateTimeUtils.getIsoTimeDefaultWithUnits(viewItems.filing.actual.dateFrom),
        "Actual Offset Time Out": DateTimeUtils.getIsoTimeDefaultWithUnits(viewItems.filing.actual.dateTo),
        Reason: viewItems.filing.reason,
        "Reference No": normalize(singleItem.filing.referenceNo),
        FileAttachment: storedFiles,
        UploadedFile: storedEditFiles,
      };

      const changedFields = getChangedFields(newFields, oldFields, ["Reference No"]);
      const isDateChanged = changedFields.hasOwnProperty("Date Filed");
      let filteredChanges = { ...changedFields };

      if (isDateChanged) {
        delete filteredChanges["Actual Offset Time In"];
        delete filteredChanges["Actual Offset Time Out"];
      }
      const readableChanges = [
        ...Object.entries(filteredChanges)
          .filter(([key]) => !["FileAttachment", "UploadedFile", "Actual.TimeIn", "Actual.TimeOut"].includes(key))
          .map(([key, { from, to }]) => {
            const displayKey = key;

            if (key === "Reference No") {
              if (from === "" && to !== "") {
                return `${displayKey}: Added "${to}"`;
              }

              if (from !== "" && to === "") {
                return `${displayKey}: Removed "${from}"`;
              }

              return `${displayKey}: from "${from}" into "${to}"`;
            }

            return `${displayKey}: from "${from}" into "${to}"`;
          }),
        ...(files.length !== storedFiles || editFiles.length !== storedEditFiles
          ? [`${formatName} modified the attachment`]
          : []),
      ].join(", ");
      const dateToHistory = DateTimeUtils.getIsoDateWord(values.DateFiled || singleItem.filing.dateFiled);
      const generateEditLog = generateHistoryItem(
        readableChanges || "No changes detected",
        formatName,
        "Edited",
        dateToHistory
      );

      const editLog = appendHistoryItem(singleItem.editLog!, generateEditLog);

      const { timeIn: reqIn, timeOut: reqOut } = DateTimeUtils.normalizeTimeRange(
        values.Requested.TimeIn,
        values.Requested.TimeOut
      );

      const { timeIn: actIn, timeOut: actOut } = DateTimeUtils.normalizeTimeRange(
        values.Actual.TimeIn,
        values.Actual.TimeOut
      );

      setOpenDialog(ModalNames.Empty);
      setRequestData({
        DateFiled: values.DateFiled ? values.DateFiled : DateTimeUtils.getIsoDateWord(viewItems.filing.dateFiled),
        Requested: {
          TimeIn: reqIn,
          TimeOut: reqOut,
        },
        Actual: {
          TimeIn: actIn,
          TimeOut: actOut,
        },
        Shift: offDate.shiftSchedule ? offDate.shiftSchedule : viewItems.filing.shiftSchedule.name,
        Reference: values.ReferenceNo ?? singleItem.filing.referenceNo,
      });
      appendFormData(formData, {
        ...values,
        ...SingleDataOffset(viewItems),
        DateFiled: values.DateFiled ? values.DateFiled : DateTimeUtils.getIsoDateWord(viewItems.filing.dateFiled),
        Requested: {
          TimeIn: DateTimeUtils.timeSecondsSetZeroSeconds(
            values.Requested.TimeIn
              ? values.Requested.TimeIn
              : DateTimeUtils.timeWithSeconds(viewItems.filing.requested.dateFrom)
          ),
          TimeOut: DateTimeUtils.timeSecondsSetZeroSeconds(
            values.Requested.TimeOut
              ? values.Requested.TimeOut
              : DateTimeUtils.timeWithSeconds(viewItems.filing.requested.dateTo)
          ),
        },
        Actual: {
          TimeIn: DateTimeUtils.timeSecondsSetZeroSeconds(
            values.Actual.TimeIn
              ? values.Actual.TimeIn
              : DateTimeUtils.timeWithSeconds(viewItems.filing.actual.dateFrom)
          ),
          TimeOut: DateTimeUtils.timeSecondsSetZeroSeconds(
            values.Actual.TimeOut
              ? values.Actual.TimeOut
              : DateTimeUtils.timeWithSeconds(viewItems.filing.actual.dateTo)
          ),
        },
        Schedule: {
          Id: values.Schedule.Id,
          Name: values.Schedule.Name,
          Date: values.Schedule.Date || viewItems.filing.shiftSchedule.date,
          TimeIn: values.Schedule.TimeIn || viewItems.filing.shiftSchedule.timeIn,
          TimeOut: values.Schedule.TimeOut || viewItems.filing.shiftSchedule.timeOut,

          BreakTimeIn: values.Schedule.BreakTimeIn,
          BreakTimeOut: values.Schedule.BreakTimeOut,
          IsPremium: values.Schedule.IsPremium,
          ShiftType: values.Schedule.ShiftType,
          ShiftTypeId: values.Schedule.ShiftTypeId,
        },
        Reason: values.Reason ? values.Reason.trim() : viewItems.filing.reason,
        FileAttachment: files.length <= 0 ? "" : singleItem.filing.fileAttachment,
        ReferenceNo: values.ReferenceNo?.trim() ?? "",
        EditLog: editLog,
      });

      editFiles.forEach((file) => formData.append("UploadedFile", file));
      setFormData(formData);
      setOpenConfirmation(ModalNames.Edit);
    }
  };

  const handleClose = () => {
    if (editForm.isTouched()) {
      setOpenConfirmation(ModalNames.DiscardConfirmation);
      setFiles([]);
    } else {
      props.setViewDetailsOpenDialog(ModalNames.View, {
        viewItems: singleItem,
        tab: viewDetailsActiveTab,
      });
    }
    setError("");
  };

  useSetTimer(() => setError(""), opened);
  const dateProps = editForm.getInputProps("Schedule.Id");

  const hasExistingFiles = storedFiles > 0 || storedEditFiles > 0;
  const hasNewFiles = files.length > 0 || editFiles.length > 0;

  return (
    <Fragment>
      <Modal
        opened={opened}
        onClose={handleClose}
        header="Edit Request"
        formProps={{ id: "edit-request-offset", onSubmit: editForm.onSubmit(handleSubmit) }}
        footer={<ModalFooterButton formId="edit-request-offset" handleClose={handleClose} labelSubmit="Update" />}>
        <Stack className="w-full h-full">
          <Group className="w-full">
            <ErrorNotification errors={error} />
            <OffsetDateLookup
              opened={open}
              onClose={() => setOpen(false)}
              selectedRecord={selectedOffDate}
              setSelectedRecord={setSelectedOffDate}
              onSelect={(record: any) => {
                editForm.setFieldValue("DateFiled", DateTimeUtils.getIsoDateWord(record.date));
                editForm.setFieldValue("Schedule.Id", record.schedule.id);
                editForm.setFieldValue("Schedule.Name", record.schedule.name);
                editForm.setFieldValue("Schedule.Date", DateTimeUtils.getIsoDateWord(record.schedule.date));
                editForm.setFieldValue("Schedule.TimeIn", record.schedule.timeIn);
                editForm.setFieldValue("Schedule.TimeOut", record.schedule.timeOut);
                editForm.setFieldValue("Schedule.BreakTimeIn", record.schedule.breakTimeIn);
                editForm.setFieldValue("Schedule.BreakTimeOut", record.schedule.breakTimeOut);
                editForm.setFieldValue("Schedule.IsPremium", record.schedule.isPremium);
                editForm.setFieldValue("Schedule.ShiftType", record.shiftType.name);
                editForm.setFieldValue("Schedule.ShiftTypeId", record.shiftType.id);
                editForm.setFieldValue("Actual.TimeIn", DateTimeUtils.timeWithSeconds(record.actual.dateFrom));
                editForm.setFieldValue("Actual.TimeOut", DateTimeUtils.timeWithSeconds(record.actual.dateTo));

                setSelectedOffDate(record);
                useOffsetStore.getState().setOffDate({
                  offDate: DateTimeUtils.getIsoDateWord(record.date),
                  shiftSchedule: record.schedule.name,
                  actualIn: DateTimeUtils.timeWithSeconds(record.actual.dateFrom),
                  actualOut: DateTimeUtils.timeWithSeconds(record.actual.dateTo),
                });
                setOpen(false);
              }}
            />
            <FormGroup>
              <TextInput
                withAsterisk
                type={FieldType.LookUp}
                value={offDate.offDate ? offDate.offDate : DateTimeUtils.getIsoDateWord(viewItems.filing.dateFiled)}
                label="Offset Date"
                onClickLookUp={() => setOpen(true)}
                error={dateProps.error!}
              />
              <TextInput
                isDisabled
                label="Schedule"
                value={offDate.shiftSchedule ? offDate.shiftSchedule : viewItems.filing.shiftSchedule.name}
              />
            </FormGroup>
            <FormGroup>
              <TimePickerInput
                isDisabled
                withDropdown
                label="Actual Offset In"
                value={
                  offDate.actualIn ? offDate.actualIn : DateTimeUtils.timeWithSeconds(singleItem.filing.actual.dateFrom)
                }
              />
              <TimePickerInput
                isDisabled
                withDropdown
                label="Actual Offset Out"
                value={
                  offDate.actualOut ? offDate.actualOut : DateTimeUtils.timeWithSeconds(singleItem.filing.actual.dateTo)
                }
              />
            </FormGroup>
            <FormGroup>
              <TimePickerInput
                required
                label="Offset From"
                value={
                  editForm.values.Requested.TimeIn
                    ? editForm.values.Requested.TimeIn
                    : DateTimeUtils.timeWithSeconds(singleItem.filing.requested.dateFrom)
                }
                setValue={(time) => {
                  editForm.setFieldValue("Requested.TimeIn", time!);
                }}
                withDropdown
                {...editForm.getInputProps("Requested.TimeIn")}
                error={editForm.errors["Requested.TimeIn"]}
                key={editForm.key("Requested.TimeIn")}
              />
              <TimePickerInput
                required
                label="Offset To"
                value={
                  editForm.values.Requested.TimeOut
                    ? editForm.values.Requested.TimeOut
                    : DateTimeUtils.timeWithSeconds(singleItem.filing.requested.dateTo)
                }
                setValue={(time) => {
                  editForm.setFieldValue("Requested.TimeOut", time!);
                }}
                withDropdown
                {...editForm.getInputProps("Requested.TimeOut")}
                error={editForm.errors["Requested.TimeOut"]}
                key={editForm.key("Requested.TimeOut")}
              />
            </FormGroup>
            <FormGroup>
              <TextInput
                label="Reference No."
                placeholder="Enter reference no."
                maxLength={14}
                {...editForm.getInputProps("ReferenceNo")}
                key={editForm.key("ReferenceNo")}
              />
            </FormGroup>
            <TextArea
              label="Reason"
              placeholder="Enter reason"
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
              errors={editForm.errors.FileAttachment || uploadedFileError}
              setFieldError={(msg) => editForm.setFieldError("FileAttachment", msg)}
              clearFieldError={() => editForm.clearFieldError("FileAttachment")}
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
      </Modal>
    </Fragment>
  );
}
