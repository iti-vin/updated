/**
 * @version    HRDotNet(v.2.0.0)
 * @author     Hersvin Fred De La Cruz Labastida
 */

import { Fragment } from "react";
import { rem, Stack } from "@mantine/core";
import { useMissedLogStore } from "../../../store/main";
import {
  DatePickerInput,
  FileAttachment,
  FormGroup,
  Modal,
  Select,
  TextArea,
  TextInput,
  TimePickerInput,
} from "@shared/components";
import { IconCalendar } from "@tabler/icons-react";
import ModalFooterButton from "@shared/ui/modals/footer";
import { ModalNames } from "@shared/assets/enums/Modal";
import { appendFormData } from "@shared/hooks/useAppendForm";
import ErrorNotification from "@shared/components/error-toast";
import { appendHistoryItem, generateHistoryItem } from "@shared/utils/useHistory";
import { placeholder } from "shared/assets/data/placeholder.json";
import { handleFormatName, logTypeArray, resolveLookupName } from "@shared/utils/sharedUtils";
import { FileName } from "../../../constant";
import { NewRequestProps } from "@/modules/menu/MissedLog/models";
import { DateTimeUtils } from "@shared/utils/DateTimeUtils";
import { useProfileQuery } from "@shared/api/lookups";

export default function NewRequest({ form }: NewRequestProps) {
  const {
    files,
    setFiles,
    error,
    requestData,
    setOpenDialog,
    setOpenConfirmation,
    setRequestData,
    setError,
    setFormData,
    ...store
  } = useMissedLogStore();

  const { data: profile } = useProfileQuery();
  const employeeName = profile?.personalInformation.name;
  const formatName = handleFormatName(employeeName);

  const newFiles = files[FileName.New] ?? [];

  const handleSubmit = (values: typeof form.values) => {
    const formData = new FormData();

    const generateEditLog = generateHistoryItem(
      values.Reason,
      formatName,
      "New",
      DateTimeUtils.getIsoDateWord(form.getValues().DateFiled!)
    );

    const editLog = appendHistoryItem(null, generateEditLog);
    setRequestData({
      ...values,
      DateFiled: values.DateFiled!,
      TimeInOut: values.TimeInOut,
      LogType: {
        Id: values.LogType.Id,
        Name: resolveLookupName(logTypeArray, values.LogType.Id),
      },
    });
    appendFormData(formData, {
      ...values,
      DateFiled: values.DateFiled!,
      TimeInOut: values.TimeInOut,
      LogType: {
        Id: values.LogType.Id,
        Name: resolveLookupName(logTypeArray, values.LogType.Id),
      },
      EditLog: editLog,
    });
    newFiles.forEach((file) => formData.append("FileAttachment", file));

    setFormData(formData);

    setOpenConfirmation(ModalNames.New);
    setOpenDialog(ModalNames.Empty);
    setError("");
  };

  const handleClose = () => {
    if (form.isDirty()) {
      setOpenConfirmation(ModalNames.DiscardConfirmation);
      return;
    }
    setOpenDialog(ModalNames.Empty);
    store.clearFiles(FileName.New);
    form.clearErrors();
    setError("");
  };

  const formId = "new-request-missedLog";

  const handleOpen = store.openDialog === ModalNames.New;

  return (
    <Fragment>
      <Modal
        size="xl"
        opened={handleOpen}
        onClose={handleClose}
        header="New Request"
        formProps={{ id: formId, onSubmit: form.onSubmit(handleSubmit) }}
        footer={<ModalFooterButton formId={formId} handleClose={handleClose} />}>
        <Stack className="w-full h-full">
          <ErrorNotification status="danger" message={"Alert"} errors={error} />
          <FormGroup>
            <DatePickerInput
              required
              size="md"
              label={placeholder.missedLogDate.label}
              placeholder={placeholder.missedLogDate.placeholder}
              rightSection={<IconCalendar style={{ width: rem(18), height: rem(18) }} stroke={1.5} />}
              value={form.values.DateFiled}
              setValue={(value) => form.setFieldValue("DateFiled", value)}
              key={form.key("DateFiled")}
              {...form.getInputProps("DateFiled")}
            />
            <TextInput
              size="md"
              radius="md"
              label={placeholder.referenceNo.label}
              placeholder={placeholder.referenceNo.placeholder}
              maxLength={14}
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
              value={form.values.LogType?.Id?.toString()}
              data={logTypeArray}
              onChange={(selectedValue) => {
                if (!selectedValue) return;

                const selectedOption = logTypeArray.find((option) => option.value === selectedValue);

                if (!selectedOption) return;

                form.setFieldValue("LogType", {
                  Id: Number(selectedOption.value),
                  Name: selectedOption.label,
                });

                form.clearFieldError("LogType.Id");
              }}
              error={form.errors["LogType.Id"]}
            />

            <TimePickerInput
              required
              size="md"
              label={placeholder.logTime.label}
              value={form.values.TimeInOut}
              setValue={(e) => {
                form.setFieldValue("TimeInOut", e!);
              }}
              {...form.getInputProps("TimeInOut")}
              key={form.key("TimeInOut")}
            />
          </FormGroup>
          <TextArea
            withAsterisk
            label={placeholder.reason.label}
            placeholder={placeholder.reason.placeholder}
            name={placeholder.reason.name}
            value={form.getValues().Reason || ""}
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
            {...form.getInputProps("FileAttachment")}
            onChange={(fileList) => {
              if (fileList.length > 0) {
                setFiles(FileName.New, fileList);
                form.setFieldValue("FileAttachment", fileList);
                form.clearFieldError("FileAttachment");
                return;
              }
              setFiles(FileName.New, []);
              form.setFieldValue("FileAttachment", undefined);
            }}
          />
        </Stack>
      </Modal>
    </Fragment>
  );
}
