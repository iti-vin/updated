import { useForm } from "@mantine/form";

interface LookUpProps {
  id: number;
  name: string;
}

export interface SchedulePayloadItem {
  dayOfWeek: number;
  day: string;
  schedule: LookUpProps;
  shiftType: LookUpProps;
  shiftHours: number;
  timeIn: string;
  timeOut: string;
  breakIn: string;
  breakOut: string;
  isRestDay: boolean;
}

export interface ERTimekeepingFormProps {
  schedules: SchedulePayloadItem[];
}

const lookUpValues: LookUpProps = { id: 0, name: "" };

const defaultScheduleItem: SchedulePayloadItem = {
  dayOfWeek: 0,
  day: "",
  schedule: lookUpValues,
  shiftType: lookUpValues,
  shiftHours: 0,
  timeIn: "",
  timeOut: "",
  breakIn: "",
  breakOut: "",
  isRestDay: false,
};

export const erTimekeepingFormValues: ERTimekeepingFormProps = {
  schedules: [defaultScheduleItem],
};

export const useEditERTimekeepingForm = () =>
  useForm<ERTimekeepingFormProps>({
    mode: "controlled",
    initialValues: erTimekeepingFormValues,
  });
