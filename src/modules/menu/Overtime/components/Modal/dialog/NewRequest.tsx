/**
 * @version    HRDotNet(v.2.0.0)
 * @author     Hersvin Fred De La Cruz Labastida
 */

import { Fragment, useState } from "react";
import { Group, Stack } from "@mantine/core";
import { DateTimeUtils } from "@shared/utils/DateTimeUtils";
import { ModalProps } from "@shared/assets/types/Modal";
import { TimePickerInput, TextArea, TextInput, Modal, FileAttachment, FormGroup } from "@shared/components";
import { useOvertimeStore } from "../../../store";
import { useSetTimer } from "@shared/utils/SetTimer";
import ErrorNotification from "@shared/components/error-toast";
import { useNewRequestOTForm } from "@shared/hooks/useForm/OT";
import { ModalNames } from "@shared/assets/enums/Modal";
import ModalFooterButton from "@shared/ui/modals/footer";
import { FieldType } from "@shared/components/input-fields/text-input";
import { appendFormData } from "@shared/hooks/useAppendForm";
import { appendHistoryItem, generateHistoryItem } from "@shared/utils/useHistory";
import NewRequestOTDate from "./OvertimeDate/NewRequestOTDate";
import { useProfileQuery } from "@shared/api/lookups";
import { handleFormatName } from "@shared/utils/sharedUtils";

type NewRequestFormValues = ReturnType<typeof useNewRequestOTForm>;

interface NewRequestProps extends ModalProps {
  newForm: NewRequestFormValues;
}

