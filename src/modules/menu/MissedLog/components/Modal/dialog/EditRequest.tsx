/**
 * @version    HRDotNet(v.2.0.0)
 * @author     Hersvin Fred De La Cruz Labastida
 */

import { Stack } from "@mantine/core";
import { useMissedLogStore } from "../../../store/main";
import { UpdateMissedLog } from "../../../assets/Values";
import { DateTimeUtils } from "@shared/utils/DateTimeUtils";
import {
  DatePickerInput,
  TimePickerInput,
  Select,
  TextArea,
  Modal,
  TextInput,
  FormGroup,
  FileAttachment,
} from "@shared/components";
import { appendFormData } from "@shared/hooks/useAppendForm";
import ModalFooterButton from "@shared/ui/modals/footer";
import { ModalNames } from "@shared/assets/enums/Modal";
import ErrorNotification from "@shared/components/error-toast";
import { useEffect, useMemo, useRef } from "react";
import { appendHistoryItem, generateHistoryItem } from "@shared/utils/useHistory";
import { useAuthGlobalStore } from "@shared/store/auth";
import { getChangedFields } from "@shared/hooks/useCheckChangeFields";
import { placeholder } from "shared/assets/data/placeholder.json";
import { FileName } from "../../../constant";
import { diffAttachments } from "@shared/utils/editAttachmentUtils";
import { fieldDisplayNames, FieldKey, handleFormatName, logTypeArray } from "@shared/utils/sharedUtils";
import { EditRequestProps } from "../../../models";
import { useProfileQuery } from "@shared/api/lookups";

