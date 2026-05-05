import { ScrollArea, Stack } from "@mantine/core";
import { AbbreviatedMonthDateRange, DateTimeUtils } from "@shared/utils/DateTimeUtils";
import { useChangeOfScheduleStore } from "../../../store";
import { useEffect, useMemo, useRef } from "react";
import { TextInput, TextArea, Modal, FormGroup, FileAttachment } from "@shared/components";
import { appendFormData } from "@shared/hooks/useAppendForm";
import ErrorNotification from "@shared/components/error-toast";
import { EditRequestPayload } from "../../../assets/Values";
import { FieldType } from "@shared/components/input-fields/text-input";
import ScheduleListModal from "./ScheduleListModal";
import { SchedulesItems } from "../../../assets/Types";
import ModalFooterButton from "@shared/ui/modals/footer";
import RestDay from "../confirmation/RestDay";
import { useAuthGlobalStore } from "@shared/store/auth";
import { appendHistoryItem, generateHistoryItem } from "@shared/utils/useHistory";
import { getChangedFields } from "@shared/hooks/useCheckChangeFields";
import { placeholder } from "@shared/assets/data/placeholder.json";
import DiscardRequest from "../confirmation/DiscardRequest";
import { EditRequestProps } from "../../../models/form.types";
import { ModalNames } from "@shared/assets/enums/Modal";
import { FileName } from "../../../constant";
import { useProfileQuery } from "@shared/api/lookups";
import { fieldDisplayNames, FieldKey, handleFormatName } from "@shared/utils/sharedUtils";
import { diffAttachments } from "@shared/utils/editAttachmentUtils";
import { FormName, ToastAlert } from "../../../ui/ToastAlert";
import { CheckboxField } from "../../../ui/CheckBoxField";
import { COSDateRangePicker } from "../../../ui/COSDateRangePicker";
import { ScheduleField, ScheduleType } from "../../../shared/ScheduleField";