export default function NewRequest({ opened, newForm }: NewRequestProps) {
  const { ...props } = useOvertimeStore();
  const [openOtDate, setOpenOtDate] = useState<boolean>(false);

  const newFiles = props.files["new"] ?? [];

  const { data: profile } = useProfileQuery();

  const employeeName = profile?.personalInformation.name;
  const formatName = handleFormatName(employeeName);
  const handleSubmit = (values: typeof newForm.values) => {
    const dateToHistory = DateTimeUtils.getIsoDateWord(values.DateFiled!);
    const formData = new FormData();
    const generateEditLog = generateHistoryItem(values.Reason, formatName, "New", dateToHistory);
    const editLog = appendHistoryItem(null, generateEditLog);
    props.setOpenDialog(ModalNames.Empty);
    props.setRequestData({
      DateFiled: DateTimeUtils.isoToDateWord(values.DateFiled!),
      Requested: {
        TimeIn: values.Requested.TimeIn,
        TimeOut: values.Requested.TimeOut,
      },
      Actual: {
        TimeIn: values.Actual.TimeIn,
        TimeOut: values.Actual.TimeOut,
      },
      Shift: props.otDate.shiftSchedule,
      Reference: values.ReferenceNo,
    });
    appendFormData(formData, {
      ...values,
      DateFiled: DateTimeUtils.getIsoDateToDash(values.DateFiled!),
      Requested: {
        TimeIn: DateTimeUtils.timeSecondsSetZeroSeconds(values.Requested.TimeIn),
        TimeOut: DateTimeUtils.timeSecondsSetZeroSeconds(values.Requested.TimeOut),
      },
      Actual: {
        TimeIn: DateTimeUtils.timeWithSeconds(values.Actual.TimeIn),
        TimeOut: DateTimeUtils.timeWithSeconds(values.Actual.TimeOut),
      },
      Schedule: {
        Id: values.Schedule.Id,
        Name: values.Schedule.Name,
        Date: values.Schedule.Date,
        TimeIn: values.Schedule.TimeIn,
        TimeOut: values.Schedule.TimeOut,
        BreakTimeIn: values.Schedule.BreakTimeIn,
        BreakTimeOut: values.Schedule.BreakTimeOut,
        IsPremium: values.Schedule.IsPremium,
        ShiftType: values.Schedule.ShiftType,
        ShiftTypeId: values.Schedule.ShiftTypeId,
      },
      EditLog: editLog,
      Reason: values.Reason.trim(),
      ReferenceNo: values.ReferenceNo.trim(),
    });

    newFiles.forEach((file) => formData.append("FileAttachment", file));
    props.setFormData(formData);
    props.setOpenConfirmation(ModalNames.New);
  };

  const handleClose = () => {
    if (newForm.isDirty()) props.setOpenConfirmation(ModalNames.DiscardConfirmation);
    else props.setOpenDialog(ModalNames.Empty);

    newForm.clearErrors();
  };

  useSetTimer(() => props.setError(""), opened);

  const dateProps = newForm.getInputProps("Schedule.Id");

  return (
    <Fragment>
      <Modal
        opened={opened}
        onClose={handleClose}
        centered
        header="New Request"
        formProps={{ id: "new-request-overtime", onSubmit: newForm.onSubmit(handleSubmit) }}
        footer={<ModalFooterButton formId="new-request-overtime" handleClose={handleClose} />}>
        <Stack className="w-full h-full mb-20">
          <ErrorNotification errors={props.error} />
          <Group className="w-full">
            <NewRequestOTDate
              opened={openOtDate}
              onClose={() => setOpenOtDate(false)}
              selectedRecord={props.selectedOtDate}
              setSelectedRecord={(data) => {
                props.setSelectedOtDate(data!);
              }}
              onSelect={(record) => {
                newForm.setValues({
                  DateFiled: DateTimeUtils.getIsoDateToDash(record?.date!),
                  Schedule: {
                    Id: record?.schedule.id!,
                    Name: record?.schedule.name!,
                    Date: DateTimeUtils.getIsoDateToDash(record?.schedule.date!),
                    TimeIn: record?.schedule.timeIn!,
                    TimeOut: record?.schedule.timeOut!,
                    BreakTimeIn: record?.schedule.breakTimeIn!,
                    BreakTimeOut: record?.schedule.breakTimeOut!,
                    IsPremium: record?.schedule.isPremium!,
                    ShiftType: record?.schedule.shiftType?.shiftType!,
                    ShiftTypeId: record?.schedule.shiftType?.shiftTypeId!,
                  },
                  Actual: {
                    TimeIn: record?.actual.dateFrom!,
                    TimeOut: record?.actual.dateTo!,
                  },
                });
                props.setOtDate({
                  otDate: DateTimeUtils.isoToDateWord(record?.date!),
                  shiftSchedule: record?.schedule.name!,
                  actualIn: DateTimeUtils.timeWithSeconds(record?.actual.dateFrom!),
                  actualOut: DateTimeUtils.timeWithSeconds(record?.actual.dateTo!),
                });

                setOpenOtDate(false);
              }}
            />
            <FormGroup>
              <TextInput
                type={FieldType.LookUp}
                label="Overtime Date"
                placeholder="Select overtime date"
                withAsterisk
                value={props.otDate.otDate}
                onClickLookUp={() => setOpenOtDate(true)}
                error={dateProps.error!}
              />
              <TextInput isDisabled label="Schedule" value={props.otDate.shiftSchedule} />
            </FormGroup>

            <FormGroup>
              <TextInput
                isDisabled
                label="Actual OT In"
                value={props.otDate.actualIn ? DateTimeUtils.isoToTimeSecondToPMAM(props.otDate.actualIn) : ""}
              />
              <TextInput
                isDisabled
                label="Actual OT Out"
                value={props.otDate.actualOut ? DateTimeUtils.isoToTimeSecondToPMAM(props.otDate.actualOut) : ""}
              />
            </FormGroup>

            <FormGroup>
              <TimePickerInput
                required
                label="OT From"
                size="md"
                value={newForm.values.Requested.TimeIn}
                defaultValue={
                  props.requestData.Requested.TimeIn
                    ? props.requestData.Requested.TimeIn
                    : newForm.values.Requested.TimeIn
                }
                setValue={(time) => newForm.setFieldValue("Requested.TimeIn", time!)}
                withDropdown
                {...newForm.getInputProps("Requested.TimeIn")}
                key={newForm.key("Requested.TimeIn")}
              />
              <TimePickerInput
                required
                label="OT To"
                size="md"
                value={newForm.values.Requested.TimeOut}
                defaultValue={
                  props.requestData.Requested.TimeOut
                    ? props.requestData.Requested.TimeOut
                    : newForm.values.Requested.TimeOut
                }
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
              multiple={true}
              maxFiles={10}
              lz="md"
              value={newFiles}
              setFieldError={(msg) => newForm.setFieldError("FileAttachment", msg)}
              clearFieldError={() => newForm.clearFieldError("FileAttachment")}
              onChange={(fileList) => {
                if (fileList.length > 0) {
                  props.setFiles("new", fileList);
                  newForm.setFieldValue("FileAttachment", fileList);
                  return;
                }
                props.setFiles("new", []);
                newForm.setFieldValue("FileAttachment", undefined);
              }}
              errors={newForm.errors.FileAttachment!}
            />
          </Group>
        </Stack>
      </Modal>
    </Fragment>
  );
}
