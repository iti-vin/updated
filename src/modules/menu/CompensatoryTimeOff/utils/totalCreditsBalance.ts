import { OffsetResponse } from "../../Offset/models/response";

export const handleTotalCreditsBalance = (data: OffsetResponse) => {
  if (!data?.items) return 0;

  const totalCredits = data.items?.reduce((sum, d) => {
    return sum + (d.filing.totalCredits ?? 0);
  }, 0);

  const totalUsed = data.items?.reduce((sum, d) => {
    return sum + (d.filing.usedCredits ?? 0);
  }, 0);

  return totalCredits! - totalUsed! || 0;
};
