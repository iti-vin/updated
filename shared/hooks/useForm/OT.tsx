import { CreateEditOvertime, CreateEditOvertimeValues } from "@/modules/menu/Overtime/models/request";
import { FormValidateInput, useForm } from "@mantine/form";
import { useValidate } from "../useValidation";
import { DateTimeUtils } from "@shared/utils/DateTimeUtils";
import dayjs from "dayjs";

export interface Request {
  Id: number | undefined;
  Name: string;
  Date: string;
}

export const useNewRequestOTForm = () =>
  useForm<CreateEditOvertime>({
    mode: "uncontrolled",
    initialValues: CreateEditOvertimeValues,
    validate: baseValidate,
  });

export const useEditRequestOTForm = () =>
  useForm<CreateEditOvertime>({
    mode: "uncontrolled",
    initialValues: CreateEditOvertimeValues,
    validate: baseValidate,
  });

export const useFileOnBehalfRequestOTForm = () =>
  useForm<CreateEditOvertime & { ForEmployeeId: number }>({
    mode: "uncontrolled",
    initialValues: { ...CreateEditOvertimeValues, ForEmployeeId: 0 },
    validate: {
      ...baseValidate,
      ForEmployeeId: (value: number) => (value === 0 ? "Employee Name is required." : null),
    },
  });

export const normalizeOvertime = (values: CreateEditOvertime) => {
  if (!values) return null;
  const actual = values.Actual;
  const requested = values.Requested;

  const [hoursIn, minutesIn] = values.Schedule.TimeIn.split(":").map(Number);
  const [hoursOut, minutesOut] = values.Actual.TimeOut.split(":").map(Number);
  const scheduleDate = DateTimeUtils.getIsoDateToDash(values.Schedule.Date!);

  let scheduleTimeIn = dayjs(scheduleDate).add(hoursIn, "hour").add(minutesIn, "minutes").toDate();
  let scheduleTimeOut = dayjs(scheduleDate).add(hoursOut, "hours").add(minutesOut, "minutes").toDate();
  let actualTimeIn = new Date(dayjs(actual.TimeIn!).toISOString());
  let actualTimeOut = new Date(dayjs(actual.TimeOut!).toISOString());

  const timeIn = `${DateTimeUtils.getIsoDateToDash(actualTimeIn.toString())} ${requested.TimeIn}`;
  let requestedTimeIn = dayjs(timeIn).toDate();

  let timeOut = `${DateTimeUtils.getIsoDateToDash(actualTimeIn.toString())} ${requested.TimeOut}`;
  let requestedTimeOut = dayjs(timeOut).toDate();

  const isLessThan = requestedTimeOut < requestedTimeIn;

  if (isLessThan) {
    timeOut = `${DateTimeUtils.getIsoDateToDash(actualTimeOut.toString())} ${requested.TimeOut}`;
    requestedTimeOut = dayjs(timeOut).toDate();
  }

  const isOvernightShift = values.Schedule.ShiftTypeId === 2;

  if (isOvernightShift) {
    scheduleTimeOut = dayjs(scheduleDate).add(hoursOut, "hours").add(minutesOut, "minutes").toDate();

    if (scheduleTimeIn > scheduleTimeOut) {
      scheduleTimeOut = dayjs(scheduleTimeOut).add(1, "day").toDate();
    }
  }
  return { scheduleTimeIn, scheduleTimeOut, actualTimeIn, actualTimeOut, requestedTimeIn, requestedTimeOut };
};

export const baseValidate: FormValidateInput<CreateEditOvertime> = {
  Schedule: {
    Id: (value) => {
      if (value === 0) return "Overtime Date is required.";
      return null;
    },
  },
  Requested: {
    TimeIn: (value, values) => {
      if (!value) return "OT From is required.";
      const overtime = normalizeOvertime(values);
      if (!overtime) return null;

      const { requestedTimeIn, actualTimeIn, actualTimeOut } = overtime;

      if (requestedTimeIn < actualTimeIn) {
        return "OT From must be equal or later than Actual OT In";
      }

      if (requestedTimeIn >= actualTimeOut) {
        return "OT From must be earlier than Actual OT Out";
      }

      return null;
    },

    TimeOut: (value, values) => {
      if (!value) return "OT To is required.";

      const overtime = normalizeOvertime(values);
      if (!overtime) return null;

      const { requestedTimeOut, actualTimeOut } = overtime;

      if (requestedTimeOut > actualTimeOut) {
        return "OT To must be equal or earlier than Actual OT Out";
      }

      return null;
    },
  },
  Reason: useValidate.Reason,
  FileAttachment: useValidate.FileAttachment,
};

const { FileAttachment, ...restValidate } = baseValidate;

export const editValidate: FormValidateInput<CreateEditOvertime> = {
  ...restValidate,
};
