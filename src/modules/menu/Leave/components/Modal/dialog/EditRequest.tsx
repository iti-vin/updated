import "mantine-datatable/styles.layer.css";
import { ModalProps, Stack } from "@mantine/core";
import { IconCaretDownFilled } from "@tabler/icons-react";
import "@mantine/dates/styles.css";
import "@mantine/core/styles.css";
import "@mantine/carousel/styles.css";
import useLeaveStore from "../../../store/LeaveStore";
import { UpdateInitialData } from "../../../models/request";
import { DateTimeUtils, MonthDateSameDay } from "@shared/utils/DateTimeUtils";
import { DateRangePickerInput, FileAttachment, Modal, Select, TextArea, TextInput } from "@shared/components";
import { useEditRequestLeaveForm } from "@shared/hooks/useForm/LV";
import ModalFooterButton from "@shared/ui/modals/footer";
import { appendFormData } from "@shared/hooks/useAppendForm";
import { ModalNames } from "@shared/assets/enums/Modal";
import { useEffect, useState } from "react";
import ErrorNotification from "@shared/components/error-toast";
import { useSetTimer } from "@shared/utils/SetTimer";
import { appendHistoryItem, generateHistoryItem } from "@shared/utils/useHistory";
import { getChangedFields } from "@shared/hooks/useCheckChangeFields";
import { calculateTwoDate } from "@shared/hooks/useCount";
import { useLeaveContext } from "../../../context";
import { fieldDisplayNames, FieldKey, handleFormatName } from "@shared/utils/sharedUtils";
import { useProfileQuery } from "@shared/api/lookups";

type EditRequestValues = ReturnType<typeof useEditRequestLeaveForm>;

interface EditRequestProps extends ModalProps {
  editForm: EditRequestValues;
}

