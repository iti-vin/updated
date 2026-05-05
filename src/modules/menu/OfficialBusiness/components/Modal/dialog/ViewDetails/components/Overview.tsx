/**
 * @version    HRDotNet(v.2.0.0)
 * @author     Hersvin Fred De La Cruz Labastida
 */

import { Stack } from "@mantine/core";
import { DateTimeUtils } from "@shared/utils/DateTimeUtils";
import { useOfficialBusinessStore } from "@/modules/menu/OfficialBusiness/store";
import { Container } from "@shared/components/container";
import { InputFieldType, TextField } from "@shared/components/text-field";
import { handleNameSuffixEmployee, toTitleCase } from "@shared/utils/sharedUtils";
import { placeholder } from "shared/assets/data/placeholder.json";
import { parseHistoryItem } from "@shared/utils/useHistory";
import { Panel } from "@shared/assets/types/Global";

export default function Overview({ panel }: { panel: Panel }) {
  const { singleItem } = useOfficialBusinessStore();

  const filing = singleItem.filing;

  const historyItems = parseHistoryItem(singleItem.editLog);
  const approvedReason =
    historyItems.find((item) => ["Approved", "BatchApprove"].includes(item.status?.name ?? ""))?.reason ?? "";

  const endorsedReason =
    historyItems.find((item) => ["Reviewed", "BatchEndorse"].includes(item.status?.name ?? ""))?.reason ?? "";

  const cancelledReason =
    historyItems.find((item) => ["Cancelled", "BatchCancel"].includes(item.status?.name ?? ""))?.reason ?? "";

  return (
    <Stack className="flex flex-row items-stretch" gap={24}>
      <Container label={placeholder.generalInfo.label}>
        {panel !== "REQUEST" && (
          <TextField
            type={InputFieldType.TextInput}
            label="Employee Name"
            value={handleNameSuffixEmployee(singleItem.name)}
          />
        )}
        <TextField
          type={InputFieldType.FieldGroup}
          label={placeholder.obPeriod.label}
          leftValue={DateTimeUtils.getIsoDateWord(filing.dateRange.dateFrom)}
          rightValue={DateTimeUtils.getIsoDateWord(filing.dateRange.dateTo)}
        />

        <TextField
          type={InputFieldType.FieldGroup}
          leftLabel={placeholder.obTimeIn.label}
          rightLabel={placeholder.obTimeOut.label}
          leftValue={DateTimeUtils.timeSecondsToUnits(filing.timeRange.timeIn)}
          rightValue={DateTimeUtils.timeSecondsToUnits(filing.timeRange.timeOut)}
        />
        <TextField
          type={InputFieldType.FieldGroup}
          leftLabel={toTitleCase(placeholder.location.label)}
          rightLabel={toTitleCase(placeholder.branch.label)}
          leftValue={filing.location.name}
          rightValue={filing.location.locationBranch}
        />

        <TextField type={InputFieldType.TextInput} label={placeholder.referenceNo.label} value={filing.referenceNo} />

        <TextField
          type={InputFieldType.TextArea}
          label={placeholder.reason.label}
          value={filing.reason ? filing.reason.split(" - ")[0].trim() : ""}
        />
      </Container>

      <Container label={placeholder.detailedInfo.label}>
        <TextField
          type={InputFieldType.StatusField}
          label={placeholder.status.label}
          value={filing.filingStatus.name}
        />
        <TextField
          type={InputFieldType.FieldGroup}
          leftLabel={placeholder.documentNo.label}
          rightLabel={placeholder.transactionDate.label}
          leftValue={filing.documentNo}
          rightValue={DateTimeUtils.getIsoDateWord(filing.dateTransaction)}
        />
        <TextField type={InputFieldType.TextArea} label="Endorsement Reason" value={endorsedReason} />
        <TextField type={InputFieldType.TextArea} label="Approval Reason" value={approvedReason} />
        <TextField type={InputFieldType.TextArea} label="Cancellation Reason" value={cancelledReason} />
      </Container>
    </Stack>
  );
}
