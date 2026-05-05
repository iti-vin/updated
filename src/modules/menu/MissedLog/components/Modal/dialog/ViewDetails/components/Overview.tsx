import { Stack } from "@mantine/core";
import { useMissedLogStore } from "@/modules/menu/MissedLog/store/main";
import { Container } from "@shared/components/container";
import { InputFieldType, TextField } from "@shared/components/text-field";
import { DateTimeUtils } from "@shared/utils/DateTimeUtils";
import { Panel } from "@shared/assets/types/Global";
import { placeholder } from "shared/assets/data/placeholder.json";
import { parseHistoryItem } from "@shared/utils/useHistory";
import { handleNameSuffixEmployee } from "@shared/utils/sharedUtils";
interface Props {
  panel?: Panel;
}
export default function OverView({ panel }: Props) {
  const { singleItem } = useMissedLogStore();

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
    <Stack className="h-auto w-full flex flex-row">
      <Container label={placeholder.generalInfo.label}>
        {panel != "REQUEST" && (
          <TextField
            type={InputFieldType.TextInput}
            label={placeholder.employeeName.label}
            value={handleNameSuffixEmployee(singleItem.name)}
          />
        )}
        <TextField
          type={InputFieldType.TextInput}
          label={placeholder.missedLogDate.label}
          value={DateTimeUtils.getIsoDateWord(singleItem.filing.dateFiled!)}
        />
        <TextField
          type={InputFieldType.TextInput}
          label={placeholder.logType.label}
          value={singleItem.filing.logType.name}
        />
        <TextField
          type={InputFieldType.TextInput}
          label={placeholder.logTime.label}
          value={DateTimeUtils.isoToTimeSecondToPMAM(singleItem.filing.timeInOut)}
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

        <TextField type={InputFieldType.TextArea} label="Endorsement Reason" value={endorsedReason} />
        <TextField type={InputFieldType.TextArea} label="Approval Reason" value={approvedReason} />
        <TextField type={InputFieldType.TextArea} label="Cancellation Reason" value={cancelledReason} />
      </Container>
    </Stack>
  );
}
