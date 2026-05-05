import { DateTimeUtils } from "@shared/utils/DateTimeUtils";
import { OffsetItems } from "../../Offset/models/response";

type OffsetData = {
  Id: number;
  DocumentNo: string;
  Used: number;
  Amount: number;
  DateExpiry: string;
};

export const buildOffsetData = (items: OffsetItems[] = [], creditNeed: number): OffsetData[] => {
  const offsetData: OffsetData[] = [];

  let remaining = creditNeed;

  for (const item of items) {
    const credits = item.filing?.currentCredits ?? 0;

    if (credits <= 0 || remaining <= 0) continue;

    offsetData.push({
      Id: item.filing.id,
      DocumentNo: item.filing.documentNo,
      Used: item.filing.usedCredits,
      Amount: item.filing.currentCredits,
      DateExpiry: DateTimeUtils.getIsoDateToDash(item.filing.dateExpiry!),
    });

    remaining -= credits;

    if (remaining <= 0) break;
  }

  return offsetData;
};
