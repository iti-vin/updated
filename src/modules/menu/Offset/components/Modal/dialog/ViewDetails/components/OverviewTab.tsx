import { useOffsetStore } from "@/modules/menu/Offset/store";
import { Container } from "@shared/components/container";
import { InputFieldType, TextField } from "@shared/components/text-field";
import { Stack } from "@mantine/core";
import { DateTimeUtils } from "@shared/utils/DateTimeUtils";
import { parseHistoryItem } from "@shared/utils/useHistory";
import { handleNameSuffixEmployee } from "@shared/utils/sharedUtils";
import { Panel } from "@shared/assets/types/Global";

export function OverviewTab({ panel }: { panel: Panel }) {
  const { viewItems } = useOffsetStore();

  const historyItems = parseHistoryItem(viewItems.editLog);

  const approvedReason =
    historyItems.find((item) => ["Approved", "BatchApprove"].includes(item.status?.name ?? ""))?.reason ?? "";

  const endorsedReason =
    historyItems.find((item) => ["Reviewed", "BatchEndorse"].includes(item.status?.name ?? ""))?.reason ?? "";

  const cancelledReason =
    historyItems.find((item) => ["Cancelled", "BatchCancel"].includes(item.status?.name ?? ""))?.reason ?? "";

  return (
    <Stack className="h-fit w-full flex flex-row">
      <Container label="General Information">
        {panel !== "REQUEST" && (
          <TextField
            type={InputFieldType.TextInput}
            label="Employee Name"
            value={handleNameSuffixEmployee(viewItems.name)}
          />
        )}
        <TextField
          type={InputFieldType.TextInput}
          label="Offset Date"
          value={DateTimeUtils.getIsoDateWord(viewItems.filing.dateFiled)}
        />
        <TextField type={InputFieldType.TextInput} label="Schedule" value={viewItems.filing.shiftSchedule.name} />
        <TextField
          type={InputFieldType.FieldGroup}
          leftLabel="Actual Offset In"
          rightLabel="Actual Offset Out"
          leftValue={DateTimeUtils.getIsoTimeDefaultWithUnits(viewItems.filing.actual.dateFrom)}
          rightValue={DateTimeUtils.getIsoTimeDefaultWithUnits(viewItems.filing.actual.dateTo)}
        />
        <TextField
          type={InputFieldType.FieldGroup}
          leftLabel="Offset From"
          rightLabel="Offset To"
          leftValue={DateTimeUtils.getIsoTimeDefaultWithUnits(viewItems.filing.requested.dateFrom)}
          rightValue={DateTimeUtils.getIsoTimeDefaultWithUnits(viewItems.filing.requested.dateTo)}
        />

        <TextField type={InputFieldType.TextInput} label="Reference No" value={viewItems.filing.referenceNo} />
        <TextField
          type={InputFieldType.TextArea}
          label="Reason"
          value={viewItems.filing.reason ? viewItems.filing.reason.split(" - ")[0].trim() : ""}
        />
      </Container>
      <Container label="Detailed Information">
        <TextField type={InputFieldType.StatusField} label="Status" value={viewItems.filing.filingStatus.name} />
        <TextField
          type={InputFieldType.FieldGroup}
          leftLabel="Document No."
          rightLabel="Date Filed"
          leftValue={viewItems.filing.documentNo}
          rightValue={DateTimeUtils.getIsoDateWord(viewItems.filing.dateFiled)}
        />
        <TextField type={InputFieldType.TextArea} label="Endorsement Reason" value={endorsedReason} />
        <TextField type={InputFieldType.TextArea} label="Approval Reason" value={approvedReason} />
        <TextField type={InputFieldType.TextArea} label="Cancellation Reason" value={cancelledReason} />
      </Container>
    </Stack>
  );
}
