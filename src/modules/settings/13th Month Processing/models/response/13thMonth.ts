export interface ThirteenthMonthResponses {
  items: ThirteenthMonthtems[];
  page: number;
  pageSize: number;
  pageCount: number;
  total: number;
}

export interface ThirteenthMonthtems {
  id: number;
  documentNo: string;
  group: string;
  coverageDate: { DateFrom: string; DateTo: string };
  releaseDate: string;
  policy: string;
  absences: boolean;
  undertime: boolean;
  tardiness: boolean;
  datePosted: string;
  transactionDate: string;
  createdBy: string;
  remarks: string;
  status: string;
}
