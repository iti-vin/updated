/**
 * @version    HRDOffsetNet(v.2.0.0)
 * @author     Hersvin Fred De La Cruz Labastida
 */

import { Fragment, useState } from "react";
import { Group, Stack } from "@mantine/core";
import { DateTimeUtils } from "@shared/utils/DateTimeUtils";
import { ModalProps } from "@shared/assets/types/Modal";
import { FileAttachment, FormGroup, Modal, TextArea, TextInput, TimePickerInput } from "@shared/components";
import { useOffsetStore } from "../../../store";
import { useNewRequestOffForm } from "@shared/hooks/useForm/OFF";
import { ModalNames } from "@shared/assets/enums/Modal";
import { useSetTimer } from "@shared/utils/SetTimer";
import ErrorNotification from "@shared/components/error-toast";
import ModalFooterButton from "@shared/ui/modals/footer";
import { FieldType } from "@shared/components/input-fields/text-input";
import { appendFormData } from "@shared/hooks/useAppendForm";
import { appendHistoryItem, generateHistoryItem } from "@shared/utils/useHistory";
import { useProfileQuery } from "@shared/api/lookups";
import { handleFormatName } from "@shared/utils/sharedUtils";
import OffsetDateLookup from "./OffsetDate/OffsetDateLookup";

type NewRequestFormValues = ReturnType<typeof useNewRequestOffForm>;

interface Props extends ModalProps {
  newForm: NewRequestFormValues;
}

