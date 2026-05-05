import { Stack, TextInput } from "@mantine/core";
import { useForm } from "@mantine/form";
import { useEffect, useState } from "react";
import { useLoanLedgerStore } from "../../store";
import { Button, DatePickerInput, DateRangePickerInput, Drawer, MultiSelect } from "@shared/components";
import LabelClear from "@shared/components/pill/LabelClear";
import { useLoanFiling, useLoanLedgerOptions } from "../../hooks/useLoanLedgerQueries";
import { DateTimeUtils } from "@shared/utils/DateTimeUtils";
import { useQuery } from "@tanstack/react-query";
import { LoanLedgerServices } from "../../service/api";

export interface LoanFilterFormInterface {
  documentNo: string;
  dateTransaction: null | string;
  filingStatus: number[];
}

export default function FilterDrawer() {
  const [dateRange, setDateRange] = useState<[string | null, string | null]>([null, null]);
  const { openDrawer, setOpenDrawer, storedFilters, setStoredFilters, setDataFilter } = useLoanLedgerStore();

  const { data: cutoffData } = useQuery({
    queryKey: ["cutoff"],
    queryFn: () => LoanLedgerServices.getCutOff(),
    staleTime: 5 * 60 * 1000,
  });

  const form = useForm<LoanFilterFormInterface>({
    mode: "uncontrolled",
    initialValues: { documentNo: "", dateTransaction: "", filingStatus: [] },
  });

  const { data: optionsData } = useLoanLedgerOptions();
  const { refetch } = useLoanFiling(storedFilters?.apiFilters, false);

  useEffect(() => {
    if (!openDrawer) return;

    let initialDate: string | null = null;
    let initialDateRange: [string | null, string | null] = [null, null];

    if (storedFilters?.dateTransaction) {
      initialDate = DateTimeUtils.getIsoDateWord(storedFilters.dateTransaction);
    }

    if (storedFilters?.DateFrom !== undefined || storedFilters?.DateTo !== undefined) {
      initialDateRange = [storedFilters?.DateFrom || null, storedFilters?.DateTo || null];
    } else if (cutoffData) {
      initialDateRange = [cutoffData.dateRange.dateFrom, cutoffData.dateRange.dateTo];
    }

    form.setValues({
      documentNo: storedFilters?.DocumentNo || "",
      dateTransaction: initialDate,
      filingStatus: storedFilters?.filingStatus || [],
    });

    setDateRange(initialDateRange);
  }, [openDrawer, storedFilters, cutoffData]);

  const handleApplyFilter = (values: LoanFilterFormInterface) => {
    const apiFilters: Record<string, any> = {};

    if (values.documentNo?.trim()) apiFilters.DocumentNo = values.documentNo.trim();
    if (dateRange[0] || dateRange[1]) {
      apiFilters.DateFrom = dateRange[0] ? new Date(dateRange[0]).toISOString().split("T")[0] : undefined;
      apiFilters.DateTo = dateRange[1] ? new Date(dateRange[1]).toISOString().split("T")[0] : undefined;
      apiFilters.DateField = "dateTransaction";
    }
    if (values.dateTransaction) apiFilters.TransactionDate = new Date(values.dateTransaction).toISOString().split("T")[0];
    if (values.filingStatus?.length) apiFilters.DocStatusIds = values.filingStatus.map(Number);

    const uiFilters = {
      DocumentNo: values.documentNo,
      DateFrom: dateRange[0],
      DateTo: dateRange[1],
      dateTransaction: values.dateTransaction,
      filingStatus: values.filingStatus,
      apiFilters,
    };

    setStoredFilters(uiFilters);
    setDataFilter({ documentNo: values.documentNo, dateTransaction: values.dateTransaction, filingStatus: values.filingStatus });
    setOpenDrawer(false);

    refetch();
  };

  const handleClearFilters = () => {
    form.reset();

    setDateRange([null, null]);
    setDataFilter({ documentNo: "", dateTransaction: "", filingStatus: [] });

    const resetFilters = {
      DocumentNo: "",
      DateFrom: null,
      DateTo: null,
      dateTransaction: null,
      filingStatus: [],
      apiFilters: {},
    };

    setStoredFilters(resetFilters);

    refetch();
  };

  const statusOptions = optionsData?.entries.filingStatus?.map((status) => ({ value: status.id.toString(), label: status.name })) || [];

  return (
    <Drawer
      opened={openDrawer}
      onClose={() => setOpenDrawer(false)}
      title="Filter Loan Ledger"
      position="right"
      size="xs"
      formProps={{ onSubmit: form.onSubmit(handleApplyFilter) }}
      overlayProps={{ backgroundOpacity: 0, blur: 0 }}
      styles={{ body: { height: "100%" } }}
      footer={
        <div className="flex w-full gap-2">
          <Button variant="outlineBlue" className="w-full" type="button" onClick={handleClearFilters}>
            CLEAR
          </Button>
          <Button variant="gradient" className="w-full" type="submit">
            APPLY
          </Button>
        </div>
      }>
      <Stack gap="md">
        <Stack gap={8}>
          <LabelClear
            label="Document No"
            onClick={() => {
              form.setFieldValue("documentNo", "");

              setStoredFilters({
                ...storedFilters,
                DocumentNo: "",
                apiFilters: {
                  ...storedFilters?.apiFilters,
                  ...(({ DocumentNo, ...rest }) => rest)(storedFilters?.apiFilters || {}),
                },
              });
            }}
          />
          <TextInput placeholder="Enter document number" {...form.getInputProps("documentNo")} key={form.key("documentNo")} />
        </Stack>

        <Stack gap={8}>
          <LabelClear label="Transaction Date" onClick={() => form.setFieldValue("dateTransaction", "")} />
          <DatePickerInput
            placeholder="Select transaction date"
            value={form.values.dateTransaction}
            setValue={(iso: string | null) => form.setFieldValue("dateTransaction", iso)}
          />
        </Stack>

        <Stack gap={8}>
          <LabelClear
            label="Date Range"
            onClick={() => {
              setDateRange([null, null]);
            }}
          />
          <DateRangePickerInput direction="column" dateValue={dateRange} setDateValue={setDateRange} fl="From" sl="To" fp="Start Date" sp="End Date" />
        </Stack>

        <Stack gap={8}>
          <LabelClear label="Status" onClick={() => form.setFieldValue("filingStatus", [])} />
          <MultiSelect
            data={statusOptions}
            value={form.values.filingStatus?.map((id) => id.toString()) || []}
            onChange={(selectedValues: string[]) =>
              form.setFieldValue(
                "filingStatus",
                selectedValues.map((val) => parseInt(val, 10))
              )
            }
            placeholder="Select status"
            clearable
          />
        </Stack>
      </Stack>
    </Drawer>
  );
}