export default function EditRequest({ form }: EditRequestProps) {
  const store = useChangeOfScheduleStore();

  const { token } = useAuthGlobalStore();

  const { data: profile } = useProfileQuery();

  const employeeName = profile?.personalInformation.name;
  const formatName = handleFormatName(employeeName);

  const isReturningFromSummary = useRef(false);

  const handleOpen = store.openDialog === ModalNames.Edit;

  const newFiles = store.files[FileName.Edit] ?? [];

  const filing = store.singleItem.filing;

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

    store.setRestDayRange([filing.dateFiled.dateFrom ?? null, filing.dateFiled.dateTo ?? null]);

    const rawAttachment = store.singleItem.filing.fileAttachment;

    const attachments = typeof rawAttachment === "string" ? JSON.parse(rawAttachment) : rawAttachment;

    if (!Array.isArray(attachments) || attachments.length === 0) {
      store.setFiles(FileName.Edit, []);

      store.setIsRestDayChecked(filing.requested.isRestDay);

      form.setValues({
        DateFiled: {
          DateFrom: filing.dateFiled.dateFrom,
          DateTo: filing.dateFiled.dateTo,
        },
        Requested: {
          Id: filing.requested.id,
          Name: filing.requested.name,
          IsRestDay: filing.requested.isRestDay,
        },
        Reason: filing.reason,
        ReferenceNo: filing.referenceNo,
        FileAttachment: [],
        UploadedFile: undefined,
      });
      return;
    }

    const fetchFileAsFile = async (file: any) => {
      try {
        const response = await fetch(`/Uploads/COS/${file.path}`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        if (!response.ok) throw new Error(`Failed to fetch ${file.name}, status: ${response.status}`);

        const blob = await response.blob();
        const blobContent = new Uint8Array(file.fileSize ?? blob.size);
        return new File([blobContent], file.name, { type: blob.type || "application/octet-stream" });
      } catch (err) {
        console.error(err);
        return null;
      }
    };
    Promise.all(attachments.map(fetchFileAsFile)).then((loadedFiles) => {
      const validFiles = loadedFiles.filter(Boolean) as File[];

      store.setFiles(FileName.Edit, validFiles);
      store.setIsRestDayChecked(filing.requested.isRestDay);

      form.setValues({
        DateFiled: {
          DateFrom: filing.dateFiled.dateFrom,
          DateTo: filing.dateFiled.dateTo,
        },
        Requested: {
          Id: filing.requested.id,
          Name: filing.requested.name,
          IsRestDay: filing.requested.isRestDay,
        },
        Reason: filing.reason,
        ReferenceNo: filing.referenceNo,
        FileAttachment: validFiles,
        UploadedFile: validFiles,
      });
    });
  }, [handleOpen, store.singleItem, store.isEditDiscarded]);

  const handleUpdate = (values: typeof form.values) => {
    isReturningFromSummary.current = true;

    const formData = new FormData();

    const newFields = {
      DateFrom: DateTimeUtils.isoToDateWord(String(values.DateFiled.DateFrom)),
      DateTo: DateTimeUtils.isoToDateWord(String(values.DateFiled.DateTo)),
      Schedule: values.Requested.Name,
      RestDay: values.Requested.IsRestDay,
      Reason: values.Reason,
      ReferenceNo: values.ReferenceNo ?? "",
    };

    const oldFields = {
      DateFrom: DateTimeUtils.isoToDateWord(String(filing.dateFiled.dateFrom)),
      DateTo: DateTimeUtils.isoToDateWord(String(filing.dateFiled.dateTo)),
      Schedule: filing.requested.name,
      RestDay: filing.requested.isRestDay,
      Reason: filing.reason,
      ReferenceNo: filing.referenceNo ?? "",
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

    const dateFromChange = changedFields[FieldKey.DateFrom];
    const dateToChange = changedFields[FieldKey.DateTo];

    const cosEntry =
      dateFromChange || dateToChange
        ? [
            `${fieldDisplayNames.COSDatePeriod}: from "${AbbreviatedMonthDateRange(
              dateFromChange?.from,
              dateToChange?.from
            )}" into "${AbbreviatedMonthDateRange(dateFromChange?.to, dateToChange?.to)}"`,
          ]
        : [];

    const orderedFields = [FieldKey.Schedule, FieldKey.RestDay, FieldKey.ReferenceNo, FieldKey.Reason];

    const fieldEntries = orderedFields
      .filter((key) => changedFields[key])
      .map((key) => {
        const { from, to } = changedFields[key];
        const displayKey = fieldDisplayNames[key] ?? key;

        if (key === FieldKey.ReferenceNo) {
          if (!from && to) return `${displayKey}: Added "${to}"`;
          if (from && !to) return `${displayKey}: Removed "${from}"`;
          return `${displayKey}: from "${from}" into "${to}"`;
        }

        if (key === FieldKey.RestDay) {
          const fromLabel = from === true || from === "true" ? "Yes" : "No";
          const toLabel = to === true || to === "true" ? "Yes" : "No";
          return `${displayKey}: from "${fromLabel}" into "${toLabel}"`;
        }

        return `${displayKey}: from "${from}" into "${to}"`;
      });

    const readableChanges = [...cosEntry, ...fieldEntries, ...attachmentChanges].join(", ");

    const dateFrom = values.DateFiled.DateFrom;
    const dateTo = values.DateFiled.DateTo;

    const dateFiledFrom = dateFrom ? dateFrom : filing.dateFiled.dateFrom;
    const dateFiledTo = dateTo ? dateTo : filing.dateFiled.dateTo;

    const datePeriodFiled = AbbreviatedMonthDateRange(dateFiledFrom, dateFiledTo);

    const generateEditLog = generateHistoryItem(
      readableChanges || "No changes detected",
      formatName,
      "Edited",
      datePeriodFiled
    );

    const editLog = appendHistoryItem(store.singleItem.editLog, generateEditLog);

    store.setRequestData({
      ...values,
      DateFiled: {
        DateFrom: DateTimeUtils.isoToDateDash(values.DateFiled.DateFrom!),
        DateTo: DateTimeUtils.isoToDateDash(values.DateFiled.DateTo!),
      },
      Requested: {
        Id: values.Requested.Id,
        Name: values.Requested.Name,
        IsRestDay: values.Requested.IsRestDay,
      },
    });

    appendFormData(formData, {
      ...values,
      ...EditRequestPayload(store.singleItem, values),

      EditLog: editLog,

      Requested: {
        Id: values.Requested.Id,
        Name: values.Requested.Name,
        IsRestDay: values.Requested.IsRestDay,
      },
    });

    newFiles.forEach((file) => formData.append("UploadedFile", file));
    newFiles.forEach((file) => formData.append("FileAttachment", file));

    store.setFormData(formData);

    store.setOpenDialog(ModalNames.Empty);
    store.setOpenConfirmation(ModalNames.UpdateConfirmation);
  };

  const checkIsDirty = (values: typeof form.values) => {
    const newFields = {
      DateFrom: DateTimeUtils.isoToDateWord(String(values.DateFiled.DateFrom)),
      DateTo: DateTimeUtils.isoToDateWord(String(values.DateFiled.DateTo)),
      Schedule: values.Requested.Name,
      RestDay: values.Requested.IsRestDay,
      Reason: values.Reason,
      ReferenceNo: values.ReferenceNo,
    };

    const oldFields = {
      DateFrom: DateTimeUtils.isoToDateWord(String(store.singleItem.filing.dateFiled.dateFrom)),
      DateTo: DateTimeUtils.isoToDateWord(String(store.singleItem.filing.dateFiled.dateTo)),
      Schedule: store.singleItem.filing.requested.name,
      RestDay: store.singleItem.filing.requested.isRestDay,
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
      store.setOpenConfirmation(ModalNames.DiscardEdit);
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

  const onHandleSelectSchedule = (values: SchedulesItems[]) => {
    store.setSelectedScheduleRecord(values);

    if (values.length > 0) {
      const first = values[0];

      form.setFieldValue("Requested.Id", first.id);
      form.setFieldValue("Requested.Name", first.name);
    }

    store.setOpenSchedule(false);
  };

  const formId = "edit-request-change-schedule";

  return (
    <Modal
      size="xl"
      header="Edit Request"
      opened={handleOpen}
      onClose={handleClose}
      formProps={{ id: formId, onSubmit: form.onSubmit(handleUpdate) }}
      footer={<ModalFooterButton labelSubmit="Update" handleClose={handleClose} formId={formId} />}>
      <ScrollArea h="70vh" type="never">
        <Stack>
          <ErrorNotification errors={store.error} />

          <ToastAlert
            form={FormName.NewRequest}
            dateFrom={form.values.DateFiled.DateFrom}
            dateTo={form.values.DateFiled.DateTo}
          />

          <FormGroup>
            <COSDateRangePicker
              dateValue={[form.values.DateFiled.DateFrom ?? null, form.values.DateFiled.DateTo ?? null]}
              onDateChange={(dateFrom, dateTo) => {
                form.setFieldValue("DateFiled.DateFrom", dateFrom);
                form.setFieldValue("DateFiled.DateTo", dateTo);
                store.setRestDayRange([dateFrom, dateTo]);
                form.clearFieldError("DateFiled.DateFrom");
                form.clearFieldError("DateFiled.DateTo");
              }}
              dateErrors={{
                DateFrom: form.errors["DateFiled.DateFrom"],
                DateTo: form.errors["DateFiled.DateTo"],
              }}
            />

            <TextInput
              key={form.key("Requested.Id")}
              withAsterisk
              type={FieldType.LookUp}
              code={placeholder.requestSchedule.code}
              label={placeholder.requestSchedule.label}
              placeholder={placeholder.requestSchedule.placeholder}
              value={form.values.Requested.Name || store.singleItem?.filing.requested.name}
              error={typeof form.errors["Requested.Id"] === "string" ? form.errors["Requested.Id"] : undefined}
              onClickLookUp={() => store.setOpenSchedule(true)}
            />
          </FormGroup>

          <ScheduleField type={ScheduleType.TextInput} form={form} />

          <FormGroup>
            <CheckboxField
              label={placeholder.isRestDay.label}
              placeholder={placeholder.isRestDay.placeholder}
              disabled={!form.values.DateFiled.DateFrom || !form.values.DateFiled.DateTo}
              checked={store.isRestDayChecked}
              onToggle={(nextChecked) => {
                if (!store.isRestDayChecked && nextChecked) {
                  store.setOpenConfirmation(ModalNames.RestDayEdit);
                } else {
                  store.setIsRestDayChecked(false);
                  form.setFieldValue("Requested.IsRestDay", false);
                  store.isRestDayFieldFn?.(false);
                }
              }}
            />
            <TextInput
              label={placeholder.referenceNo.label}
              placeholder={placeholder.referenceNo.placeholder}
              maxLength={14}
              key={form.key("ReferenceNo")}
              {...form.getInputProps("ReferenceNo")}
            />
          </FormGroup>

          <TextArea
            withAsterisk
            label={placeholder.reason.label}
            name={placeholder.reason.name}
            placeholder={placeholder.reason.placeholder}
            value={form.values.Reason || ""}
            onChange={(e) => form.setFieldValue("Reason", e.currentTarget.value)}
            error={form.errors.Reason}
          />

          <FileAttachment
            required
            label={placeholder.attachment.label}
            multiple={true}
            maxFiles={10}
            lz="md"
            value={newFiles}
            setFieldError={(msg) => form.setFieldError("FileAttachment", msg)}
            clearFieldError={() => form.clearFieldError("FileAttachment")}
            errors={form.errors.FileAttachment}
            onChange={(fileList) => {
              store.setFiles(FileName.Edit, fileList);

              form.setFieldValue("FileAttachment", fileList.length ? fileList : []);
              form.setFieldValue("UploadedFile", fileList.length ? fileList : undefined);
            }}
          />

          <ScheduleListModal
            onSelect={onHandleSelectSchedule}
            selectedRecords={store.selectedScheduleRecord}
            setSelectedRecords={store.setSelectedScheduleRecord!}
          />

          <RestDay
            opened={store.openConfirmation === ModalNames.RestDayEdit}
            onClose={() => store.setOpenConfirmation("")}
            onConfirm={() => {
              store.setIsRestDayChecked(true);
              form.setFieldValue("Requested.IsRestDay", true);
              store.setRequestData({
                ...store.requestData,
                Requested: { ...store.requestData.Requested, IsRestDay: true },
              });
            }}
            onCancel={() => {
              store.setOpenConfirmation(ModalNames.Empty);
            }}
          />
          <DiscardRequest opened={store.openConfirmation === ModalNames.DiscardEdit} />
        </Stack>
      </ScrollArea>
    </Modal>
  );
}
