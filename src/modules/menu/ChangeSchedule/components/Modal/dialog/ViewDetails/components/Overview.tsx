import { Stack } from "@mantine/core";
import { useChangeOfScheduleStore } from "@/modules/menu/ChangeSchedule/store";
import { DateTimeUtils } from "@shared/utils/DateTimeUtils";
import { toTitleCase } from "@shared/utils/sharedUtils";
import { Container } from "@shared/components/container";
import { InputFieldType, TextField } from "@shared/components/text-field";
import { placeholder } from "@shared/assets/data/placeholder.json";
import { parseHistoryItem } from "@shared/utils/useHistory";
import { CheckboxField } from "@/modules/menu/ChangeSchedule/ui/CheckBoxField";

export default function Overview() {
  const { singleItem } = useChangeOfScheduleStore();

  const historyItems = parseHistoryItem(singleItem.editLog);

  const approvedReason =
    historyItems.find((item) => ["Approved", "BatchApprove"].includes(item.status?.name ?? ""))?.reason ?? "";

  const endorsedReason =
    historyItems.find((item) => ["Reviewed", "BatchEndorse"].includes(item.status?.name ?? ""))?.reason ?? "";

  const cancelledReason =
    historyItems.find((item) => ["Cancelled", "BatchCancel"].includes(item.status?.name ?? ""))?.reason ?? "";

  const reason = singleItem.filing.reason;

  const cleanedReason =
    reason?.indexOf("BATCH") !== -1 ? reason.substring(0, reason.indexOf("- BATCH")).replace(/-$/, "").trim() : reason;

  return (
    <Stack className="flex flex-row items-stretch" gap={24}>
      <Container label={placeholder.generalInfo.label}>
        <TextField
          type={InputFieldType.FieldGroup}
          label={placeholder.cosPeriod.label}
          leftValue={DateTimeUtils.getIsoDateWord(singleItem.filing.dateFiled.dateFrom)}
          rightValue={DateTimeUtils.getIsoDateWord(singleItem.filing.dateFiled.dateTo)}
        />

        <TextField
          type={InputFieldType.TextInput}
          label={placeholder.requestSchedule.label}
          value={toTitleCase(singleItem.filing.requested.name)}
        />

        <CheckboxField
          label={placeholder.isRestDay.label}
          checked={singleItem.filing.requested.isRestDay}
          placeholder={placeholder.isRestDay.placeholder}
          disabled
          size="md"
          radius="md"
        />

        <TextField
          type={InputFieldType.TextInput}
          label={placeholder.referenceNo.label}
          value={singleItem.filing.referenceNo ?? ""}
        />

        <TextField type={InputFieldType.TextArea} label={placeholder.reason.label} value={cleanedReason} />
      </Container>

      <Container label={placeholder.detailedInfo.label}>
        <TextField
          type={InputFieldType.StatusField}
          label={placeholder.status.label}
          value={singleItem.filing.filingStatus.name}
        />
        <TextField
          type={InputFieldType.FieldGroup}
          leftLabel={placeholder.documentNo.label}
          rightLabel={placeholder.transactionDate.label}
          leftValue={singleItem.filing.documentNo}
          rightValue={DateTimeUtils.getIsoDateWord(singleItem.filing.dateTransaction)}
        />
        <TextField type={InputFieldType.TextArea} label={placeholder.endorsementReason.label} value={endorsedReason} />
        <TextField type={InputFieldType.TextArea} label={placeholder.approvedBy.label} value={approvedReason} />
        <TextField type={InputFieldType.TextArea} label={placeholder.cancelationReason.label} value={cancelledReason} />
      </Container>
    </Stack>
  );
}
