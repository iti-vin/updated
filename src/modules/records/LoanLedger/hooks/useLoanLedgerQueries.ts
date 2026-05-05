import { useQuery } from "@tanstack/react-query";
import { LoanLedgerServices } from "../service/api";
import { LoanLedger } from "../models/response/loanLedger";
import { LoanFiling } from "../models/response/loanFiling";

export function useLoanLedgerOptions() {
  return useQuery<LoanLedger>({
    queryKey: ["loanLedgerOptions"],
    queryFn: () => LoanLedgerServices.getLoanLedger(),
  });
}

export function useLoanFiling(filters?: Record<string, any>, enabled = true) {
  return useQuery<LoanFiling>({
    queryKey: ["loanFiling", filters ?? {}],
    queryFn: () => LoanLedgerServices.getLoanFiling(filters ?? {}),
    enabled: enabled && !!filters && Object.keys(filters).length > 0,
    staleTime: 0,
  });
}
