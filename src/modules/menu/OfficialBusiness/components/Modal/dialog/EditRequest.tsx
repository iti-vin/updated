/**
 * @version    HRDotNet(v.2.0.0)
 * @author     Hersvin Fred De La Cruz Labastida
 */

import { Fragment, useEffect, useRef, useState } from "react";
import { Stack } from "@mantine/core";
import { ModalNames } from "@shared/assets/enums/Modal";
import { DateTimeUtils, MonthDateSameDay } from "@shared/utils/DateTimeUtils";
import { appendFormData } from "@shared/hooks/useAppendForm";
import { useOfficialBusinessStore } from "../../../store";
import { SingleDataOfficialBusiness } from "../../../assets/Values";
import {
  DateRangePickerInput,
  FileAttachment,
  FormGroup,
  Modal,
  Select,
  TextArea,
  TextInput,
  TimePickerInput,
} from "@shared/components";
import ModalFooterButton from "@shared/ui/modals/footer";
import ErrorNotification from "@shared/components/error-toast";
import { getChangedFields } from "@shared/hooks/useCheckChangeFields";
import { appendHistoryItem, generateHistoryItem } from "@shared/utils/useHistory";
// import { useAuthGlobalStore } from "@shared/store/auth";
import { placeholder } from "shared/assets/data/placeholder.json";
import { FileName } from "../../../constant";
import { EditRequestProps } from "../../../models/form.types";
import { fieldDisplayNames, FieldKey, handleFormatName, toTitleCase } from "@shared/utils/sharedUtils";
import LocationList from "@shared/modules/maintenance/Locations";
import { useLocationListStore } from "@shared/modules/store/LocationStore";
import { LocationItems } from "@shared/api/lookups/location";
import { FieldType } from "@shared/components/input-fields/text-input";
import { useProfileQuery } from "@shared/api/lookups";
import { useSetTimer } from "@shared/utils/SetTimer";

