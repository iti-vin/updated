import useLeaveStore from "@/modules/menu/Leave/store/LeaveStore";
import { Container } from "@shared/components/container";
import { InputFieldType, TextField } from "@shared/components/text-field";
import { Flex } from "@mantine/core";
import { DateTimeUtils } from "@shared/utils/DateTimeUtils";
import { handleNameSuffixEmployee, toTitleCase } from "@shared/utils/sharedUtils";
import { parseHistoryItem } from "@shared/utils/useHistory";
import { Panel } from "@shared/assets/types/Global";

export function OverviewTab({ panel }: { panel: Panel }) {
  const { singleItem } = useLeaveStore();

  const historyItems = parseHistoryItem(singleItem.editLog);
  const approvedReason =
    historyItems.find((item) => ["Approved", "BatchApprove"].includes(item.status?.name ?? ""))?.reason ?? "";

  const endorsedReason =
    historyItems.find((item) => ["Reviewed", "BatchEndorse"].includes(item.status?.name ?? ""))?.reason ?? "";

  const cancelledReason =
    historyItems.find((item) => ["Cancelled", "BatchCancel"].includes(item.status?.name ?? ""))?.reason ?? "";

  return (
    <Flex gap={24}>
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
          label="Leave Type"
          value={toTitleCase(singleItem.filing.leaveParameter.name)}
        />
        <TextField type={InputFieldType.TextInput} label="Leave Option" value={singleItem.filing.leaveOption.name} />
        <TextField
          type={InputFieldType.FieldGroup}
          leftLabel="Start Date"
          rightLabel="End Date"
          leftValue={DateTimeUtils.dateDefaultToHalfMonthWord(singleItem.filing.dateFiled.dateFrom)}
          rightValue={DateTimeUtils.dateDefaultToHalfMonthWord(singleItem.filing.dateFiled.dateTo)}
        />
        <TextField
          type={InputFieldType.TextInput}
          label="Duration (Days)"
          value={`${singleItem.filing.numberOfDays} day${singleItem.filing.numberOfDays > 1 ? "s" : ""}`}
        />
        <TextField type={InputFieldType.TextInput} label="Reference No." value={singleItem.filing.referenceNo} />
        <TextField type={InputFieldType.TextArea} label="Reason" value={singleItem.filing.reason} />
      </Container>
      <Container label="Detailed Information">
        <TextField type={InputFieldType.StatusField} label="Status" value={singleItem.filing.filingStatus.name} />
        <TextField
          type={InputFieldType.FieldGroup}
          leftLabel="Document No."
          rightLabel="Transaction Date"
          leftValue={singleItem.filing.documentNo}
          rightValue={DateTimeUtils.dateDefaultToHalfMonthWord(singleItem.filing.dateTransaction)}
        />
        <TextField type={InputFieldType.TextArea} label="Endorsement Reason" value={endorsedReason} />
        <TextField type={InputFieldType.TextArea} label="Approval Reason" value={approvedReason} />
        <TextField type={InputFieldType.TextArea} label="Cancellation Reason" value={cancelledReason} />
      </Container>
    </Flex>
  );
}
