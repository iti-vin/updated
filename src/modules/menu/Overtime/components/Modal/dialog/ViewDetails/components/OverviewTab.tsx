import { useOvertimeStore } from "@/modules/menu/Overtime/store";
import { Container } from "@shared/components/container";
import { InputFieldType, TextField } from "@shared/components/text-field";
import { Stack } from "@mantine/core";
import { DateTimeUtils } from "@shared/utils/DateTimeUtils";
import { handleNameSuffixEmployee } from "@shared/utils/sharedUtils";
import { parseHistoryItem } from "@shared/utils/useHistory";
import { Panel } from "@shared/assets/types/Global";

export function OverviewTab({ panel }: { panel: Panel }) {
  const { singleItem } = useOvertimeStore();

  const historyItems = parseHistoryItem(singleItem.editLog);

  const approvedReason =
    historyItems.find((item) => ["Approved", "BatchApprove"].includes(item.status?.name ?? ""))?.reason ?? "";

  const endorsedReason =
    historyItems.find((item) => ["Reviewed", "BatchEndorse"].includes(item.status?.name ?? ""))?.reason ?? "";

  const cancelledReason =
    historyItems.find((item) => ["Cancelled", "BatchCancel"].includes(item.status?.name ?? ""))?.reason ?? "";

  return (
    <Stack className="h-auto w-full flex flex-row">
      <Container label="General Information">
        {panel !== "REQUEST" && (
          <TextField
            type={InputFieldType.TextInput}
            label="Employee Name"
            value={handleNameSuffixEmployee(singleItem.name)}
          />
        )}
        <TextField
          type={InputFieldType.TextInput}
          label="Overtime Date"
          value={DateTimeUtils.getIsoDateWord(singleItem.filing.dateFiled)}
        />
        <TextField type={InputFieldType.TextInput} label="Schedule" value={singleItem.filing.shiftSchedule.name} />
        <TextField
          type={InputFieldType.FieldGroup}
          leftLabel="Actual OT In"
          rightLabel="Actual OT Out"
          leftValue={DateTimeUtils.getIsoTimeDefaultWithUnits(singleItem.filing.actual.dateFrom)}
          rightValue={DateTimeUtils.getIsoTimeDefaultWithUnits(singleItem.filing.actual.dateTo)}
        />
        <TextField
          type={InputFieldType.FieldGroup}
          leftLabel="OT From"
          rightLabel="OT To"
          leftValue={DateTimeUtils.getIsoTimeDefaultWithUnits(singleItem.filing.requested.dateFrom)}
          rightValue={DateTimeUtils.getIsoTimeDefaultWithUnits(singleItem.filing.requested.dateTo)}
        />
        <TextField
          type={InputFieldType.TextInput}
          label="Total Computed Hours"
          value={singleItem.filing.numberOfHours}
        />
        <TextField type={InputFieldType.TextInput} label="Reference No." value={singleItem.filing.referenceNo} />
        <TextField
          type={InputFieldType.TextArea}
          label="Reason"
          value={singleItem.filing.reason ? singleItem.filing.reason.split(" - ")[0].trim() : ""}
        />
      </Container>
      <Container label="Detailed Information">
        <TextField type={InputFieldType.StatusField} label="Status" value={singleItem.filing.filingStatus.name} />

        <TextField
          type={InputFieldType.FieldGroup}
          leftLabel="Document No."
          rightLabel="Transaction Date"
          leftValue={singleItem.filing.documentNo}
          rightValue={DateTimeUtils.getIsoDateWord(singleItem.dateTransaction)}
        />
        <TextField type={InputFieldType.TextArea} label="Endorsement Reason" value={endorsedReason} />
        <TextField type={InputFieldType.TextArea} label="Approval Reason" value={approvedReason} />
        <TextField type={InputFieldType.TextArea} label="Cancellation Reason" value={cancelledReason} />
      </Container>
    </Stack>
  );
}
