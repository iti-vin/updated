import { Stack } from "@mantine/core";
import { Container } from "@shared/components/container";
import { InputFieldType, TextField } from "@shared/components/text-field";
import { DateTimeUtils } from "@shared/utils/DateTimeUtils";
import { HistoryItem } from "@shared/utils/useHistory";
import { placeholder } from "shared/assets/data/placeholder.json";
import { DisplayInfoDetails } from "./InfoDetails";

export default function GeneralInfo({
  items,
  source,
  history,
}: {
  items: any;
  name: string;
  source: string;
  history?: HistoryItem[];
}) {
  const approvedReason =
    history!.find((item) => ["Approved", "BatchApprove"].includes(item.status?.name ?? ""))?.reason ?? "";
  const endorsedReason =
    history!.find((item) => ["Reviewed", "BatchEndorse"].includes(item.status?.name ?? ""))?.reason ?? "";
  const cancelledReason =
    history!.find((item) => ["Cancelled", "BatchCancel"].includes(item.status?.name ?? ""))?.reason ?? "";

  return (
    <Stack className="h-auto w-full flex flex-row">
      <Container label={placeholder.generalInfo.label}>
        <DisplayInfoDetails source={source} items={items} />

        <TextField type={InputFieldType.TextInput} label={placeholder.referenceNo.label} value={items?.referenceNo} />
        <TextField type={InputFieldType.TextArea} label={placeholder.reason.label} value={items?.reason} />
      </Container>

      <Container label={placeholder.detailedInfo.label}>
        <TextField
          type={InputFieldType.StatusField}
          label={placeholder.status.label}
          value={items?.filingStatus.name!}
        />
        <TextField
          type={InputFieldType.FieldGroup}
          leftLabel={placeholder.documentNo.label}
          rightLabel={placeholder.transactionDate.label}
          leftValue={items?.documentNo}
          rightValue={DateTimeUtils.dateDefaultToHalfMonthWord(items?.dateTransaction!)}
        />
        <TextField type={InputFieldType.TextArea} label={placeholder.endorsementReason.label} value={endorsedReason} />
        <TextField type={InputFieldType.TextArea} label={placeholder.approvedBy.label} value={approvedReason} />
        <TextField type={InputFieldType.TextArea} label={placeholder.cancelationReason.label} value={cancelledReason} />
      </Container>
    </Stack>
  );
}
