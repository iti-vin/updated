/**
 * @version    HRDotNet(v.2.0.0)
 * @author     Hersvin Fred De La Cruz Labastida
 */

import { usePayslipStore } from "../store";
import { Filter, Modal, Pagination, Table } from "../components";
import Container from "@/layout/main/container";
import PayslipHeader from "../components/ui/PayslipHeader";
import { useQuery } from "@tanstack/react-query";
import { PayrollReport } from "../models/payrollReport";
import { PayrollServices } from "../servicess/api";
import { useEffect } from "react";
import { DateTimeUtils } from "@shared/utils/DateTimeUtils";
import { MODAL_TYPE } from "../components/Modal";

const headerTable = [
  { accessor: "payrollDocNo", title: "Payroll Doc No.", sortable: true, render: (row: any) => row.id },
  {
    accessor: "tkDocNo",
    title: "TK Doc No.",
    sortable: true,
    render: (row: any) => row.timekeeping.documentNo || "Unavailable",
  },
  { accessor: "payPeriod", title: "Pay Period", render: (row: any) => row.timekeeping.cutOff.period.name },
  { accessor: "payoutDate", title: "Payout Date", render: (row: any) => DateTimeUtils.getIsoDateWord(row.timekeeping.cutOff.datePayoutSchedule) },
];

export default function Monthly() {
  const { setLoading, time, storedFilters, storedPage, setStoredPage } = usePayslipStore();

  const { data, isLoading } = useQuery<PayrollReport>({
    queryKey: ["payroll_report", storedPage, storedFilters?.apiFilters],
    queryFn: async () => {
      const params = {
        ...storedPage,
        ...storedFilters?.apiFilters,
      };

      const result = await PayrollServices.getPayrollReport(params);
      return result;
    },
    enabled: true,
    staleTime: 0,
  });

  useEffect(() => {
    setLoading(isLoading);
  }, [isLoading]);

  return (
    <Container>
      <PayslipHeader />
      <Filter />
      <Table dialogType={MODAL_TYPE.THIRTEENTHMONTH} records={data?.items} isLoading={isLoading} columns={headerTable} rowKey={(row) => row.documentNo} />

      <Pagination
        total={Math.ceil((data?.total ?? 0) / (data?.pageSize ?? 1))}
        pageSize={data?.pageSize ?? 10}
        recordsLength={data?.total ?? 0}
        currentPage={data?.page ?? 1}
        time={time}
        onPageChange={(page) => setStoredPage({ ...storedPage, page })}
        onPageSizeChange={(size) => setStoredPage({ ...storedPage, pageSize: size, page: 1 })}
      />
      <Modal />
    </Container>
  );
}
