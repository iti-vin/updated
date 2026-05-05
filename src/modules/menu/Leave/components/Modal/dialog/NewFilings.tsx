import "mantine-datatable/styles.layer.css";
import { Flex, ModalProps, Stack } from "@mantine/core";
import "@mantine/dates/styles.css";
import "@mantine/core/styles.css";
import "@mantine/carousel/styles.css";
import useLeaveStore from "../../../store/LeaveStore";
import { DateRangePickerInput, FileAttachment, Modal, Select, TextArea, TextInput } from "@shared/components";
import { useGlobalStore } from "@shared/store";
import ModalFooterButton from "@shared/ui/modals/footer";
import { useOnBehalfLeaveForm } from "@shared/hooks/useForm/LV";
import { appendFormData } from "@shared/hooks/useAppendForm";
import { ModalNames } from "@shared/assets/enums/Modal";
import { useEmployeeListStore } from "@shared/modules/store/EmployeeListStore";
import { Employee } from "@shared/api/lookups/employee";
import EmployeeList from "@shared/modules/EmployeeList";
import { DateTimeUtils, MonthDateSameDay } from "@shared/utils/DateTimeUtils";
import { useSetTimer } from "@shared/utils/SetTimer";
import ErrorNotification from "@shared/components/error-toast";
import LeaveTypeOnBehalf from "./components/OnBehalfCarousel";
import { useLeaveOptions, useProfileQuery } from "@shared/api/lookups";
import { calculateTwoDate } from "@shared/hooks/useCount";
import { appendHistoryItem, generateHistoryItem } from "@shared/utils/useHistory";
import { FieldType } from "@shared/components/input-fields/text-input";
import { handleFormatName, toTitleCase } from "@shared/utils/sharedUtils";
import { useLeaveBalanceQuery } from "../../../hooks/query";
import { useLeaveContext } from "../../../context";

type NewFilingValues = ReturnType<typeof useOnBehalfLeaveForm>;

interface NewFilingProps extends ModalProps {
  onBehalf: NewFilingValues;
}

