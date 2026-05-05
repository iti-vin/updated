export interface ThirteenthMonth {
  id: number;
  guid: string;
  payrollId: number;
  timekeeping: Timekeeping;
  employees: Employees[];
  dateGenerated: string;
}

export interface Employees {
  id: number;
  code: string;
  positionLevel: {
    id: number;
    code: string | null;
    name: string;
    department: string;
  };
  computationBasis: string;
  earnings: Earnings;
  totalBasicSalaryEarned: number;
  thirteenthMonth: number;
}

export interface Earnings {
  january: number;
  february: number;
  march: number;
  april: number;
  may: number;
  june: number;
  july: number;
  august: number;
  september: number;
  october: number;
  november: number;
  december: number;
}

export interface Timekeeping {
  id: number;
  documentNo: string;
  cutOff: {
    id: number;
    company: {
      name: string;
      address: string;
      contact: string;
    };
    companyId: number;
    branchId: number;
    countryId: number;
    name: string;
    daysWorked: string;
    dateRange: {
      dateFrom: string;
      dateTo: string;
    };
    period: {
      id: number;
      code: string | null;
      name: string;
    };
    paymentFrequency: string | null;
    datePayoutSchedule: string;
  };
}
