/**
 * @version    HRDotNet(v.2.0.0)
 * @author     Hersvin Fred De La Cruz Labastida
 */

import { useCTOStore } from "@/modules/menu/CompensatoryTimeOff/store";
import { Container } from "@shared/components/container";
import { InputFieldType, TextField } from "@shared/components/text-field";
import { Stack } from "@mantine/core";
import { DateTimeUtils } from "@shared/utils/DateTimeUtils";
import { handleNameSuffixEmployee, toTitleCase } from "@shared/utils/sharedUtils";
import { parseHistoryItem } from "@shared/utils/useHistory";
import { Panel } from "@shared/assets/types/Global";

export default function Overview({ panel }: { panel: Panel }) {
  const { singleItem } = useCTOStore();

  const historyItems = parseHistoryItem(singleItem.editLog);
  const approvedReason =
    historyItems.find((item) => ["Approved", "BatchApprove"].includes(item.status?.name ?? ""))?.reason ?? "";

  const endorsedReason =
    historyItems.find((item) => ["Reviewed", "BatchEndorse"].includes(item.status?.name ?? ""))?.reason ?? "";

  const cancelledReason =
    historyItems.find((item) => ["Cancelled", "BatchCancel"].includes(item.status?.name ?? ""))?.reason ?? "";

  return (
    <Stack className="flex flex-row items-stretch" gap={24}>
      <Container label="General Information">
        {panel !== "REQUEST" && (
          <TextField
            type={InputFieldType.TextInput}
            label="Employee Name"
            value={handleNameSuffixEmployee(singleItem.name)}
          />
        )}
        <TextField
          type={InputFieldType.FieldGroup}
          label="Leave Period"
          leftValue={DateTimeUtils.getIsoDateFullWord(singleItem.filing.dateFiled.dateFrom)}
          rightValue={DateTimeUtils.getIsoDateFullWord(singleItem.filing.dateFiled.dateTo)}
        />

        <TextField
          type={InputFieldType.TextInput}
          label="Leave Option"
          value={toTitleCase(singleItem.filing.leaveOption.name)}
        />

        <TextField type={InputFieldType.TextInput} label="Reference No." value={singleItem.filing.referenceNo} />

        <TextField
          type={InputFieldType.TextArea}
          label="Reason"
          value={singleItem.filing.reason ? toTitleCase(singleItem.filing.reason) : ""}
        />
      </Container>

      <Container label="Detailed Information">
        <TextField type={InputFieldType.StatusField} label="Status" value={singleItem.filing.filingStatus?.name} />
        <TextField
          type={InputFieldType.FieldGroup}
          leftLabel="Document No."
          rightLabel="Transaction Date"
          leftValue={singleItem.filing.documentNo}
          rightValue={DateTimeUtils.getIsoDateFullWord(singleItem.filing.dateTransaction)}
        />
        <TextField type={InputFieldType.TextArea} label="Endorsement Reason" value={endorsedReason} />
        <TextField type={InputFieldType.TextArea} label="Approval Reason" value={approvedReason} />
        <TextField type={InputFieldType.TextArea} label="Cancellation Reason" value={cancelledReason} />
      </Container>
    </Stack>
  );
}
