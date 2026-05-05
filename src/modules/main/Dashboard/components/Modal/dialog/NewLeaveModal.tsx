import "mantine-datatable/styles.layer.css";
import { Flex, ModalProps, Stack } from "@mantine/core";
import "@mantine/dates/styles.css";
import "@mantine/core/styles.css";
import "@mantine/carousel/styles.css";
import { DateRangePickerInput, FileAttachment, Modal, Select, TextArea, TextInput } from "@shared/components";
import { DateTimeUtils, MonthDateSameDay } from "@shared/utils/DateTimeUtils";
import { calculateTwoDate } from "@shared/hooks/useCount";
import ModalFooterButton from "@shared/ui/modals/footer";
import { useNewRequestLeaveForm } from "@shared/hooks/useForm/LV";
import { appendFormData } from "@shared/hooks/useAppendForm";
import { ModalNames } from "@shared/assets/enums/Modal";
import { useLeaveOptions, useProfileQuery } from "@shared/api/lookups";
import ErrorNotification from "@shared/components/error-toast";
import { useSetTimer } from "@shared/utils/SetTimer";
import { appendHistoryItem, generateHistoryItem } from "@shared/utils/useHistory";
import { handleFormatName } from "@shared/utils/sharedUtils";
import useLeaveStore from "@/modules/menu/Leave/store/LeaveStore";
import LeaveTypeCarousel from "@/modules/menu/Leave/components/Modal/dialog/components/RequestCarousel";
import { useDashboardStore } from "../../../store";
import { useDashboardContext } from "../../../context";
import { useEffect } from "react";

type NewFormValues = ReturnType<typeof useNewRequestLeaveForm>;

interface NewRequestProps extends ModalProps {
  newForm: NewFormValues;
}

