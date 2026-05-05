/**
 * @version    HRDOffsetNet(v.2.0.0)
 * @author     Hersvin Fred De La Cruz Labastida
 */

import { Fragment, useState } from "react";
import { Group, Stack } from "@mantine/core";
import { DateTimeUtils } from "@shared/utils/DateTimeUtils";
import { ModalProps } from "@shared/assets/types/Modal";
import { FileAttachment, FormGroup, Modal, TextArea, TextInput, TimePickerInput } from "@shared/components";
import { useFileOnBehalfRequestOffForm } from "@shared/hooks/useForm/OFF";
import { useOffsetStore } from "../../../store";
import { ModalNames } from "@shared/assets/enums/Modal";
import { useSetTimer } from "@shared/utils/SetTimer";
import ErrorNotification from "@shared/components/error-toast";
import ModalFooterButton from "@shared/ui/modals/footer";
import { FieldType } from "@shared/components/input-fields/text-input";
import { appendHistoryItem, generateHistoryItem } from "@shared/utils/useHistory";
import { appendFormData } from "@shared/hooks/useAppendForm";
import { useProfileQuery } from "@shared/api/lookups";
import { handleFormatName } from "@shared/utils/sharedUtils";
import OffsetDateLookup from "./OffsetDate/OffsetDateLookup";
import { Employees } from "@shared/modules/maintenance";

type NewFilingsFormValues = ReturnType<typeof useFileOnBehalfRequestOffForm>;

