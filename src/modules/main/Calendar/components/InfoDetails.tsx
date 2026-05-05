import { Checkbox } from "@shared/components";
import { InputFieldType, TextField } from "@shared/components/text-field";
import { DateTimeUtils } from "@shared/utils/DateTimeUtils";
import { toTitleCase } from "@shared/utils/sharedUtils";
import { normalizeLeaveName } from "@shared/utils/useLeaveNames";
import { placeholder } from "shared/assets/data/placeholder.json";

export const DisplayInfoDetails = ({ source, items }: { source: string; items: any }) => {
  const normalizedSource = normalizeLeaveName(source);

  switch (normalizedSource) {
    case "Missed Log":
      return (
        <>
          <TextField
            type={InputFieldType.TextInput}
            label={placeholder.missedLogDate.label}
            value={DateTimeUtils.dateDefaultToHalfMonthWord(items?.dateFiled)}
          />

          <TextField type={InputFieldType.TextInput} label={placeholder.logType.label} value={items?.logType?.name} />
          <TextField
            type={InputFieldType.TextInput}
            label={placeholder.logTime.label}
            value={DateTimeUtils.isoToTimeSecondToPMAM(items?.timeInOut)}
          />
        </>
      );

    case "Overtime":
      return (
        <>
          <TextField
            type={InputFieldType.TextInput}
            label="Overtime Date"
            value={DateTimeUtils.getIsoDateWord(items?.dateFiled)}
          />
          <TextField type={InputFieldType.TextInput} label="Shift" value={items?.shiftSchedule.name} />
          <TextField
            type={InputFieldType.FieldGroup}
            leftLabel="Actual OT Time In"
            rightLabel="Actual OT Time Out"
            leftValue={DateTimeUtils.getIsoTimeDefaultWithUnits(items?.actual.dateFrom)}
            rightValue={DateTimeUtils.getIsoTimeDefaultWithUnits(items?.actual.dateTo)}
          />
          <TextField type={InputFieldType.TextInput} label="Total Computed Hours" value={items?.numberOfHours} />
          <TextField
            type={InputFieldType.FieldGroup}
            leftLabel="Requested OT Time In"
            rightLabel="Requested OT Time Out"
            leftValue={DateTimeUtils.getIsoTimeDefaultWithUnits(items?.requested.dateFrom)}
            rightValue={DateTimeUtils.getIsoTimeDefaultWithUnits(items?.requested.dateTo)}
          />
        </>
      );

    case "Offset":
      return (
        <>
          <TextField
            type={InputFieldType.TextInput}
            label="Offset Date"
            value={DateTimeUtils.getIsoDateWord(items?.dateFiled)}
          />
          <TextField type={InputFieldType.TextInput} label="Shift" value={items?.shiftSchedule.name} />
          <TextField
            type={InputFieldType.FieldGroup}
            leftLabel="Actual OFF Time In"
            rightLabel="Actual OFF Time Out"
            leftValue={DateTimeUtils.getIsoTimeDefaultWithUnits(items?.actual.dateFrom)}
            rightValue={DateTimeUtils.getIsoTimeDefaultWithUnits(items?.actual.dateTo)}
          />
          <TextField type={InputFieldType.TextInput} label="Total Computed Hours" value={items?.numberOfHours} />
          <TextField
            type={InputFieldType.FieldGroup}
            leftLabel="Requested OFF Time In"
            rightLabel="Requested OFF Time Out"
            leftValue={DateTimeUtils.getIsoTimeDefaultWithUnits(items?.requested.dateFrom)}
            rightValue={DateTimeUtils.getIsoTimeDefaultWithUnits(items?.requested.dateTo)}
          />
        </>
      );

    case "Official Business":
      return (
        <>
          <TextField
            type={InputFieldType.FieldGroup}
            label={placeholder.obPeriod.label}
            leftValue={DateTimeUtils.getIsoDateWord(items?.dateRange.dateFrom)}
            rightValue={DateTimeUtils.getIsoDateWord(items?.dateRange.dateTo)}
          />

          <TextField
            type={InputFieldType.FieldGroup}
            leftLabel={placeholder.obTimeIn.label}
            rightLabel={placeholder.obTimeOut.label}
            leftValue={DateTimeUtils.timeSecondsToUnits(items?.timeRange.timeIn)}
            rightValue={DateTimeUtils.timeSecondsToUnits(items?.timeRange.timeOut)}
          />
          <TextField
            type={InputFieldType.FieldGroup}
            leftLabel={placeholder.location.label}
            rightLabel={placeholder.branch.label}
            leftValue={items?.location.name}
            rightValue={items?.location.locationBranch}
          />
        </>
      );

    case "Leave":
      return (
        <>
          <TextField
            type={InputFieldType.TextInput}
            label="Leave Type"
            value={toTitleCase(items?.leaveParameter.name ?? "")}
          />
          <TextField type={InputFieldType.TextInput} label="Leave Option" value={items?.leaveOption.name} />
          <TextField
            type={InputFieldType.FieldGroup}
            leftLabel="Start Date"
            rightLabel="End Date"
            leftValue={DateTimeUtils.getIsoDateFullWord(items?.dateFiled.dateFrom)}
            rightValue={DateTimeUtils.getIsoDateFullWord(items?.dateFiled.dateTo)}
          />
          <TextField type={InputFieldType.TextInput} label="Duration (Days)" value={items?.numberOfDays + " Day"} />
        </>
      );

    case "Change of Schedule":
      return (
        <>
          <TextField
            type={InputFieldType.FieldGroup}
            label={placeholder.cosPeriod.label}
            leftValue={DateTimeUtils.getIsoDateWord(items?.dateFiled.dateFrom)}
            rightValue={DateTimeUtils.getIsoDateWord(items?.dateFiled.dateTo)}
          />

          <TextField
            type={InputFieldType.TextInput}
            label={placeholder.requestSchedule.label}
            value={items?.requested?.name!}
          />

          <Checkbox
            label={placeholder.isRestDay.label}
            checked={items?.requested.isRestDay}
            placeholder={placeholder.isRestDay.placeholder}
            isDisabled={true}
            disabled
            size="md"
            radius="md"
          />
        </>
      );

    case "Compensatory Time Off":
      return (
        <>
          <TextField
            type={InputFieldType.FieldGroup}
            label="Leave Period"
            leftValue={DateTimeUtils.getIsoDateFullWord(items?.dateFiled.dateFrom)}
            rightValue={DateTimeUtils.getIsoDateFullWord(items?.dateFiled.dateTo)}
          />
          <TextField type={InputFieldType.TextInput} label="Leave Option" value={items?.leaveOption?.name!} />
        </>
      );
  }
};