export default function NewFilings({ opened, onBehalf }: NewFilingProps) {
  const {
    twoDate,
    setTwoDate,
    error,
    files,
    setFiles,
    setRequestData,
    setFormData,
    setError,
    setOpenDialog,
    setOpenConfirmation,
  } = useLeaveStore();
  const { cutOffPeriod } = useLeaveContext();
  const { setOpenEmployeeList } = useGlobalStore();

  const onBehalfFiles = files["onBehalf"] ?? [];

  const { leaveParameter, leaveOption, setLeaveParameter } = useLeaveStore();
  const { data: leaveOptions } = useLeaveOptions();

  const { data: profile } = useProfileQuery();

  const employeeName = profile?.personalInformation.name;
  const formatName = handleFormatName(employeeName);

  const handleSubmit = (values: typeof onBehalf.values) => {
    let formData = new FormData();

    const dateToHistory = MonthDateSameDay(
      onBehalf.getValues().DateFiled.DateFrom,
      onBehalf.getValues().DateFiled.DateTo
    );

    const generateEditLog = generateHistoryItem(
      values.Reason,
      formatName,
      "FileOnBehalf",
      dateToHistory,
      employee.name
    );
    const editLog = appendHistoryItem(null, generateEditLog);
    setRequestData({
      ...values,
      LeaveParameter: { Id: leaveParameter?.id, Name: leaveParameter?.name, Code: leaveParameter?.code },
      DateFiled: {
        DateFrom: DateTimeUtils.getIsoDateToIso(twoDate[0]!),
        DateTo: DateTimeUtils.getIsoDateToIso(twoDate[1]!),
      },
      Duration: calculateTwoDate([twoDate[0], twoDate[1]], Number(values.LeaveOption.Amount)),
    });

    appendFormData(formData, {
      ...values,
      ForEmployeeId: employee.id,
      LeaveParameter: { Id: leaveParameter?.id, Name: leaveParameter?.name, Code: leaveParameter?.code },
      DateFiled: {
        DateFrom: DateTimeUtils.getIsoDateToIso(twoDate[0]!),
        DateTo: DateTimeUtils.getIsoDateToIso(twoDate[1]!),
      },
      Reason: values.Reason.trim(),
      ReferenceNo: values.ReferenceNo.trim(),
      EditLog: editLog,
    });

    onBehalfFiles.forEach((file) => formData.append("FileAttachment", file));
    setFormData(formData);
    setOpenDialog(ModalNames.Empty);
    setOpenConfirmation(ModalNames.OnBehalf);
  };

  const { employee, setEmployee, selectedRecords, setSelectedRecords } = useEmployeeListStore();
  const onHandleSelect = (values: Employee[]) => {
    setEmployee({ id: values[0].id, name: values[0].name });
    setOpenEmployeeList(false);
    onBehalf.setValues({ ForEmployeeId: values[0].id });
    setLeaveParameter({ name: "", id: 0, code: "" });
    onBehalf.setValues({
      LeaveParameter: { Id: 0, Name: "", Code: "" },
    });
  };

  const { data: leaveBalance } = useLeaveBalanceQuery({ id: employee.id });

  useSetTimer(() => setError(""), opened);

  const handleClose = () => {
    if (onBehalf.isDirty()) {
      setOpenConfirmation(ModalNames.DiscardConfirmation);
      return;
    }
    setOpenDialog(ModalNames.Empty);
    onBehalf.clearErrors();
    setError("");
  };

  return (
    <Modal
      opened={opened}
      onClose={handleClose}
      header="File On Behalf"
      formProps={{ id: "onbehalf-leave", onSubmit: onBehalf.onSubmit(handleSubmit) }}
      footer={<ModalFooterButton formId="onbehalf-leave" handleClose={handleClose} />}>
      <Stack className="w-full h-full gap-4">
        <ErrorNotification errors={error} />
        <TextInput
          withAsterisk
          readOnly
          type={FieldType.LookUp}
          label="Employee Name"
          placeholder="Select Employee Name"
          defaultValue={employee.name}
          className="border-none w-full"
          onClickLookUp={() => {
            setOpenEmployeeList(true);
            setSelectedRecords([{ id: employee.id, name: employee.name }]);
          }}
          error={String(onBehalf.errors.ForEmployeeId === undefined ? "" : onBehalf.errors.ForEmployeeId)}
        />
        <EmployeeList
          onSelect={onHandleSelect}
          selectedRecords={selectedRecords}
          setSelectedRecords={setSelectedRecords!}
        />

        {employee.id !== 0 && (leaveBalance?.leaveBalances?.length ?? 0) > 0 && (
          <LeaveTypeOnBehalf id={employee.id} onBehalf={onBehalf} />
        )}

        <TextInput
          required
          isDisabled
          size="md"
          label="Leave Type"
          value={toTitleCase(leaveParameter.name)}
          className="w-full"
          error={String(onBehalf.errors.LeaveParameter === undefined ? "" : onBehalf.errors.LeaveParameter)}
        />
        <div className="flex flex-col sm:flex-row gap-4 justify-between sm:gap-8">
          <Select
            withAsterisk
            size="md"
            radius="md"
            label="Leave Option"
            placeholder="Select Leave Option"
            value={String(onBehalf.values.LeaveOption.Id)}
            data={leaveOptions?.items
              ?.slice()
              .reverse()
              .map((item) => ({ value: item.id.toString(), label: item.name }))}
            onChange={(selectedValue) => {
              if (!selectedValue) return;
              const selectedItem = leaveOption.find((item) => item.id.toString() === selectedValue);
              if (selectedItem) {
                onBehalf.setFieldValue("LeaveOption.Id", selectedItem.id);
                onBehalf.setFieldValue("LeaveOption.Name", selectedItem.name);
                onBehalf.setFieldValue("LeaveOption.Type", selectedItem.type);
                onBehalf.setFieldValue("LeaveOption.Amount", selectedItem.amount);
              }
              onBehalf.clearFieldError(["LeaveOption"]);
            }}
            className="w-full"
            error={String(onBehalf.errors.LeaveOption === undefined ? "" : onBehalf.errors.LeaveOption)}
          />
          <TextInput
            size="md"
            radius="md"
            label="Reference No."
            maxLength={14}
            placeholder="Enter reference no."
            className="w-full"
            key={onBehalf.key("ReferenceNo")}
            {...onBehalf.getInputProps("ReferenceNo")}
          />
        </div>

        <Flex gap={{ base: 15, md: 20 }} align="start">
          <DateRangePickerInput
            fl="Leave Period"
            addAsterisk
            dateValue={twoDate}
            setDateValue={(values) => {
              setTwoDate(values);
              onBehalf.setFieldValue("DateFiled.DateFrom", values[0]!);
              onBehalf.setFieldValue("DateFiled.DateTo", values[1]!);
              onBehalf.clearFieldError(["DateFiled.DateFrom"]);
              onBehalf.clearFieldError(["DateFiled.DateTo"]);
            }}
            dateErrors={{
              DateFrom: onBehalf.errors["DateFiled.DateFrom"],
              DateTo: onBehalf.errors["DateFiled.DateTo"],
            }}
            numberOfMonths={1}
            minDate={DateTimeUtils.isoToDateDash(String(cutOffPeriod[0]))}
          />
          <TextInput
            radius="md"
            size="md"
            label="Duration"
            value={calculateTwoDate([twoDate[0], twoDate[1]], Number(onBehalf.getValues().LeaveOption.Amount))}
            isDisabled
            className="w-20"
          />
        </Flex>

        <TextArea
          label="Reason"
          placeholder="Enter reason"
          withAsterisk
          name="Reason"
          value={onBehalf.getValues().Reason || ""}
          onChange={(event) => {
            onBehalf.setFieldValue("Reason", event.target.value);
            onBehalf.clearFieldError("Reason");
          }}
          error={onBehalf.errors.Reason}
        />
        <FileAttachment
          label="Attachment"
          multiple={true}
          maxFiles={10}
          lz="md"
          required
          value={onBehalfFiles}
          setFieldError={(msg) => onBehalf.setFieldError("FileAttachment", msg)}
          clearFieldError={() => onBehalf.clearFieldError("FileAttachment")}
          {...onBehalf.getInputProps("FileAttachment")}
          onChange={(fileList) => {
            if (fileList.length > 0) {
              setFiles("onBehalf", fileList);
              onBehalf.setFieldValue("FileAttachment", fileList);
              return;
            }
            setFiles("onBehalf", []);
            onBehalf.setFieldValue("FileAttachment", undefined);
          }}
          errors={onBehalf.errors.FileAttachment}
        />
      </Stack>
    </Modal>
  );
}
