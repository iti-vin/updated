import { useMissedLogStore } from "@/modules/menu/MissedLog/store/main";
import { ModalProps, rem, Stack } from "@mantine/core";
import { Employee } from "@shared/api/lookups/employee";
import { ModalNames } from "@shared/assets/enums/Modal";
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
import ErrorNotification from "@shared/components/error-toast";
import { FieldType } from "@shared/components/input-fields/text-input";
import { appendFormData } from "@shared/hooks/useAppendForm";
import { useFilingOnBehalfForm } from "@shared/hooks/useForm/ML";
import EmployeeList from "@shared/modules/EmployeeList";
import { useEmployeeListStore } from "@shared/modules/store/EmployeeListStore";
import { useGlobalStore } from "@shared/store";
import ModalFooterButton from "@shared/ui/modals/footer";
import { handleFormatName, logTypeArray, resolveLookupName } from "@shared/utils/sharedUtils";
import { appendHistoryItem, generateHistoryItem } from "@shared/utils/useHistory";
import { IconCalendar } from "@tabler/icons-react";
import { placeholder } from "shared/assets/data/placeholder.json";
import { FileName } from "../../../constant";
import { DateTimeUtils } from "@shared/utils/DateTimeUtils";
import { useProfileQuery } from "@shared/api/lookups";

type FormProps = ReturnType<typeof useFilingOnBehalfForm>;
interface Props extends ModalProps {
  form: FormProps;
}

export default function FileOnBehalf({ opened, form }: Props) {
  const {
    files,
    setFiles,
    setOpenConfirmation,
    setOpenDialog,
    setRequestData,
    setFormData,
    requestData,
    setError,
    error,
    ...store
  } = useMissedLogStore();
  const { setOpenEmployeeList } = useGlobalStore();

  const { data: profile } = useProfileQuery();
  const employeeName = profile?.personalInformation.name;
  const formatName = handleFormatName(employeeName);

  const newFiles = files[FileName.OnBehalf] ?? [];

  const handleSubmit = (values: typeof form.values) => {
    const formData = new FormData();

    const generateEditLog = generateHistoryItem(
      values.Reason,
      formatName,
      "FileOnBehalf",
      DateTimeUtils.getIsoDateWord(form.getValues().DateFiled!),
      employee.name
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
      LogTime: values.TimeInOut,
      LogType: {
        Id: values.LogType.Id,
        Name: resolveLookupName(logTypeArray, values.LogType.Id),
      },
      EmployeeName: employee.name,
      EditLog: editLog,
    });
    newFiles.forEach((file) => formData.append("FileAttachment", file));
    setFormData(formData);

    setOpenConfirmation(ModalNames.OnBehalf);
    setOpenDialog(ModalNames.Empty);
    setError("");
  };

  const handleClose = () => {
    if (form.isDirty()) {
      setOpenConfirmation(ModalNames.DiscardConfirmation);
      return;
    }
    setOpenDialog(ModalNames.Empty);
    store.clearFiles(FileName.OnBehalf);
    form.clearErrors();
    setError("");
  };

  const { employee, setEmployee, selectedRecords, setSelectedRecords } = useEmployeeListStore();

  const onHandleSelect = (values: Employee[]) => {
    setEmployee({ id: values[0].id, name: values[0].name });
    setOpenEmployeeList(false);
    form.setValues({ ForEmployeeId: values[0].id });
  };

  const formId = "onbehalf-missedLog";

  return (
    <Modal
      size="xl"
      opened={opened}
      onClose={handleClose}
      header="File On Behalf"
      formProps={{ id: formId, onSubmit: form.onSubmit(handleSubmit) }}
      footer={<ModalFooterButton formId={formId} handleClose={handleClose} />}>
      <Stack className="w-full h-full">
        <ErrorNotification status="danger" message={"Alert"} errors={error} />
        <TextInput
          withAsterisk
          label={placeholder.employeeName.label}
          placeholder={placeholder.employeeName.placeholder}
          value={employee.name}
          type={FieldType.LookUp}
          onClickLookUp={() => setOpenEmployeeList(true)}
          error={String(form.errors.ForEmployeeId === undefined ? "" : form.errors.ForEmployeeId)}
        />

        <FormGroup>
          <DatePickerInput
            required
            label={placeholder.missedLogDate.label}
            placeholder={placeholder.missedLogDate.placeholder}
            rightSection={<IconCalendar style={{ width: rem(18), height: rem(18) }} stroke={1.5} />}
            defaultValue={form.values.DateFiled}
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
          maxFiles={10}
          label="Attachment"
          lz="md"
          value={newFiles}
          errors={form.errors.FileAttachment}
          {...form.getInputProps("FileAttachment")}
          onChange={(fileList) => {
            if (fileList.length > 0) {
              setFiles(FileName.OnBehalf, fileList);
              form.setFieldValue("FileAttachment", fileList);
              return;
            }
            setFiles(FileName.OnBehalf, []);
            form.setFieldValue("FileAttachment", undefined);
          }}
        />

        <EmployeeList
          onSelect={onHandleSelect}
          selectedRecords={selectedRecords}
          setSelectedRecords={setSelectedRecords!}
        />
      </Stack>
    </Modal>
  );
}