export default function EditRequest({ form }: EditRequestProps) {
  const store = useOfficialBusinessStore();
  const filing = store.singleItem.filing;
  const isReturningFromSummary = useRef(false);
  const [openLoc, setOpenLoc] = useState(false);
  const [files, setFiles] = useState<File[]>([]);
  const [storedFiles, setStoredFiles] = useState(0);
  const [storedEditFiles, setStoredEditFiles] = useState(0);
  const newFiles = store.files[FileName.Edit] ?? [];
  const handleOpen = store.openDialog === ModalNames.Edit;
  const [uploadedFileError, setUploadedFileError] = useState("");
  const [dateRange, setDateRange] = useState<[string | null, string | null]>([
    filing.dateRange.dateFrom,
    filing.dateRange.dateTo,
  ]);

  const branchArray = Object.values(store.branches).map((item) => ({
    value: item.id.toString(),
    label: toTitleCase(item.name),
  }));

  useEffect(() => {
    if (newFiles.length > 0) {
      setUploadedFileError("");
    }
  }, [newFiles]);

  useEffect(() => {
    if (store.singleItem) {
      form.setValues({
        DateFrom: filing.dateRange.dateFrom,
        DateTo: filing.dateRange.dateTo,
        TimeIn: filing.timeRange.timeIn,
        TimeOut: filing.timeRange.timeOut,
        LocationId: filing.location.id,
        Location: filing.location.name,
        LocationBranchId: filing.location.locationBranchId!,
        LocationBranch: filing.location.locationBranch ?? "",
        ReferenceNo: filing.referenceNo,
        Reason: filing.reason,
      });
      store.setBranchId(String(filing.location.name));

      setSelectedRecords([{ id: filing.location.id, name: filing.location.name }]);
      setDateRange([filing.dateRange.dateFrom, filing.dateRange.dateTo]);
    }
  }, [store.singleItem]);

  useEffect(() => {
    if (!store.singleItem?.filing?.fileAttachment) return;

    const rawAttachment = store.singleItem.filing.fileAttachment;

    const attachments = typeof rawAttachment === "string" ? JSON.parse(rawAttachment) : rawAttachment;

    if (!Array.isArray(attachments) || attachments.length === 0) {
      store.setFiles(FileName.Edit, []);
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
    const existingFiles = newFiles || [];

    const mergedFiles = [
      ...existingFiles,
      ...validFiles.filter(
        (newFile) => !existingFiles.some((existing) => existing.name === newFile.name && existing.size === newFile.size)
      ),
    ];

    setFiles(mergedFiles);
    setStoredFiles(mergedFiles.length);
    store.setFiles(FileName.Edit, mergedFiles);
    setStoredEditFiles(mergedFiles.length);
  }, [store.singleItem]);

  const { data: profile } = useProfileQuery();

  const employeeName = profile?.personalInformation.name;
  const formatName = handleFormatName(employeeName);

  const handleUpdate = (values: typeof form.values) => {
    const formData = new FormData();

    isReturningFromSummary.current = true;
    if (newFiles.length <= 0) {
      setUploadedFileError("File Attachment is required.");
    } else {
      const serializeFiles = (fileArray: File[]) => fileArray.length;

      const newFields = {
        DateFrom: DateTimeUtils.isoToDateWord(String(values.DateFrom)),
        DateTo: DateTimeUtils.isoToDateWord(String(values.DateTo)),
        TimeIn: values.TimeIn,
        TimeOut: values.TimeOut,
        Location: values.Location,
        LocationBranch: values.LocationBranch ?? "",
        ReferenceNo: values.ReferenceNo ?? "",
        Reason: values.Reason,
        FileAttachment: serializeFiles(files),
        UploadedFile: serializeFiles(newFiles),
      };

      const oldFields = {
        DateFrom: DateTimeUtils.isoToDateWord(String(filing.dateRange.dateFrom)),
        DateTo: DateTimeUtils.isoToDateWord(String(filing.dateRange.dateTo)),
        TimeIn: filing.timeRange.timeIn,
        TimeOut: filing.timeRange.timeOut,
        Location: filing.location.name,
        LocationBranch: filing.location.locationBranch ?? "",
        ReferenceNo: filing.referenceNo ?? "",
        Reason: filing.reason,
        FileAttachment: storedFiles,
        UploadedFile: storedEditFiles,
      };

      const changedFields = getChangedFields(newFields, oldFields);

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

      // ob range
      const obPeriod =
        dateFromChange || dateToChange
          ? [
              `OB Period: from "${DateTimeUtils.toDateRangeHalftMonthWord(DateTimeUtils.getIsoDateToIso(dateFromChange.from), DateTimeUtils.getIsoDateToIso(dateToChange.from))}" into "${DateTimeUtils.toDateRangeHalftMonthWord(DateTimeUtils.getIsoDateToIso(dateFromChange.to), DateTimeUtils.getIsoDateToIso(dateToChange.to))}"`,
            ]
          : [];

      const readableChanges = [
        ...obPeriod,
        ...Object.entries(changedFields)
          .filter(([key]) => !["FileAttachment", "UploadedFile", "DateFrom", "DateTo"].includes(key))
          .map(([key, { from, to }]) => {
            const displayKey = fieldDisplayNames[key] ?? key;

            if (key === FieldKey.TimeIn) {
              return `${displayKey}: from "${DateTimeUtils.isoToTimeSecondToPMAM(from)}" into "${DateTimeUtils.isoToTimeSecondToPMAM(to)}"`;
            }

            if (key === FieldKey.TimeOut) {
              return `${displayKey}: from "${DateTimeUtils.isoToTimeSecondToPMAM(from)}" into "${DateTimeUtils.isoToTimeSecondToPMAM(to)}"`;
            }

            if (key === FieldKey.LocationBranch) {
              return `${displayKey}: from "${from}" into "${to}"`;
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

      const dateToHistory = MonthDateSameDay(form.getValues().DateFrom!, form.getValues().DateTo!);

      const generateEditLog = generateHistoryItem(
        readableChanges || "No changes detected",
        formatName,
        "Edited",
        dateToHistory
      );

      const editLog = appendHistoryItem(store.singleItem.editLog, generateEditLog);

      store.setRequestData({
        DateFrom: values.DateFrom ? values.DateFrom : DateTimeUtils.isoToDateWord(String(filing.dateRange.dateFrom)),
        DateTo: values.DateTo ? values.DateTo : DateTimeUtils.isoToDateWord(String(filing.dateRange.dateTo)),
        TimeIn: values.TimeIn ? values.TimeIn : filing.timeRange.timeIn,
        TimeOut: values.TimeOut ? values.TimeOut : filing.timeRange.timeOut,
        LocationId: values.LocationId ? values.LocationId : filing.location.id,
        Location: values.Location ? values.Location : filing.location.name,
        LocationBranchId:
          values.LocationBranchId !== undefined
            ? values.LocationBranchId
            : store.singleItem.filing.location.locationBranchId,
        LocationBranch:
          values.LocationBranch !== undefined ? values.LocationBranch : store.singleItem.filing.location.locationBranch,
        ReferenceNo: values.ReferenceNo !== undefined ? values.ReferenceNo : store.singleItem.filing.referenceNo,
        Reason: values.Reason ? values.Reason : filing.reason,
      });

      appendFormData(formData, {
        ...SingleDataOfficialBusiness(store.singleItem),
        DateFrom: values.DateFrom ? values.DateFrom : DateTimeUtils.isoToDateWord(String(filing.dateRange.dateFrom)),
        DateTo: values.DateTo ? values.DateTo : DateTimeUtils.isoToDateWord(String(filing.dateRange.dateTo)),
        TimeIn: values.TimeIn ? values.TimeIn : filing.timeRange.timeIn,
        TimeOut: values.TimeOut ? values.TimeOut : filing.timeRange.timeOut,
        LocationId: values.LocationId ? values.LocationId : filing.location.id,
        Location: values.Location ? values.Location : filing.location.name,
        LocationBranch: values.LocationBranch ?? "",
        LocationBranchId: values.LocationBranchId ?? 0,
        ReferenceNo: values.ReferenceNo !== undefined ? values.ReferenceNo : store.singleItem.filing.referenceNo,
        Reason: values.Reason ? values.Reason : filing.reason,
        FileAttachment: files.length <= 0 ? "" : filing.fileAttachment,
        EditLog: editLog,
      });

      newFiles.forEach((file) => formData.append("UploadedFile", file));
      store.setFormData(formData);

      store.setError("");
      store.setOpenDialog(ModalNames.Empty);

      store.setOpenConfirmation(ModalNames.DetailsConfirmation);
    }
  };

  const handleClose = () => {
    if (form.isTouched()) {
      store.setOpenConfirmation(ModalNames.DiscardConfirmation);
    } else {
      setSelectedRecords([]);
      store.setBranchId("");
      store.clearFiles(FileName.Edit);
      store.setViewDetailsOpenDialog(ModalNames.View, {
        viewItems: store.viewItems,
        tab: store.viewDetailsActiveTab,
      });
    }

    store.setOBPeriod([null, null]);
    store.setError("");
  };

  const { selectedRecords, setSelectedRecords } = useLocationListStore();

  const handleSelect = (selectedLocations: LocationItems[]) => {
    if (selectedLocations.length > 0) {
      const selectedLocation = selectedLocations[0];

      store.setBranchId(selectedLocation.name);

      form.setFieldValue("LocationId", selectedLocation.id);
      form.setFieldValue("Location", selectedLocation.name);

      form.setFieldValue("LocationBranch", "");
      form.setFieldValue("LocationBranchId", undefined);
    }
  };

  const formId = "edit-request-official-business";

  const isBranchEmpty = store.branches.length === 0;

  useSetTimer(() => store.setError(""), store.error != "");

  return (
    <Fragment>
      <Modal
        size="xl"
        opened={handleOpen}
        onClose={handleClose}
        header="Edit Request"
        formProps={{ id: formId, onSubmit: form.onSubmit(handleUpdate) }}
        footer={<ModalFooterButton formId={formId} handleClose={handleClose} labelSubmit="Update" />}>
        <Stack className="w-full h-full">
          <ErrorNotification message={"Alert"} errors={store.error} />
          <DateRangePickerInput
            addAsterisk
            fl={placeholder.obPeriod.label}
            direction="row"
            dateValue={dateRange}
            setDateValue={(date) => {
              setDateRange(date);
              form.setFieldValue("DateFrom", date[0]);
              form.setFieldValue("DateTo", date[1]);
              form.clearFieldError(["DateFrom"]);
              form.clearFieldError(["DateTo"]);
            }}
            dateErrors={{
              DateFrom: form.errors["DateFrom"],
              DateTo: form.errors["DateTo"],
            }}
          />
          <FormGroup>
            <TimePickerInput
              required
              size="md"
              label={placeholder.obTimeIn.label}
              value={form.values.TimeIn}
              setValue={(e) => {
                form.setFieldValue("TimeIn", e!);
              }}
              {...form.getInputProps("TimeIn")}
              key={form.key("TimeIn")}
              error={form.errors.TimeIn}
            />

            <TimePickerInput
              required
              size="md"
              label={placeholder.obTimeOut.label}
              value={form.values.TimeOut}
              setValue={(e) => {
                form.setFieldValue("TimeOut", e!);
              }}
              {...form.getInputProps("TimeOut")}
              key={form.key("TimeOut")}
              error={form.errors.TimeOut}
            />
          </FormGroup>
          <FormGroup>
            <TextInput
              withAsterisk
              type={FieldType.LookUp}
              label={placeholder.location.label}
              placeholder={placeholder.location.placeholder}
              value={form.values.Location}
              onClickLookUp={() => setOpenLoc(true)}
              {...form.getInputProps("LocationId")}
              key={form.key("LocationId")}
              error={typeof form.errors["LocationId"] === "string" ? form.errors["LocationId"] : undefined}
            />

            <Select
              label={placeholder.branch.label}
              placeholder={isBranchEmpty ? "" : placeholder.branch.placeholder}
              disabled={isBranchEmpty}
              data={branchArray}
              value={form.values.LocationBranchId?.toString()}
              onChange={(value) => {
                if (!value) return;

                const selectedItem = branchArray.find((item) => item.value.toString() === value);

                if (selectedItem) {
                  form.setFieldValue("LocationBranchId", Number(selectedItem.value));

                  form.setFieldValue("LocationBranch", selectedItem.label);
                }
              }}
              error={String(form.errors.LocationBranchId === undefined ? "" : form.errors.LocationBranchId)}
            />

            <TextInput
              code="cto"
              radius={8}
              label={placeholder.referenceNo.label}
              placeholder={placeholder.referenceNo.placeholder}
              maxLength={14}
              {...form.getInputProps("ReferenceNo")}
              key={form.key("ReferenceNo")}
              onBlur={(value) => form.setFieldValue("ReferenceNo", value.target.value.trim() || "")}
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
            onBlur={(value) => form.setFieldValue("Reason", value.target.value.trim() || "")}
            error={form.errors.Reason}
          />

          <FileAttachment
            required
            label={placeholder.attachment.label}
            multiple={true}
            maxFiles={10}
            lz="md"
            value={newFiles}
            errors={form.errors.FileAttachment || uploadedFileError}
            {...form.getInputProps("UploadedFile")}
            onChange={(fileList) => {
              store.setFiles(FileName.Edit, fileList);
              if (files.length > 0) {
                setFiles(fileList);
              }
              form.setFieldValue("FileAttachment", fileList.length ? fileList : []);
              form.setFieldValue("UploadedFile", fileList.length ? fileList : undefined);
            }}
          />
        </Stack>
      </Modal>

      <LocationList
        opened={openLoc}
        onClose={() => setOpenLoc(false)}
        onSelect={handleSelect}
        selectedLocations={selectedRecords}
        setSelectedLocations={setSelectedRecords}
      />
    </Fragment>
  );
}
