import { RequestFormOffset, RequestFormOffsetValues } from "@/modules/menu/Offset/models/request";
import { FormValidateInput, useForm } from "@mantine/form";
import { useValidate } from "../useValidation";

export const useNewRequestOffForm = () =>
  useForm<RequestFormOffset>({
    mode: "uncontrolled",
    initialValues: RequestFormOffsetValues,
    validate: baseValidate,
  });

export const useEditRequestOffForm = () =>
  useForm<RequestFormOffset>({
    mode: "uncontrolled",
    initialValues: RequestFormOffsetValues,
    validate: baseValidate,
  });

export const useFileOnBehalfRequestOffForm = () =>
  useForm<RequestFormOffset & { ForEmployeeId: number }>({
    mode: "uncontrolled",
    initialValues: { ...RequestFormOffsetValues, ForEmployeeId: 0 },
    validate: {
      ...baseValidate,
      ForEmployeeId: (value: number) => (value === 0 ? "Employee Name is required." : null),
    },
  });

export const baseValidate: FormValidateInput<RequestFormOffset> = {
  Schedule: {
    Id: (value) => {
      if (value === 0) return "Offset Date is required.";
      return null;
    },
  },
  Requested: {
    TimeIn: (value, values) => {
      if (!value) return "Offset From is required.";

      const actualIn = values.Actual.TimeIn;
      if (!value) return null;
      if (!actualIn) return null;

      const isNextDay = values.Schedule.ShiftType === "Next Day";

      let actual = toMinutes(actualIn);
      let requested = toMinutes(value);

      // If requested is "night time" (>= 12:00 noon), treat as previous day
      if (isNextDay && requested >= 12 * 60) {
        requested -= 1440;
      }

      if (requested < actual) {
        return "Offset From must be equal or later than Actual Offset In.";
      }

      return null;
    },

    TimeOut: (value, values) => {
      if (!value) return "Offset To is required.";

      const actual = values.Actual.TimeOut;
      const requestedFrom = values.Requested.TimeIn;
      const requestedTo = value;

      if (!actual) return null;

      let actualMin = toMinutes(actual);
      let fromMin = toMinutes(requestedFrom);
      let toMin = toMinutes(requestedTo);

      // normalize requested range
      let { start: normFrom, end: normTo } = normalizeRange(fromMin, toMin);

      // normalize actual range
      let { end: normActual } = normalizeRange(fromMin, actualMin);

      // if TO > actual OUT
      if (normTo > normActual) {
        return "Offset To must be equal or earlier than Actual Offset Out.";
      }

      if (normTo < normFrom) {
        return "Offset To must be later than Offset From";
      }

      return null;
    },
  },

  Reason: useValidate.Reason,
  FileAttachment: useValidate.FileAttachment,
};

const toMinutes = (time: string) => {
  const [h, m] = time.split(":").map(Number);
  return h * 60 + m;
};

const normalizeRange = (start: number, end: number) => {
  // if crosses midnight → extend end
  if (end < start) {
    end += 24 * 60;
  }
  return { start, end };
};