export default function NewRequest({ opened, newForm }: Props) {
  const {
    setRequestData,
    setFormData,
    setOpenDialog,
    setOpenConfirmation,
    setError,
    selectedOffDate,
    setSelectedOffDate,
    ...props
  } = useOffsetStore();
  const { offDate, error, files, setFiles } = useOffsetStore();
  const [open, setOpen] = useState<boolean>(false);

  const newFiles = files["new"] ?? [];
  const { data: profile } = useProfileQuery();
  const employeeName = profile?.personalInformation.name;
  const formatName = handleFormatName(employeeName);

  const handleSubmit = (values: typeof newForm.values) => {
    const formData = new FormData();
    const referenceNo = values.ReferenceNo?.trim() ?? "";
    const generateEditLog = generateHistoryItem(
      values.Reason,
      formatName,
      "New",
      DateTimeUtils.getIsoDateWord(newForm.getValues().DateFiled!)
    );

    const { timeIn: reqIn, timeOut: reqOut } = DateTimeUtils.normalizeTimeRange(
      values.Requested.TimeIn,
      values.Requested.TimeOut
    );

    const { timeIn: actIn, timeOut: actOut } = DateTimeUtils.normalizeTimeRange(
      values.Actual.TimeIn,
      values.Actual.TimeOut
    );

    const editLog = appendHistoryItem(null, generateEditLog);
    setOpenDialog(ModalNames.Empty);
    setRequestData({
      DateFiled: DateTimeUtils.getIsoDateWord(values.DateFiled!),
      Requested: {
        TimeIn: reqIn,
        TimeOut: reqOut,
      },
      Actual: {
        TimeIn: actIn,
        TimeOut: actOut,
      },
      Shift: offDate.shiftSchedule,
      Reference: referenceNo,
    });

    appendFormData(formData, {
      ...values,
      DateFiled: DateTimeUtils.getIsoDateWord(values.DateFiled!),
      Requested: {
        TimeIn: DateTimeUtils.timeSecondsSetZeroSeconds(values.Requested.TimeIn),
        TimeOut: DateTimeUtils.timeSecondsSetZeroSeconds(values.Requested.TimeOut),
      },
      Actual: {
        TimeIn: DateTimeUtils.timeSecondsSetZeroSeconds(values.Actual.TimeIn),
        TimeOut: DateTimeUtils.timeSecondsSetZeroSeconds(values.Actual.TimeOut),
      },
      EditLog: editLog,
      ReferenceNo: referenceNo,
    });

    newFiles.forEach((file) => formData.append("FileAttachment", file));
    setFormData(formData);
    setOpenConfirmation(ModalNames.New);
  };

  const handleClose = () => {
    if (newForm.isDirty()) setOpenConfirmation(ModalNames.DiscardConfirmation);
    else setOpenDialog(ModalNames.Empty);
    newForm.clearErrors();
    setError("");
  };

  useSetTimer(() => setError(""), opened);
  const dateProps = newForm.getInputProps("Schedule.Id");

  return (
    <Fragment>
      <Modal
        opened={opened}
        onClose={handleClose}
        header="New Request"
        formProps={{ id: "new-request-offset", onSubmit: newForm.onSubmit(handleSubmit) }}
        footer={<ModalFooterButton formId="new-request-offset" handleClose={handleClose} />}>
        <Stack className="w-full h-full">
          <ErrorNotification errors={error} />
          <Group className="w-full">
            {/*  Offset Date Lookup */}
            <OffsetDateLookup
              opened={open}
              onClose={() => setOpen(false)}
              selectedRecord={selectedOffDate}
              setSelectedRecord={setSelectedOffDate}
              onSelect={(record: any) => {
                newForm.setValues({
                  DateFiled: DateTimeUtils.getIsoDateWord(record.date),
                  Schedule: {
                    Id: record.schedule.id,
                    Name: record.schedule.name,
                    Date: DateTimeUtils.getIsoDateWord(record.schedule.date),
                    TimeIn: record.schedule.timeIn,
                    TimeOut: record.schedule.timeOut,
                    BreakTimeIn: record.schedule.breakTimeIn,
                    BreakTimeOut: record.schedule.breakTimeOut,
                    IsPremium: record.schedule.isPremium,
                    ShiftType: record.schedule.shiftType,
                    ShiftTypeId: record.schedule.shiftTypeId,
                  },
                  Actual: {
                    TimeIn: DateTimeUtils.timeWithSeconds(record.actual.dateFrom),
                    TimeOut: DateTimeUtils.timeWithSeconds(record.actual.dateTo),
                  },
                });

                props.setOffDate({
                  offDate: DateTimeUtils.getIsoDateWord(record.date),
                  shiftSchedule: record.schedule.name,
                  actualIn: DateTimeUtils.timeWithSeconds(record.actual.dateFrom),
                  actualOut: DateTimeUtils.timeWithSeconds(record.actual.dateTo),
                });
                setOpen(false);
              }}
            />
            {/* Offset Date and Schedule */}
            <FormGroup>
              <TextInput
                withAsterisk
                label="Offset Date"
                placeholder="Select date"
                value={props.offDate.offDate}
                type={FieldType.LookUp}
                onClickLookUp={() => setOpen(true)}
                error={dateProps.error!}
              />
              <TextInput isDisabled label="Schedule" value={offDate.shiftSchedule} />
            </FormGroup>
            {/* Actual OFF In and Out */}
            <FormGroup>
              <TextInput
                isDisabled
                label="Actual Offset In"
                value={offDate.actualIn ? DateTimeUtils.isoToTimeSecondToPMAM(offDate.actualIn) : ""}
              />
              <TextInput
                isDisabled
                label="Actual Offset Out"
                value={offDate.actualOut ? DateTimeUtils.isoToTimeSecondToPMAM(offDate.actualOut) : ""}
              />
            </FormGroup>
            {/* Requested OFF In and Out */}
            <FormGroup>
              <TimePickerInput
                required
                label="Offset From"
                value={newForm.values.Requested.TimeIn}
                setValue={(time) => newForm.setFieldValue("Requested.TimeIn", time!)}
                withDropdown
                {...newForm.getInputProps("Requested.TimeIn")}
                key={newForm.key("Requested.TimeIn")}
              />
              <TimePickerInput
                required
                label="Offset To"
                value={newForm.values.Requested.TimeOut}
                setValue={(time) => newForm.setFieldValue("Requested.TimeOut", time!)}
                withDropdown
                {...newForm.getInputProps("Requested.TimeOut")}
                key={newForm.key("Requested.TimeOut")}
              />
            </FormGroup>
            <TextInput
              label="Reference No."
              placeholder="Enter reference no."
              maxLength={14}
              {...newForm.getInputProps("ReferenceNo")}
              key={newForm.key("ReferenceNo")}
            />
            <TextArea
              withAsterisk
              label="Reason"
              name="Reason"
              placeholder="Enter reason"
              value={newForm.getValues().Reason || ""}
              onChange={(event) => {
                newForm.setFieldValue("Reason", event.target.value);
                newForm.clearFieldError("Reason");
              }}
              error={newForm.errors.Reason}
            />
            <FileAttachment
              required
              label="Attachment"
              multiple
              maxFiles={10}
              lz="md"
              value={newFiles}
              errors={newForm.errors.FileAttachment}
              {...newForm.getInputProps("FileAttachment")}
              setFieldError={(msg) => newForm.setFieldError("FileAttachment", msg)}
              clearFieldError={() => newForm.clearFieldError("FileAttachment")}
              onChange={(fileList) => {
                if (fileList.length > 0) {
                  setFiles("new", fileList);
                  newForm.setFieldValue("FileAttachment", fileList);
                  newForm.clearFieldError("FileAttachment");
                } else {
                  setFiles("new", []);
                  newForm.setFieldValue("FileAttachment", undefined);
                }
              }}
            />
          </Group>
        </Stack>
      </Modal>
    </Fragment>
  );
}
