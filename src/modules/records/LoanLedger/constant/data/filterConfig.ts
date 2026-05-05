import { DateTimeUtils, AbbreviatedMonthDateRange } from "@shared/utils/DateTimeUtils";

export const loanLedgerFilters = (
  storedFilters: any,
  optionsData: any,
  removeStoredFilter: (key: string) => void,
  handleRemoveDateRange: () => void
) => [
  {
    key: "DocumentNo",
    title: "Doc No:",
    value: storedFilters?.DocumentNo,
    onRemove: () => removeStoredFilter("DocumentNo"),
  },
  {
    key: "dateTransaction",
    title: "Transaction Date:",
    value: storedFilters?.dateTransaction ? DateTimeUtils.getIsoDateWord(storedFilters.dateTransaction) : null,
    onRemove: () => removeStoredFilter("dateTransaction"),
  },
  {
    key: "loanPeriod",
    title: "Loan Period:",
    value:
      storedFilters?.DateFrom || storedFilters?.DateTo
        ? AbbreviatedMonthDateRange(storedFilters.DateFrom, storedFilters.DateTo)
        : null,
    onRemove: handleRemoveDateRange,
  },
  {
    key: "filingStatus",
    title: "Status:",
    value: storedFilters?.filingStatus?.map((id: number) => {
      const option = optionsData?.entries.filingStatus.find((s: any) => s.id === id);
      return { id, name: option?.name ?? `ID: ${id}` };
    }),
    isArray: true,
  },
];