export function NewLeaveModal({ opened, onClose, newForm }: NewRequestProps) {
  const { setFormData, twoDate, setTwoDate, setRequestData, files, setFiles, leaveOption, leaveParameter } =
    useLeaveStore();

  const store = useDashboardStore();
  const { cutoff } = useDashboardContext();

  const newFiles = files["new"] ?? [];

  useEffect(() => {
    newForm.setValues({
      LeaveParameter: {
        Name: leaveParameter.name,
        Code: leaveParameter.code,
        Id: leaveParameter.id,
      },
    });
  }, [leaveParameter]);

  const { data: profile } = useProfileQuery();

  const employeeName = profile?.personalInformation.name;
  const formatName = handleFormatName(employeeName);

  const handleSubmit = (values: typeof newForm.values) => {
    let formData = new FormData();

    const dateToHistory = MonthDateSameDay(
      newForm.getValues().DateFiled.DateFrom,
      newForm.getValues().DateFiled.DateTo
    );

    const generateEditLog = generateHistoryItem(values.Reason, formatName, "New", dateToHistory);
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
      LeaveParameter: { Id: leaveParameter?.id, Name: leaveParameter?.name, Code: leaveParameter?.code },
      DateFiled: {
        DateFrom: DateTimeUtils.getIsoDateToIso(twoDate[0]!),
        DateTo: DateTimeUtils.getIsoDateToIso(twoDate[1]!),
      },
      EditLog: editLog,
    });
    newFiles.forEach((file) => formData.append("FileAttachment", file));
    setFormData(formData);
    store.setOpenDialog(ModalNames.Empty);
    store.setOpenConfirmation(ModalNames.NewLeave);
    store.setError("");
  };

  const { data: leaveOptions } = useLeaveOptions();

  useSetTimer(() => store.setError(""), opened);

  const handleClose = () => {
    if (newForm.isDirty()) {
      store.setOpenConfirmation(ModalNames.DiscardLeave);
    } else {
      onClose();
      store.setError("");
      newForm.reset();
      setFiles("new", []);
    }
  };

  return (
    <Modal
      header="New Request"
      opened={opened}
      onClose={handleClose}
      formProps={{ id: "new-request-leave", onSubmit: newForm.onSubmit(handleSubmit) }}
      footer={<ModalFooterButton formId="new-request-leave" handleClose={handleClose} />}>
      <Stack className="w-full h-full gap-4">
        <ErrorNotification errors={store.error} />
        <LeaveTypeCarousel newForm={newForm} />

        {/* <TextInput
          required
          isDisabled
          size="md"
          label="Leave Type"
          value={toTitleCase(leaveParameter.name)}
          className="w-full"
          error={String(newForm.errors.LeaveParameter === undefined ? "" : newForm.errors.LeaveParameter)}
        /> */}
        <Flex gap={{ base: 15, md: 20 }}>
          <Select
            withAsterisk
            size="md"
            radius="md"
            label="Leave Option"
            placeholder="Select leave option"
            value={String(newForm.values.LeaveOption.Id)}
            data={leaveOptions?.items
              ?.slice()
              .reverse()
              .map((item) => ({ value: item.id.toString(), label: item.name }))}
            onChange={(selectedValue) => {
              if (!selectedValue) return;
              const selectedItem = leaveOption.find((item) => item.id.toString() === selectedValue);
              if (selectedItem) {
                newForm.setFieldValue("LeaveOption.Id", selectedItem.id);
                newForm.setFieldValue("LeaveOption.Name", selectedItem.name);
                newForm.setFieldValue("LeaveOption.Type", selectedItem.type);
                newForm.setFieldValue("LeaveOption.Amount", selectedItem.amount);
              }
              newForm.clearFieldError(["LeaveOption"]);
            }}
            className="w-full"
            error={String(newForm.errors.LeaveOption === undefined ? "" : newForm.errors.LeaveOption)}
          />
          <TextInput
            size="md"
            radius="md"
            label="Reference No."
            maxLength={14}
            placeholder="Enter reference no."
            className="w-full"
            key={newForm.key("ReferenceNo")}
            {...newForm.getInputProps("ReferenceNo")}
          />
        </Flex>

        <Flex gap={{ base: 15, md: 20 }} align="start">
          <DateRangePickerInput
            fl="Leave Period"
            dateValue={twoDate}
            addAsterisk
            setDateValue={(date) => {
              setTwoDate(date);
              newForm.setFieldValue("DateFiled.DateFrom", date[0]!);
              newForm.setFieldValue("DateFiled.DateTo", date[1]!);
              newForm.clearFieldError(["DateFiled.DateFrom"]);
              newForm.clearFieldError(["DateFiled.DateTo"]);
            }}
            dateErrors={{
              DateFrom: newForm.errors["DateFiled.DateFrom"],
              DateTo: newForm.errors["DateFiled.DateTo"],
            }}
            numberOfMonths={1}
            minDate={DateTimeUtils.isoToDateDash(String(cutoff?.dateRange.dateFrom))}
          />
          <TextInput
            isDisabled
            radius="md"
            size="md"
            label="Duration"
            className="w-[]"
            value={calculateTwoDate([twoDate[0], twoDate[1]], Number(newForm.getValues().LeaveOption.Amount))}
          />
        </Flex>

        <TextArea
          label="Reason"
          withAsterisk
          rows={3}
          className="w-full"
          placeholder="Enter reason"
          name="Reason"
          value={newForm.getValues().Reason || ""}
          onChange={(event) => {
            newForm.setFieldValue("Reason", event.target.value);
            newForm.clearFieldError("Reason");
          }}
          error={newForm.errors.Reason}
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
          value={files["new"]}
          setFieldError={(msg) => newForm.setFieldError("FileAttachment", msg)}
          clearFieldError={() => newForm.clearFieldError("FileAttachment")}
          {...newForm.getInputProps("FileAttachment")}
          onChange={(fileList) => {
            if (fileList.length > 0) {
              setFiles("new", fileList);
              newForm.setFieldValue("FileAttachment", fileList);
              return;
            }
            setFiles("new", []);
            newForm.setFieldValue("FileAttachment", undefined);
          }}
          errors={newForm.errors.FileAttachment}
        />
      </Stack>
    </Modal>
  );
}
