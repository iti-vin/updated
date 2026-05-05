import { List, Text } from "@mantine/core";
import { Container } from "@shared/components/container";
import { DateTimeUtils } from "@shared/utils/DateTimeUtils";
import { parseEditedReasonLines } from "@shared/utils/historyRegex";
import { fieldDisplayNames } from "@shared/utils/sharedUtils";
import { HistoryItem, parseHistoryItem } from "@shared/utils/useHistory";
import { getIndefiniteArticle } from "@shared/utils/useNameFormat";

interface HistoryItemProps {
  editLog: string;
  applicationName: string;
  dateFiled?: string;
}

const RenderReason = ({ label, reason }: { label?: string; reason: string }) => {
  const lines = reason.split("\n");

  return (
    <Text>
      <span style={{ fontWeight: "normal" }}>{label} </span>
      {lines.map((line, i) => {
        const isBullet = line.trimStart().startsWith("•");
        const isSubHeader = line.trim().endsWith(":") && !isBullet;
        return (
          <span
            key={i}
            style={{
              display: i === 0 ? "inline" : "block",
              paddingLeft: isBullet ? "1rem" : "0",
              fontWeight: isSubHeader ? 600 : "normal",
            }}>
            {line}
          </span>
        );
      })}
    </Text>
  );
};

export default function HistoryItemComponent({ editLog, applicationName }: HistoryItemProps) {
  const historyItems = parseHistoryItem(editLog);
  const renderMessage = (item: HistoryItem) => {
    const formattedDate = DateTimeUtils.dateDashToWord(item.date);
    const formattedTime = DateTimeUtils.timeWithSecondstoFullSeconds(item.time);
    const reasonLines = item.reason?.split(/,(?=\s[A-Za-z\s]+:)/) ?? [];

    const rndrValueStatus = (status: string) => {
      let label: string = "";
      if (status === "BatchApprove") {
        label = "approved multiple";
      } else if (status === "BatchEndorse") {
        label = "endorsed multiple";
      } else if (status === "BatchCancel") {
        label = "cancelled multiple";
      }

      return label;
    };

    switch (item.status?.name) {
      case "New":
        return (
          <>
            <Text fw={600}>{`${formattedDate} — ${formattedTime}`}</Text>
            <Text>
              {item.processedBy.name} <b>filed</b> a new {applicationName} Request for {item.dateFiled}.
            </Text>
            <RenderReason label="Reason:" reason={item.reason} />
            <Text>Submitted via: {item.deviceName}</Text>
          </>
        );

      case "Edited": {
        const splitLines = parseEditedReasonLines(item.reason);

        const dateFields = [
          fieldDisplayNames.DateFiled,
          fieldDisplayNames.DateFrom,
          fieldDisplayNames.DateTo,
          fieldDisplayNames.COSDatePeriod,
          fieldDisplayNames.OBDatePeriod,
          fieldDisplayNames.OTDate,
        ];

        const isDateFileChange = reasonLines.some((line) =>
          dateFields.some((field) => new RegExp(`${field}\\s*:`, "i").test(line))
        );

        return (
          <>
            <Text fw={600}>{`${formattedDate} — ${formattedTime}`}</Text>
            <Text>
              {item.processedBy.name} <b>modified</b> the {applicationName} Request {isDateFileChange ? "to" : "for"}{" "}
              {item.dateFiled}.
            </Text>
            <List listStyleType="disc" withPadding>
              {splitLines.map((line, index) => (
                <List.Item key={index}>{line}</List.Item>
              ))}
            </List>
            <Text>Submitted via: {item.deviceName}</Text>
          </>
        );
      }

      case "Reviewed":
        return (
          <>
            <Text fw={600}>{`${formattedDate} — ${formattedTime}`}</Text>
            <Text>
              {item.processedBy.name} <b>reviewed</b> the {applicationName} Request for {item.dateFiled}.
            </Text>
            <RenderReason label="Remarks:" reason={item.reason} />
            <Text>Submitted via: {item.deviceName}</Text>
          </>
        );

      case "Approved":
        return (
          <>
            <Text fw={600}>{`${formattedDate} — ${formattedTime}`}</Text>
            <Text>
              {item.processedBy.name} <b>approved</b> the {applicationName} Request for {item.dateFiled}.
            </Text>
            <RenderReason label="Remarks:" reason={item.reason} />
            <Text>Submitted via: {item.deviceName}</Text>
          </>
        );

      case "Cancelled":
        return (
          <>
            <Text fw={600}>{`${formattedDate} — ${formattedTime}`}</Text>
            <Text>
              {item.processedBy.name} <b>cancelled</b> the {applicationName} Request for {item.dateFiled}.
            </Text>
            <RenderReason label="Remarks:" reason={item.reason} />
            <Text>Submitted via: {item.deviceName}</Text>
          </>
        );

      case "FileOnBehalf":
        return (
          <>
            <Text fw={600}>{`${formattedDate} — ${formattedTime}`}</Text>
            <Text>
              {item.processedBy.name} <b>filed</b> {getIndefiniteArticle(applicationName)} {applicationName} Request on
              behalf of {item.onBehalfName} for {item.dateFiled}.
            </Text>
            <RenderReason label="Reason:" reason={item.reason} />
            <Text>Submitted via: {item.deviceName}</Text>
          </>
        );

      case "BatchApprove":
        return (
          <>
            <Text fw={600}>{`${formattedDate} — ${formattedTime}`}</Text>
            <Text>
              {item.processedBy.name} <b>approved multiple</b> {applicationName} Requests in batch for {item.dateFiled}.
            </Text>
            <RenderReason label="Reason:" reason={item.reason} />
            <Text>Submitted via: {item.deviceName}</Text>
          </>
        );

      case "BatchEndorse":
        return (
          <>
            <Text fw={600}>{`${formattedDate} — ${formattedTime}`}</Text>
            <Text>
              {item.processedBy.name} <b>reviewed multiple</b> {applicationName} Requests in batch for {item.dateFiled}.
            </Text>
            <RenderReason label="Reason:" reason={item.reason} />
            <Text>Submitted via: {item.deviceName}</Text>
          </>
        );

      case "BatchCancel":
        return (
          <>
            <Text fw={600}>{`${formattedDate} — ${formattedTime}`}</Text>
            <Text>
              {item.processedBy.name} <b>cancelled multiple</b> {applicationName} Requests in batch for {item.dateFiled}
              .
            </Text>
            <RenderReason label="Reason:" reason={item.reason} />
            <Text>Submitted via: {item.deviceName}</Text>
          </>
        );

      default:
        return (
          <>
            <Text fw={600}>{`${formattedDate} — ${formattedTime}`}</Text>
            <Text>
              {item.processedBy.name} {rndrValueStatus(item.status?.name!)} {applicationName} Request for{" "}
              {item.dateFiled}.
            </Text>
            <RenderReason label="Reason:" reason={item.reason} />
            <Text>Submitted via: {item.deviceName}</Text>
          </>
        );
    }
  };

  return (
    <Container label="History">
      {[...historyItems]
        .sort((a, b) => {
          const dateA = new Date(`${a.date}T${a.time}`);
          const dateB = new Date(`${b.date}T${b.time}`);
          return dateB.getTime() - dateA.getTime();
        })
        .map((item) => (
          <div
            key={item.guid}
            style={{ marginBottom: 16 }}
            className="bg-white px-6 py-2 rounded-md shadow-md shadow-[#6D6D6D]/30 border-[1px] border-[#cccccc] text-[#6d6d6d] overflow-hidden break-words">
            {renderMessage(item)}
          </div>
        ))}
    </Container>
  );
}
