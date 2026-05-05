export const MODAL_TYPE = {
  EVENTS: "Events",
  CUTTOFF: "CutOffPeriod",
  CTO_NEWREQUEST: "CtoNewRequest",
  LEAVE_NEW_REQUEST: "LeaveNewRequest",
};

export const CUTOFF_PERIOD_TYPE = {
  FirstPeriod: "Period 1",
  SecondPeriod: "Period 2",
};

export const periodOptions = Object.entries(CUTOFF_PERIOD_TYPE).map(([key, value]) => ({
  value: key,
  label: value,
}));

export const TIME_RECORD_VIEW = {
  BY_MONTH: "monthly",
  BY_YEARLY: "yearly",
  BY_PERIOD: "period",
} as const;

export type TimeRecordView = (typeof TIME_RECORD_VIEW)[keyof typeof TIME_RECORD_VIEW];

export const TIME_RECORD_VIEW_OPTIONS = [
  { value: TIME_RECORD_VIEW.BY_MONTH, label: "Monthly" },
  { value: TIME_RECORD_VIEW.BY_YEARLY, label: "Yearly" },
  { value: TIME_RECORD_VIEW.BY_PERIOD, label: "Period" },
] as const;

export const filterParamsRecord: Record<string, string> = {
  Period: "Period",
  "Payout Schedule": "DatePayoutSchedule",
  "Cutoff Period": "Name",
  "Payment Frequency": "PaymentFrequency",
};
export const EVENT_TYPE = {
  Holiday: "holiday",
  Announcement: "announcement",
  Celebrants: "celebrants",
  Anniversary: "anniversary",
};