export default function EditRequest({ form }: EditRequestProps) {
  const store = useMissedLogStore();
  const { token } = useAuthGlobalStore();

  const { data: profile } = useProfileQuery();
  const employeeName = profile?.personalInformation.name;
  const formatName = handleFormatName(employeeName);

  const newFiles = store.files[FileName.Edit] ?? [];

  const isReturningFromSummary = useRef(false);

  const handleOpen = store.openDialog === ModalNames.Edit;

  useEffect(() => {
    if (!handleOpen || !store.singleItem) return;

    if (isReturningFromSummary.current && !store.isEditSubmitted) {
      isReturningFromSummary.current = false;
      return;
    }

    isReturningFromSummary.current = false;
    store.setIsEditSubmitted(false);

    store.setIsEditDiscarded(false);

    store.setFiles(FileName.Edit, []);

    const rawAttachment = store.singleItem?.filing?.fileAttachment;

    const attachments = typeof rawAttachment === "string" ? JSON.parse(rawAttachment) : rawAttachment;

    if (!Array.isArray(attachments) || attachments.length === 0) {
      store.setFiles(FileName.Edit, []);

      form.setValues({
        Reason: store.singleItem.filing.reason,
        ReferenceNo: store.singleItem.filing.referenceNo,
        FileAttachment: [],
        DateFiled: DateTimeUtils.getIsoDateToIso(String(store.singleItem.filing.dateFiled)),
        LogType: {
          Id: store.singleItem.filing.logType.id,
          Name: store.singleItem.filing.logType.name,
        },
        TimeInOut: store.singleItem.filing.timeInOut,
      });
      return;
    }

    const fetchFileAsFile = async (file: any) => {
      try {
        const response = await fetch(`/Uploads/ML/${file.path}`, {
          headers: { Authorization: `Bearer ${token}` },
        });

        if (!response.ok) throw new Error(`Failed to fetch ${file.name}, status: ${response.status}`);

        const blob = await response.blob();
        const blobContent = new Uint8Array(file.fileSize);
        const loadedFile = new File([blobContent], file.name, {
          type: blob.type || "application/octet-stream",
        });

        return loadedFile;
      } catch (err) {
        return null;
      }
    };

    Promise.all(attachments.map(fetchFileAsFile)).then((loadedFiles) => {
      const validFiles = loadedFiles.filter(Boolean) as File[];

      store.setFiles(FileName.Edit, validFiles);

      form.setValues({
        Reason: store.singleItem.filing.reason,
        ReferenceNo: store.singleItem.filing.referenceNo,
        FileAttachment: validFiles,
        DateFiled: DateTimeUtils.getIsoDateToIso(String(store.singleItem.filing.dateFiled)),
        LogType: {
          Id: store.singleItem.filing.logType.id,
          Name: store.singleItem.filing.logType.name,
        },
        TimeInOut: store.singleItem.filing.timeInOut,
      });
    });
  }, [handleOpen, store.singleItem, store.isEditDiscarded]);

  const handleUpdate = (values: typeof form.values) => {
    isReturningFromSummary.current = true;

    const formData = new FormData();
    store.setOpenDialog(ModalNames.Empty);

    const newFields = {
      DateFiled: DateTimeUtils.isoToDateWord(String(values.DateFiled)),
      LogType: values.LogType.Name,
      TimeInOut: values.TimeInOut,
      Reason: values.Reason,
      ReferenceNo: values.ReferenceNo ?? "",
    };

    const oldFields = {
      DateFiled: DateTimeUtils.isoToDateWord(String(store.singleItem.filing.dateFiled)),
      LogType: store.singleItem.filing.logType.name,
      TimeInOut: store.singleItem.filing.timeInOut,
      Reason: store.singleItem.filing.reason,
      ReferenceNo: store.singleItem.filing.referenceNo ?? "",
    };

    const changedFields = getChangedFields(newFields, oldFields, ["ReferenceNo"]);

    const originalAttachments =
      typeof store.singleItem?.filing?.fileAttachment === "string"
        ? JSON.parse(store.singleItem.filing.fileAttachment)
        : store.singleItem?.filing?.fileAttachment || [];

    const attachmentChanges = (() => {
      const originalNames: string[] = originalAttachments.map((f: any) => f.name);
      const newNames: string[] = newFiles.map((f: File) => f.name);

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

          if (key === FieldKey.TimeInOut) {
            return `${displayKey}: from "${DateTimeUtils.isoToTimeSecondToPMAM(from)}" into "${DateTimeUtils.isoToTimeSecondToPMAM(to)}"`;
          }

          if (key === FieldKey.MLDateFiled) {
            return `${fieldDisplayNames.MLDateFiled}: from "${DateTimeUtils.getIsoDateWord(from)}" into "${DateTimeUtils.getIsoDateWord(to)}"`;
          }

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

    const generateEditLog = generateHistoryItem(
      readableChanges || "No changes detected",
      formatName,
      "Edited",
      DateTimeUtils.getIsoDateWord(form.getValues().DateFiled!)
    );

    const editLog = appendHistoryItem(store.singleItem.editLog, generateEditLog);

    store.setRequestData({
      ...values,
      DateFiled: values.DateFiled
        ? DateTimeUtils.getIsoDateToIso(String(values.DateFiled))
        : store.singleItem.filing.dateFiled,
      LogType: {
        Id: values.LogType.Id ? values.LogType.Id : store.singleItem.filing.logType.id,
        Name: values.LogType.Name ? values.LogType.Name : store.singleItem.filing.logType.name,
      },
      TimeInOut: values.TimeInOut ? values.TimeInOut : store.singleItem.filing.timeInOut,
      Reason: values.Reason ? values.Reason : store.singleItem.filing.reason,
      ReferenceNo: values.ReferenceNo !== undefined ? values.ReferenceNo : store.singleItem.filing.referenceNo,
    });

    appendFormData(formData, {
      ...values,
      ...UpdateMissedLog(store.singleItem),
      DateFiled: values.DateFiled
        ? DateTimeUtils.getIsoDateToIso(String(values.DateFiled))
        : store.singleItem.filing.dateFiled,
      LogType: {
        Id: values.LogType.Id ? values.LogType.Id : store.singleItem.filing.logType.id,
        Name: values.LogType.Name ? values.LogType.Name : store.singleItem.filing.logType.name,
      },
      TimeInOut: values.TimeInOut ? values.TimeInOut : store.singleItem.filing.timeInOut,
      Reason: values.Reason ? values.Reason : store.singleItem.filing.reason,
      ReferenceNo: values.ReferenceNo !== undefined ? values.ReferenceNo : store.singleItem.filing.referenceNo,
      EditLog: editLog,
    });

    newFiles.forEach((file) => formData.append("UploadedFile", file));
    newFiles.forEach((file) => formData.append("FileAttachment", file));
    store.setFormData(formData);

    store.setError("");
    store.setOpenDialog(ModalNames.Empty);
    store.setOpenConfirmation(ModalNames.Edit);
  };

  const checkIsDirty = (values: typeof form.values) => {
    const newFields = {
      DateFiled: DateTimeUtils.isoToDateWord(String(values.DateFiled)),
      LogType: values.LogType.Name,
      TimeInOut: DateTimeUtils.halfDayHour(values.TimeInOut),
      Reason: values.Reason,
      ReferenceNo: values.ReferenceNo,
    };

    const oldFields = {
      DateFiled: DateTimeUtils.isoToDateWord(String(store.singleItem.filing.dateFiled)),
      LogType: store.singleItem.filing.logType.name,
      TimeInOut: DateTimeUtils.halfDayHour(store.singleItem.filing.timeInOut),
      Reason: store.singleItem.filing.reason,
      ReferenceNo: store.singleItem.filing.referenceNo,
    };

    const fieldsChanged = Object.keys(getChangedFields(newFields, oldFields, ["ReferenceNo"])).length > 0;

    const attachmentDiff = diffAttachments(store.singleItem?.filing?.fileAttachment, newFiles);

    return fieldsChanged || attachmentDiff.hasChanges;
  };

  const isDirty = useMemo(() => checkIsDirty(form.values), [form.values, store.singleItem]);

  const handleClose = () => {
    if (isDirty) {
      store.setOpenConfirmation(ModalNames.DiscardConfirmation);
      return;
    }

    form.reset();
    store.setFiles(FileName.Edit, []);

    store.setViewDetailsOpenDialog(ModalNames.View, {
      viewItems: store.singleItem,
      tab: store.viewDetailsActiveTab,
    });

    store.setOpenDialog(ModalNames.View);

    form.clearErrors();
    store.setError("");
  };

  const formId = "edit-request-missedLog";

  return (
    <Modal
      size="xl"
      opened={handleOpen}
      onClose={handleClose}
      header="Edit Request"
      formProps={{ id: formId, onSubmit: form.onSubmit(handleUpdate) }}
      footer={<ModalFooterButton formId={formId} handleClose={handleClose} labelSubmit="Update" />}>
      <Stack className="w-full h-full">
        <ErrorNotification status="danger" message={"Alert"} errors={store.error} />
        <FormGroup>
          <DatePickerInput
            required
            label={placeholder.missedLogDate.label}
            value={form.values.DateFiled ? form.values.DateFiled : store.singleItem.filing.dateFiled!}
            setValue={(value) => {
              form.setValues({ DateFiled: DateTimeUtils.getIsoDateToIso(String(value)).toString() });
            }}
          />
          <TextInput
            size="md"
            radius="md"
            label={placeholder.referenceNo.label}
            placeholder={placeholder.referenceNo.placeholder}
            maxLength={14}
            className="w-full sm:w-1/2"
            key={form.key("ReferenceNo")}
            {...form.getInputProps("ReferenceNo")}
            onBlur={(e) => form.setFieldValue("ReferenceNo", e.target.value.trim() || "")}
          />
        </FormGroup>

        <FormGroup>
          <Select
            withAsterisk
            label={placeholder.logType.label}
            placeholder={placeholder.logType.placeholder}
            defaultValue={
              form.values.LogType.Id ? String(form.values.LogType.Id) : String(store.singleItem.filing.logType.id)
            }
            data={logTypeArray}
            onChange={(selectedValue) => {
              if (!selectedValue) return;

              const selectedOption = logTypeArray.find((option) => option.value === selectedValue);
              form.setFieldValue("LogType", { Id: Number(selectedOption?.value), Name: selectedOption?.label! });
            }}
            value={form.values.LogType.Id ? String(form.values.LogType.Id) : String(store.singleItem.filing.logType.id)}
            allowDeselect={false}
            error={String(form.errors.LogTypeId === undefined ? "" : form.errors.LogTypeId)}
          />

          <TimePickerInput
            required
            size="md"
            label={placeholder.logTime.label}
            value={form.values.TimeInOut ? form.values.TimeInOut : store.singleItem.filing.timeInOut!}
            setValue={(e) => form.setValues({ TimeInOut: e! })}
          />
        </FormGroup>

        <TextArea
          withAsterisk
          label={placeholder.reason.label}
          placeholder={placeholder.reason.placeholder}
          name={placeholder.reason.name}
          value={form.values.Reason || ""}
          onChange={(event) => {
            form.setFieldValue("Reason", event.target.value);
            form.clearFieldError("Reason");
          }}
          error={form.errors.Reason}
          onBlur={(e) => form.setFieldValue("Reason", e.target.value.trim() || "")}
        />

        <FileAttachment
          required
          label={placeholder.attachment.label}
          multiple={true}
          maxFiles={10}
          lz="md"
          value={newFiles}
          errors={form.errors.FileAttachment}
          onChange={(fileList) => {
            store.setFiles(FileName.Edit, fileList);

            form.setFieldValue("FileAttachment", fileList.length ? fileList : []);
            form.setFieldValue("UploadedFile", fileList.length ? fileList : undefined);
          }}
        />
      </Stack>
    </Modal>
  );
}