export default function EditRequest({ editForm, opened }: EditRequestProps) {
  const { setOpenDialog, singleItem, error, setError, setOpenConfirmation, setRequestData, setFormData, ...props } =
    useLeaveStore();
  const { cutOffPeriod } = useLeaveContext();

  const editFiles = props.files["edit"] ?? [];

  const [dateRange, setDateRange] = useState<[string | null, string | null]>([
    singleItem.filing.dateFiled.dateFrom,
    singleItem.filing.dateFiled.dateTo,
  ]);

  useEffect(() => {
    setDateRange([singleItem.filing.dateFiled.dateFrom, singleItem.filing.dateFiled.dateTo]);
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
        LeaveOption: {
          Id: singleItem.filing.leaveOption.id,
          Name: singleItem.filing.leaveOption.name,
          Type: singleItem.filing.leaveOption.type,
          Amount: singleItem.filing.leaveOption.amount,
        },
        Reason: editForm.values.Reason ? editForm.values.Reason : singleItem.filing.reason,
        ReferenceNo: editForm.values.ReferenceNo ? editForm.values.ReferenceNo : singleItem.filing.referenceNo,
      });
    }
  }, [singleItem, props.triggerRender]);

  const [storedFiles, setStoredFiles] = useState(0);
  const [storedEditFiles, setStoredEditFiles] = useState(0);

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
  }, [singleItem, props.triggerRender]);

  const [uploadedFileError, setUploadedFileError] = useState("");
  const [files, setFiles] = useState<File[]>([]);

  useEffect(() => {
    if (editFiles.length > 0) {
      setUploadedFileError("");
    }
  }, [editFiles]);

  const { data: profile } = useProfileQuery();

  const employeeName = profile?.personalInformation.name;
  const formatName = handleFormatName(employeeName);

  const handleUpdate = (values: typeof editForm.values) => {
    const formData = new FormData();

    if (editFiles.length <= 0) {
      setUploadedFileError("File Attachment is required.");
    } else {
      const serializeFiles = (fileArray: File[]) => fileArray.length;

      const newFields = {
        Reason: values.Reason.trim(),
        LeaveType: values.LeaveParameter.Name,
        LeaveOption: values.LeaveOption.Name,
        LeaveDatesFrom: DateTimeUtils.isoToDateDash(values.DateFiled.DateFrom),
        LeaveDatesTo: DateTimeUtils.isoToDateDash(values.DateFiled.DateTo),
        ReferenceNo: values.ReferenceNo.trim(),
        FileAttachment: serializeFiles(files),
        UploadedFile: serializeFiles(editFiles),
      };

      const oldFields = {
        Reason: singleItem.filing.reason.trim(),
        LeaveType: singleItem.filing.leaveParameter.name,
        LeaveOption: singleItem.filing.leaveOption.name,
        LeaveDatesFrom: DateTimeUtils.isoToDateDash(singleItem.filing.dateFiled.dateFrom),
        LeaveDatesTo: DateTimeUtils.isoToDateDash(singleItem.filing.dateFiled.dateTo),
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
        editForm.getValues().DateFiled.DateFrom,
        editForm.getValues().DateFiled.DateTo
      );

      const generateEditLog = generateHistoryItem(
        readableChanges || "No changes detected",
        formatName,
        "Edited",
        dateToHistory
      );

      const editLog = appendHistoryItem(singleItem.editLog!, generateEditLog);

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
        LeaveParameter: {
          Id: values.LeaveParameter.Id ? values.LeaveParameter.Id : singleItem.filing.leaveParameter.id,
          Code: values.LeaveParameter.Code ? values.LeaveParameter.Code : singleItem.filing.leaveParameter.code!,
          Name: values.LeaveParameter.Name ? values.LeaveParameter.Name : singleItem.filing.leaveParameter.name,
        },
        LeaveOption: {
          Id: values.LeaveOption.Id ? values.LeaveOption.Id : singleItem.filing.leaveOption.id,
          Name: values.LeaveOption.Name ? values.LeaveOption.Name : singleItem.filing.leaveOption.name,
          Type: values.LeaveOption.Type ? values.LeaveOption.Type : singleItem.filing.leaveOption.type,
          Amount: values.LeaveOption.Amount ? values.LeaveOption.Amount : singleItem.filing.leaveOption.amount,
        },
        Duration: calculateTwoDate(
          [
            values.DateFiled.DateFrom
              ? DateTimeUtils.isoToDateDash(values.DateFiled.DateFrom)
              : DateTimeUtils.isoToDateDash(String(singleItem.filing.dateFiled.dateFrom)),
            values.DateFiled.DateTo
              ? DateTimeUtils.isoToDateDash(values.DateFiled.DateTo)
              : DateTimeUtils.isoToDateDash(String(singleItem.filing.dateFiled.dateTo)),
          ],
          Number(values.LeaveOption.Amount)
        ),
      });

      appendFormData(formData, {
        ...values,
        ...UpdateInitialData(singleItem),
        UploadedFile: "",
        DateFiled: {
          DateFrom: values.DateFiled.DateFrom
            ? DateTimeUtils.isoToDateDash(values.DateFiled.DateFrom)
            : DateTimeUtils.isoToDateDash(String(singleItem.filing.dateFiled.dateFrom)),
          DateTo: values.DateFiled.DateTo
            ? DateTimeUtils.isoToDateDash(values.DateFiled.DateTo)
            : DateTimeUtils.isoToDateDash(String(singleItem.filing.dateFiled.dateTo)),
        },
        LeaveParameter: {
          Id: values.LeaveParameter.Id ? values.LeaveParameter.Id : singleItem.filing.leaveParameter.id,
          Code: values.LeaveParameter.Code ? values.LeaveParameter.Code : singleItem.filing.leaveParameter.code!,
          Name: values.LeaveParameter.Name ? values.LeaveParameter.Name : singleItem.filing.leaveParameter.name,
        },
        LeaveOption: {
          Id: values.LeaveOption.Id ? values.LeaveOption.Id : singleItem.filing.leaveOption.id,
          Name: values.LeaveOption.Name ? values.LeaveOption.Name : singleItem.filing.leaveOption.name,
          Type: values.LeaveOption.Type ? values.LeaveOption.Type : singleItem.filing.leaveOption.type,
          Amount: values.LeaveOption.Amount ? values.LeaveOption.Amount : singleItem.filing.leaveOption.amount,
        },
        Reason: values.Reason ? values.Reason.trim() : singleItem.filing.reason,
        FileAttachment: files.length <= 0 ? "" : singleItem.filing.fileAttachment,
        EditLog: editLog,
        ReferenceNo: values.ReferenceNo ? values.ReferenceNo.trim() : singleItem.filing.referenceNo,
      });
      editFiles.forEach((file) => formData.append("UploadedFile", file));
      setFormData(formData);
      setOpenDialog(ModalNames.Empty);
      setOpenConfirmation(ModalNames.Edit);
    }
  };

  const { leaveOption, leaveParameter } = useLeaveStore();

  useSetTimer(() => setError(""), opened);

  const handleClose = () => {
    if (editForm.isTouched()) {
      setOpenConfirmation(ModalNames.DiscardConfirmation);
    } else {
      props.setViewDetailsOpenDialog(ModalNames.View, {
        viewItems: props.viewItems,
        tab: props.viewDetailsActiveTab,
      });
      props.setTriggerRender(false);
      props.setFiles("edit", []);
      editForm.reset();
    }

    setError("");
  };

  return (
    <Modal
      header="Edit Request"
      opened={opened}
      onClose={handleClose}
      formProps={{ id: "edit-request-leave", onSubmit: editForm.onSubmit(handleUpdate) }}
      footer={<ModalFooterButton formId="edit-request-leave" handleClose={handleClose} labelSubmit="Update" />}>
      <Stack className="w-full h-full">
        <ErrorNotification errors={error} />
        {/* <LeaveTypeCarousel editForm={editForm} name={singleItem.filing.leaveParameter.name} /> */}
        <TextInput
          size="md"
          isDisabled
          label="Leave Type"
          value={leaveParameter.name ? leaveParameter.name : singleItem.filing.leaveParameter.name}
          className="w-full"
          readOnly
          key={editForm.key("LeaveParameter.Name")}
          {...editForm.getInputProps("LeaveParameter.Name")}
        />
        <div className="flex flex-col sm:flex-row gap-4 justify-between sm:gap-8 w-full">
          <Select
            withAsterisk
            size="md"
            radius="md"
            isDisabled
            label="Leave Option"
            value={
              editForm.values.LeaveOption.Id
                ? String(editForm.values.LeaveOption.Id)
                : String(singleItem.filing.leaveOption.id)
            }
            data={leaveOption
              ?.slice()
              .reverse()
              .map((item) => ({ value: item.id.toString(), label: item.name }))}
            onChange={(selectedValue) => {
              const selectedItem = leaveOption.find((item) => item.id.toString() === selectedValue);
              if (selectedItem) {
                editForm.setValues(() => ({
                  LeaveOption: {
                    Id: selectedItem.id,
                    Name: selectedItem.name,
                    Type: selectedItem.type,
                    Amount: selectedItem.amount,
                  },
                }));
              }
            }}
            className="w-full"
            rightSection={<IconCaretDownFilled size={18} />}
          />
          <TextInput
            size="md"
            radius="md"
            maxLength={14}
            label="Reference No."
            placeholder="Enter reference no."
            className="w-full sm:w-1/2"
            key={editForm.key("ReferenceNo")}
            {...editForm.getInputProps("ReferenceNo")}
          />
        </div>
        <div className="flex flex-col sm:flex-row justify-between items-end sm:gap-8">
          <DateRangePickerInput
            fl="Leave Period"
            isDisabled
            dateValue={dateRange}
            setDateValue={(date) => {
              setDateRange(date);
              editForm.setFieldValue("DateFiled.DateFrom", date[0]!);
              editForm.setFieldValue("DateFiled.DateTo", date[1]!);
              editForm.clearFieldError(["DateFiled.DateFrom"]);
              editForm.clearFieldError(["DateFiled.DateTo"]);
            }}
            numberOfMonths={1}
            minDate={DateTimeUtils.isoToDateDash(String(cutOffPeriod[0]))}
          />
          <TextInput
            radius="md"
            size="md"
            label="Duration"
            value={singleItem.filing.numberOfDays}
            isDisabled
            className="w-1/3"
          />
        </div>

        <TextArea
          label="Reason"
          placeholder="Enter Reason"
          withAsterisk
          rows={3}
          className="w-full"
          value={editForm.getValues().Reason || ""}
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
          required
          label="Attachment"
          multiple={true}
          maxFiles={10}
          lz="md"
          value={editFiles}
          errors={editForm.errors.FileAttachment || uploadedFileError}
          setFieldError={(msg) => editForm.setFieldError("FileAttachment", msg)}
          clearFieldError={() => editForm.clearFieldError("FileAttachment")}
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
  );
}
