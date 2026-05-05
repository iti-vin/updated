import { BatchResponse } from "@shared/assets/types/Batch";
import { BatchStatus } from "@shared/assets/types/Global";

const FilingLabel = {
  Single: "filing",
  Multiple: "filings",
} as const;

export const getBatchFilingStatus = (data: BatchResponse) => {
  const filings = data?.filings || [];
  const successfulFilings = filings.filter((f) => f.statusCode >= 200 && f.statusCode < 300).length;
  const failedFilings = filings.filter((f) => f.statusCode >= 400).length;

  const isMultipleSuccess = successfulFilings > 1;
  const isMultipleFailed = failedFilings > 1;

  const isFailed = successfulFilings === 0 && failedFilings > 0;
  const isPartial = successfulFilings > 0 && failedFilings > 0;
  const isSuccess = successfulFilings > 0 && failedFilings === 0;

  const status = isFailed ? BatchStatus.Failed : isPartial ? BatchStatus.Partial : BatchStatus.Success;

  return {
    total: filings.length,
    successfulFilings,
    failedFilings,
    isMultipleSuccess,
    isMultipleFailed,
    successFilingLabel: isMultipleSuccess ? FilingLabel.Multiple : FilingLabel.Single,
    failedFilingLabel: isMultipleFailed ? FilingLabel.Multiple : FilingLabel.Single,
    status,
    isFailed,
    isPartial,
    isSuccess,
  };
};
