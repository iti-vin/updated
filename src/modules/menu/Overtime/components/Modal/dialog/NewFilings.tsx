/**
 * @version    HRDotNet(v.2.0.0)
 * @author     Hersvin Fred De La Cruz Labastida
 */

import { Fragment, useState } from "react";
import { Group, Stack } from "@mantine/core";
import { ModalProps } from "@shared/assets/types/Modal";
import { TimePickerInput, TextArea, TextInput, Modal, FileAttachment, FormGroup } from "@shared/components";
import { DateTimeUtils } from "@shared/utils/DateTimeUtils";
import { useOvertimeStore } from "../../../store";
import { useFileOnBehalfRequestOTForm } from "@shared/hooks/useForm/OT";
import { useSetTimer } from "@shared/utils/SetTimer";
import ErrorNotification from "@shared/components/error-toast";
import { ModalNames } from "@shared/assets/enums/Modal";
import ModalFooterButton from "@shared/ui/modals/footer";
import { FieldType } from "@shared/components/input-fields/text-input";
import { appendFormData } from "@shared/hooks/useAppendForm";
import { handleFormatName, toTitleCase } from "@shared/utils/sharedUtils";
import { appendHistoryItem, generateHistoryItem } from "@shared/utils/useHistory";
import { Employees } from "@shared/modules/maintenance";
import NewRequestOTDate from "./OvertimeDate/NewRequestOTDate";
import { useProfileQuery } from "@shared/api/lookups";
import { CreateEditOvertimeValues } from "../../../models/request";

type FileOnBehalfForm = ReturnType<typeof useFileOnBehalfRequestOTForm>;

interface NewRequestProps extends ModalProps {
  fileOnBehalfForm: FileOnBehalfForm;
}

