import { TextInput } from "@shared/components";
import { useChangeOfScheduleStore } from "../store";
import { DateTimeUtils } from "@shared/utils/DateTimeUtils";
import { UseFormReturnType } from "@mantine/form";
import { CosFormRequest } from "@shared/hooks/useForm/COS";
import Details from "@shared/ui/display/Details";
import { useSchedule } from "@shared/api/lookups";

export enum ScheduleType {
  TextInput = "TextInput",
  TextField = "TextField",
}

interface ScheduleFieldProps<T extends CosFormRequest> {
  type: ScheduleType;
  form: UseFormReturnType<T> | number;
}

export function ScheduleField<T extends CosFormRequest>({ type, form }: ScheduleFieldProps<T>) {
  const { ...props } = useChangeOfScheduleStore();
  const { data } = useSchedule();

  const currentItem = props.viewItems || props.singleItem;
  if (!currentItem) return null;

  const scheduleId =
    typeof form === "number" ? form : form.getValues().Requested.Id ?? currentItem.filing?.requested.id;

  let selectedSchedule = props.selectedScheduleRecord?.find((item) => item.id === scheduleId);

  if (!selectedSchedule && data?.items) {
    selectedSchedule = data.items.find((item) => item.id === scheduleId);
  }

  const scheduleText =
    selectedSchedule && selectedSchedule.id !== 0
      ? `Your schedule is from ${DateTimeUtils.timeSecondsToUnits(
          selectedSchedule.timeIn ?? 0
        )} to ${DateTimeUtils.timeSecondsToUnits(
          selectedSchedule.timeOut ?? 0
        )}, with a break at ${DateTimeUtils.timeSecondsToUnits(
          selectedSchedule.breakIn ?? 0
        )} to ${DateTimeUtils.timeSecondsToUnits(selectedSchedule.breakOut ?? 0)}.`
      : "No schedule selected";

  const isTextField = type === ScheduleType.TextField;
  const isTextInput = type === ScheduleType.TextInput;

  return (
    <>
      {isTextInput && <TextInput label="Schedule Details" value={scheduleText} isDisabled />}
      {isTextField && <Details direction="row" label="Schedule Details:" value={scheduleText} />}
    </>
  );
}