interface Props extends ModalProps {
  fileOnBehalf: NewFilingsFormValues;
}
export default function NewFilings({ opened, fileOnBehalf }: Props) {
  const [openOffDate, setOpenOffDate] = useState<boolean>(false);

  const {
    setOffDate,
    setRequestData,
    setOpenDialog,
    setOpenConfirmation,
    setEmployee,
    setError,
    setFormData,
    setFiles,
    setSelectedEmployee,
    setSelectedOffDate,
  } = useOffsetStore();
  const { employee, offDate, error, requestData, files, selectedEmployee, selectedOffDate } = useOffsetStore();

  const { data: profile } = useProfileQuery();
  const employeeName = profile?.personalInformation.name;
  const formatName = handleFormatName(employeeName);

  const onBehalfFiles = files["onBehalf"] ?? [];
  const [openEmployees, setOpenEmployees] = useState(false);

  const handleSubmit = (values: typeof fileOnBehalf.values) => {
    if (!values.Schedule?.Id) {
      setError("Offset date is required.");
      return;
    }
    const formData = new FormData();
    const referenceNo = values.ReferenceNo?.trim() ?? "";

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
        TimeIn: DateTimeUtils.timeSecondsSetZeroSeconds(values.Requested.TimeIn),
        TimeOut: DateTimeUtils.timeSecondsSetZeroSeconds(values.Requested.TimeOut),
      },
      Actual: {
        TimeIn: DateTimeUtils.timeSecondsSetZeroSeconds(values.Actual.TimeIn),
        TimeOut: DateTimeUtils.timeSecondsSetZeroSeconds(values.Actual.TimeOut),
      },
      Shift: offDate.shiftSchedule ? offDate.shiftSchedule : values.Schedule.Name,
      Reference: referenceNo,
    });
    appendFormData(formData, {
      ...values,
      Datefiled: DateTimeUtils.getIsoDateToDash(values.DateFiled!),
      Requested: {
        TimeIn: DateTimeUtils.timeSecondsSetZeroSeconds(values.Requested.TimeIn),
        TimeOut: DateTimeUtils.timeSecondsSetZeroSeconds(values.Requested.TimeOut),
      },
      Actual: {
        TimeIn: DateTimeUtils.timeSecondsSetZeroSeconds(values.Actual.TimeIn),
        TimeOut: DateTimeUtils.timeSecondsSetZeroSeconds(values.Actual.TimeOut),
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
      ReferenceNo: referenceNo,
      Reason: values.Reason.trim(),
      EditLog: editLog,
    });
    onBehalfFiles.forEach((file) => formData.append("FileAttachment", file));
    setFormData(formData);
    setOpenConfirmation(ModalNames.OnBehalfConfirmation);
  };

  const handleClose = () => {
    if (fileOnBehalf.isDirty()) {
      setOpenConfirmation(ModalNames.DiscardConfirmation);
    } else {
      fileOnBehalf.reset();
      setOffDate({ offDate: "", shiftSchedule: "", actualIn: "", actualOut: "" });
      setOpenDialog(ModalNames.Empty);
    }
  };

  useSetTimer(() => setError(""), opened);

  const onHandleSelect = () => {
    if (selectedEmployee.length >= 1) {
      setEmployee({ id: selectedEmployee[0].id, name: selectedEmployee[0].name });

      setOffDate({ offDate: "", shiftSchedule: "", actualIn: "", actualOut: "" });
      setSelectedOffDate(null);
      fileOnBehalf.setFieldValue("Schedule.Id", 0);
      fileOnBehalf.setFieldValue("DateFiled", "");

      fileOnBehalf.setFieldValue("Schedule", {
        Id: 0,
        Name: "",
        Date: "",
        TimeIn: "",
        TimeOut: "",
        BreakTimeIn: "",
        BreakTimeOut: "",
        IsPremium: false,
        ShiftType: "",
        ShiftTypeId: 0,
      });

      fileOnBehalf.setFieldValue("Actual", {
        TimeIn: "",
        TimeOut: "",
      });

      setOpenEmployees(false);
    }

    fileOnBehalf.setFieldValue("ForEmployeeId", selectedEmployee[0].id);
  };

  const dateProps = fileOnBehalf.getInputProps("Schedule.Id");

  return (
    <Fragment>
      <Modal
        opened={opened}
        onClose={handleClose}
        header="File On Behalf"
        formProps={{ id: "onbehalf-offset", onSubmit: fileOnBehalf.onSubmit(handleSubmit) }}
        footer={<ModalFooterButton formId="onbehalf-offset" handleClose={handleClose} />}>
        <Stack className="w-full h-full">
          <Group className="w-full">
            <ErrorNotification errors={error} />
            <TextInput
              withAsterisk
              readOnly
              type={FieldType.LookUp}
              label="Employee Name"
              placeholder="Select employee name"
              value={employee.name}
              className="border-none w-full"
              onClickLookUp={() => {
                setOpenEmployees(true);
                setSelectedEmployee([{ id: employee.id, name: employee.name }]);
              }}
              error={fileOnBehalf.errors.ForEmployeeId === undefined ? "" : fileOnBehalf.errors.ForEmployeeId}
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
                label="Offset Date"
                placeholder={employee.id === 0 ? "" : "Select offset date"}
                value={offDate.offDate}
                isDisabled={employee.id === 0}
                onClickLookUp={() => setOpenOffDate(true)}
                error={dateProps.error!}
              />

              <OffsetDateLookup
                opened={openOffDate}
                onClose={() => setOpenOffDate(false)}
                key={openOffDate ? "open" : "closed"}
                selectedRecord={selectedOffDate}
                setSelectedRecord={(data) => {
                  setSelectedOffDate(data!);
                }}
                onSelect={(record: any) => {
                  setOpenOffDate(false);
                  setSelectedOffDate(record!);
                  fileOnBehalf.setValues({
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
                      ShiftType: record?.schedule.shiftType!,
                      ShiftTypeId: record?.schedule.shiftTypeId!,
                    },
                    Actual: {
                      TimeIn: DateTimeUtils.timeWithSeconds(record.actual.dateFrom),
                      TimeOut: DateTimeUtils.timeWithSeconds(record.actual.dateTo),
                    },
                  });

                  setOffDate({
                    offDate: DateTimeUtils.getIsoDateWord(record?.date!),
                    shiftSchedule: record.schedule.name,
                    actualIn: DateTimeUtils.timeWithSeconds(record.actual.dateFrom),
                    actualOut: DateTimeUtils.timeWithSeconds(record.actual.dateTo),
                  });
                }}
              />
              <TextInput isDisabled label="Schedule" value={offDate.shiftSchedule} />
            </FormGroup>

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
            <FormGroup>
              <TimePickerInput
                required
                label="Offset From"
                value={fileOnBehalf.values.Requested.TimeIn}
                defaultValue={
                  requestData.Requested.TimeIn ? requestData.Requested.TimeIn : fileOnBehalf.values.Requested.TimeIn
                }
                setValue={(time) => fileOnBehalf.setFieldValue("Requested.TimeIn", time!)}
                withDropdown
                {...fileOnBehalf.getInputProps("Requested.TimeIn")}
                key={fileOnBehalf.key("Requested.TimeIn")}
              />
              <TimePickerInput
                required
                label="Offset To"
                value={fileOnBehalf.values.Requested.TimeOut}
                defaultValue={
                  requestData.Requested.TimeOut ? requestData.Requested.TimeOut : fileOnBehalf.values.Requested.TimeOut
                }
                setValue={(time) => fileOnBehalf.setFieldValue("Requested.TimeOut", time!)}
                withDropdown
                {...fileOnBehalf.getInputProps("Requested.TimeOut")}
                key={fileOnBehalf.key("Requested.TimeOut")}
              />
            </FormGroup>

            <TextInput
              label="Reference No."
              placeholder="Enter reference no."
              maxLength={14}
              {...fileOnBehalf.getInputProps("ReferenceNo")}
              key={fileOnBehalf.key("ReferenceNo")}
            />

            <TextArea
              withAsterisk
              label="Reason"
              name="Reason"
              placeholder="Enter reason"
              value={fileOnBehalf.getValues().Reason || ""}
              onChange={(event) => {
                fileOnBehalf.setFieldValue("Reason", event.target.value);
                fileOnBehalf.clearFieldError("Reason");
              }}
              error={fileOnBehalf.errors.Reason}
            />

            <FileAttachment
              required
              label="Attachment"
              multiple={true}
              maxFiles={10}
              lz="md"
              value={onBehalfFiles}
              setFieldError={(msg) => fileOnBehalf.setFieldError("FileAttachment", msg)}
              clearFieldError={() => fileOnBehalf.clearFieldError("FileAttachment")}
              {...fileOnBehalf.getInputProps("FileAttachment")}
              onChange={(fileList) => {
                if (fileList.length > 0) {
                  setFiles("onBehalf", fileList);
                  fileOnBehalf.setFieldValue("FileAttachment", fileList);
                  return;
                }
                setFiles("onBehalf", []);
                fileOnBehalf.setFieldValue("FileAttachment", undefined);
              }}
              errors={fileOnBehalf.errors.FileAttachment}
            />
          </Group>
        </Stack>
      </Modal>
    </Fragment>
  );
}
