import { DateRangePickerInput } from "@shared/components";
import { placeholder } from "@shared/assets/data/placeholder.json";
import { systemPolicy } from "@shared/assets/data/change-schedule.json";
import { ReactNode } from "react";

interface COSDateRangePickerProps {
  dateValue: [string | null, string | null];
  onDateChange: (dateFrom: string | null, dateTo: string | null) => void;
  dateErrors?: {
    DateFrom?: ReactNode;
    DateTo?: ReactNode;
  };
  offsetDays?: number;
}

export function COSDateRangePicker({
  dateValue,
  onDateChange,
  dateErrors,
  offsetDays = systemPolicy.changeSchedule.dateRange - 1,
}: COSDateRangePickerProps) {
  return (
    <DateRangePickerInput
      fl={placeholder.cosPeriod.label}
      direction="row"
      dateValue={dateValue}
      addAsterisk
      setDateValue={(date) => {
        let dateFrom = date[0];
        let dateTo = date[1];

        const currentDateFrom = dateValue[0];
        const currentDateTo = dateValue[1];

        if (currentDateFrom && !currentDateTo && !dateTo) {
          dateTo = dateFrom;
          dateFrom = currentDateFrom;
        }

        if (dateFrom && dateTo) {
          const maxDateTo = new Date(dateFrom);
          maxDateTo.setDate(maxDateTo.getDate() + offsetDays);

          if (new Date(dateTo) > maxDateTo) {
            dateTo = maxDateTo.toISOString();
          }
        }

        onDateChange(dateFrom, dateTo);
      }}
      dateErrors={dateErrors}
    />
  );
}