export default function NewFilings({ opened, fileOnBehalfForm }: NewRequestProps) {
  const [openOtDate, setOpenOtDate] = useState<boolean>(false);

  const {
    files,
    setFiles,
    requestData,
    setRequestData,
    setOtDate,
    otDate,
    setEmployee,
    employee,
    setError,
    error,
    setFormData,
    setOpenConfirmation,
    setOpenDialog,
    selectedEmployee,
    setSelectedEmployee,
    selectedOtDate,
    setSelectedOtDate,
  } = useOvertimeStore();

  const { data: profile } = useProfileQuery();

  const employeeName = profile?.personalInformation.name;
  const formatName = handleFormatName(employeeName);
  useSetTimer(() => setError(""), opened);
  const onBehalfFiles = files["onBehalf"] ?? [];
  const [openEmployees, setOpenEmployees] = useState(false);

  const onHandleSubmit = (values: typeof fileOnBehalfForm.values) => {
    const formData = new FormData();

    const dateToHistory = DateTimeUtils.getIsoDateWord(values.DateFiled!);
    const generateEditLog = generateHistoryItem(
      values.Reason,
      formatName,
      "FileOnBehalf",
      dateToHistory,
      employee.name
    );
    const editLog = appendHistoryItem(null, generateEditLog);
    setOpenDialog(ModalNames.Empty);
    setRequestData({
      DateFiled: DateTimeUtils.getIsoDateWord(values.DateFiled!),
      Requested: {
        TimeIn: values.Requested.TimeIn,
        TimeOut: values.Requested.TimeOut,
      },
      Actual: {
        TimeIn: values.Actual.TimeIn,
        TimeOut: values.Actual.TimeOut,
      },
      Shift: otDate.shiftSchedule,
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
      EditLog: editLog,
      Reason: values.Reason.trim(),
      ReferenceNo: values.ReferenceNo.trim(),
    });

    onBehalfFiles.forEach((file) => formData.append("FileAttachment", file));
    setFormData(formData);
    setOpenConfirmation(ModalNames.OnBehalf);
  };

  const handleClose = () => {
    if (fileOnBehalfForm.isDirty()) setOpenConfirmation(ModalNames.DiscardConfirmation);
    else setOpenDialog(ModalNames.Empty);
  };

  const onHandleSelect = () => {
    if (selectedEmployee.length >= 1) {
      setEmployee({ id: selectedEmployee[0].id, name: selectedEmployee[0].name });
      setOtDate({ otDate: "", shiftSchedule: "", actualIn: "", actualOut: "" });
      setOpenEmployees(false);
    }

    fileOnBehalfForm.setValues({
      ForEmployeeId: selectedEmployee[0].id,
      Schedule: CreateEditOvertimeValues["Schedule"],
    });
  };

  const dateProps = fileOnBehalfForm.getInputProps("Schedule.Id");

  return (
    <Fragment>
      <Modal
        opened={opened}
        onClose={handleClose}
        header="File On Behalf"
        formProps={{ id: "onbehalf-overtime", onSubmit: fileOnBehalfForm.onSubmit(onHandleSubmit) }}
        footer={<ModalFooterButton formId="onbehalf-overtime" handleClose={handleClose} />}>
        <Stack className="w-full h-full  mb-20">
          <ErrorNotification errors={error} />
          <Group className="w-full">
            <TextInput
              withAsterisk
              label="Employee Name"
              placeholder="Select employee name"
              defaultValue={toTitleCase(employee.name)}
              type={FieldType.LookUp}
              onClickLookUp={() => {
                setOpenEmployees(true);
                setSelectedEmployee([{ id: employee.id, name: employee.name }]);
              }}
              error={fileOnBehalfForm.errors.ForEmployeeId === undefined ? "" : fileOnBehalfForm.errors.ForEmployeeId}
            />

            {/* Employee List Modal */}
            <Employees
              opened={openEmployees}
              onClose={() => setOpenEmployees(false)}
              onSelect={onHandleSelect}
              selectedRecords={selectedEmployee}
              setSelectedRecords={setSelectedEmployee}
            />

            <FormGroup>
              <TextInput
                withAsterisk
                type={FieldType.LookUp}
                label="Overtime Date"
                placeholder={employee.id === 0 ? "" : "Select overtime date"}
                onClickLookUp={() => setOpenOtDate(true)}
                value={otDate.otDate}
                isDisabled={employee.id === 0}
                error={dateProps.error!}
              />
              {/* Excess Hour List Modal  */}
              <NewRequestOTDate
                opened={openOtDate}
                onClose={() => setOpenOtDate(false)}
                selectedRecord={selectedOtDate}
                setSelectedRecord={(data) => {
                  setSelectedOtDate(data!);
                }}
                onSelect={(record) => {
                  setOpenOtDate(false);
                  setSelectedOtDate(record!);
                  fileOnBehalfForm.setValues({
                    DateFiled: DateTimeUtils.getIsoDateToDash(record?.date!),
                    ShiftType: {
                      ShiftType: record?.schedule.shiftType.shiftType!,
                      ShiftTypeId: record?.schedule.shiftType.shiftTypeId!,
                    },
                    Schedule: {
                      Id: record?.schedule.id!,
                      Name: record?.schedule.name!,
                      Date: DateTimeUtils.getIsoDateToDash(record?.schedule.date!),
                      TimeIn: record?.schedule.timeIn!,
                      TimeOut: record?.schedule.timeOut!,
                      BreakTimeIn: record?.schedule.breakTimeIn!,
                      BreakTimeOut: record?.schedule.breakTimeOut!,
                      IsPremium: record?.schedule.isPremium!,
                      ShiftType: record?.schedule.shiftType.shiftType!,
                      ShiftTypeId: record?.schedule.shiftType.shiftTypeId!,
                    },
                    Actual: {
                      TimeIn: record?.actual.dateFrom!,
                      TimeOut: record?.actual.dateTo!,
                    },
                  });
                  setOtDate({
                    otDate: DateTimeUtils.isoToDateWord(record?.date!),
                    shiftSchedule: record?.schedule.name!,
                    actualIn: DateTimeUtils.timeWithSeconds(record?.actual.dateFrom!),
                    actualOut: DateTimeUtils.timeWithSeconds(record?.actual.dateTo!),
                  });
                }}
              />
              <TextInput isDisabled label="Schedule" value={otDate.shiftSchedule} />
            </FormGroup>

            <FormGroup>
              <TextInput
                isDisabled
                label="Actual OT In"
                value={otDate.actualIn ? DateTimeUtils.isoToTimeSecondToPMAM(otDate.actualIn) : ""}
              />
              <TextInput
                isDisabled
                label="Actual OT Out"
                value={otDate.actualOut ? DateTimeUtils.isoToTimeSecondToPMAM(otDate.actualOut) : ""}
              />
            </FormGroup>

            <FormGroup>
              <TimePickerInput
                label="OT From"
                size="md"
                withDropdown
                required
                value={fileOnBehalfForm.values.Requested.TimeIn}
                defaultValue={
                  requestData.Requested.TimeIn ? requestData.Requested.TimeIn : fileOnBehalfForm.values.Requested.TimeIn
                }
                setValue={(time) => fileOnBehalfForm.setFieldValue("Requested.TimeIn", time!)}
                {...fileOnBehalfForm.getInputProps("Requested.TimeIn")}
                key={fileOnBehalfForm.key("Requested.TimeIn")}
              />
              <TimePickerInput
                label="OT To"
                size="md"
                withDropdown
                required
                value={fileOnBehalfForm.values.Requested.TimeOut}
                defaultValue={
                  requestData.Requested.TimeOut
                    ? requestData.Requested.TimeOut
                    : fileOnBehalfForm.values.Requested.TimeOut
                }
                setValue={(time) => fileOnBehalfForm.setFieldValue("Requested.TimeOut", time!)}
                {...fileOnBehalfForm.getInputProps("Requested.TimeOut")}
                key={fileOnBehalfForm.key("Requested.TimeOut")}
              />
            </FormGroup>

            <TextInput
              label="Reference No."
              placeholder="Enter reference no."
              maxLength={14}
              {...fileOnBehalfForm.getInputProps("ReferenceNo")}
              key={fileOnBehalfForm.key("ReferenceNo")}
            />
            <TextArea
              withAsterisk
              label="Reason"
              name="Reason"
              placeholder="Enter a reason"
              value={fileOnBehalfForm.getValues().Reason || ""}
              onChange={(event) => {
                fileOnBehalfForm.setFieldValue("Reason", event.target.value);
                fileOnBehalfForm.clearFieldError("Reason");
              }}
              error={fileOnBehalfForm.errors.Reason}
            />
            <FileAttachment
              required
              label="Attachment"
              multiple={true}
              maxFiles={10}
              lz="md"
              value={onBehalfFiles}
              setFieldError={(msg) => fileOnBehalfForm.setFieldError("FileAttachment", msg)}
              clearFieldError={() => fileOnBehalfForm.clearFieldError("FileAttachment")}
              onChange={(fileList) => {
                if (fileList.length > 0) {
                  setFiles("onBehalf", fileList);
                  fileOnBehalfForm.setFieldValue("FileAttachment", fileList);
                  return;
                }
                setFiles("onBehalf", []);
                fileOnBehalfForm.setFieldValue("FileAttachment", undefined);
              }}
              errors={fileOnBehalfForm.errors.FileAttachment!}
            />
          </Group>
        </Stack>
      </Modal>
    </Fragment>
  );
}
