import { useQuery } from "@tanstack/react-query";

import { useAuthGlobalStore } from "@shared/store/auth";

import {
  fetchLeaveLedgers,
  fetchLeaveOptions,
  fetchLeaveParameters,
  LeaveLedgerListResponse,
  LeaveOptionListResponse,
  LeaveParameterListResponse,
} from "./leave";
import { EmployeeListResponse, fetchEmployeeList } from "./employee";
import { fetchSchedules, getSchedule, Schedules, SchedulesListResponse } from "./schedule";
import { CutoffItems, CutOffServices } from "./cutoff";
import { fetchAllCutofPeriodList, GetAllCutoffResponse } from "./cutoffPeriodList";
import { fetchLocationOptions, LocationResponse } from "./location";
import { CompanyResponse, fetchCompanyList } from "./companyList";
import { PayrollListResponse, usefetchPayrollList } from "./payroll";
import { DivisionListResponse, fetchDivisionOptions } from "./division";
import { DepartmentListResponse, fetchDepartmentList } from "./department";
import { BranchListResponse, fetchBranchByID, fetchBranchOptions } from "./branch";
import { fetchTkProcessList, TKProcessListResponse } from "./tkProcessList";
import { useGlobalStore } from "@shared/store";
import { fetchProfile, fetchProfileById, ProfileResponse } from "./profile";
import { EmpRecordWorkInfoResponse } from "./employmentRecordsWorkInfo";
import { DateTimeUtils } from "@shared/utils/DateTimeUtils";
import { fetchPayrollGroups, PayrollGroups } from "./payrollGroups";
import { CurrenciesResponse, fetchCurrency } from "./currency";
import { fetchPaymentMode, PaymentModeResponse } from "./paymentModes";
import { AccountTypeResponse, fetchAccountType } from "./accountTypes";
import { BankResponse, fetchBank } from "./banks";
import { fetchSectionList, SectionResponse } from "./section";
import { fetchPositionGroupList, PositionGroupResponse } from "./positionGroup";
import { DesignationResponse, fetchDesignationList } from "./designation";
import { fetchPaymentFrequency, PaymentFrequency } from "./paymentFrequency";
import { fetchPayrollParameter, PayrollParameter } from "./payrollParameter";

export const useLeaveOptions = () => {
  return useQuery<LeaveOptionListResponse>({
    queryKey: ["leave_options"],
    queryFn: fetchLeaveOptions,
  });
};

export const useLocationOptions = (page?: number, pageSize?: number, filterType?: string, search?: string) => {
  return useQuery<LocationResponse>({
    queryKey: ["locations", page, pageSize, filterType, search],
    queryFn: () => fetchLocationOptions(page!, pageSize, filterType, search),
  });
};

export const useLeaveParameters = () => {
  return useQuery<LeaveParameterListResponse>({
    queryKey: ["leave_parameters"],
    queryFn: fetchLeaveParameters,
  });
};

export const useSchedule = (page?: number, pageSize?: number, filterType?: string, search?: string) => {
  return useQuery<SchedulesListResponse>({
    queryKey: ["schedules", page, filterType, search],
    queryFn: () => fetchSchedules(page!, pageSize, filterType, search),
  });
};

export const useScheduleByIdQuery = (id: number) => {
  return useQuery<Schedules | null>({
    queryKey: ["schedule", id],
    queryFn: async () => {
      const data: SchedulesListResponse = await getSchedule({ id });
      return data.items.find((s) => s.id === id) ?? null;
    },
    enabled: !!id,
  });
};

export const useScheduleById = (id?: number) => {
  return useQuery<SchedulesListResponse>({
    queryKey: ["schedule_by_id"],
    queryFn: () => getSchedule({ Id: id }),
  });
};

export const useLeaveLedgers = (id?: number, year?: number) => {
  return useQuery<LeaveLedgerListResponse>({
    queryKey: ["leave_ledger", id, year],
    queryFn: () => fetchLeaveLedgers(id, year),
    enabled: !!id && !!year,
  });
};

export const useEmployeeList = (page?: number, pageSize?: number, filterType?: string, search?: string) => {
  const { jwt } = useAuthGlobalStore();
  return useQuery<EmployeeListResponse>({
    queryKey: ["employee_list", page, pageSize, filterType, search],
    queryFn: () => fetchEmployeeList(page!, pageSize, filterType, search),
    enabled: jwt?.UserGroupId === "2" || jwt?.UserGroupId === "8" || jwt?.UserGroupId === "10",
  });
};

export const useCurrentCutoff = () => {
  const { setInitialCutOff } = useGlobalStore();

  const { data } = useProfileQuery();
  const today = new Date();
  const payroll = data?.recordInformation?.payrollInformation;

  const payload = {
    date: DateTimeUtils.getIsoDateFull(today.toString()),
    paymentFrequencyId: payroll?.paymentFrequency.id,
    payrollGroupId: payroll?.payrollGroup.id,
  };

  return useQuery<CutoffItems>({
    queryKey: ["current-cutoff"],
    queryFn: async () => {
      const data = await CutOffServices.getCurrentCutOff(payload);
      setInitialCutOff(data.dateRange.dateFrom, data.dateRange.dateTo);
      return data;
    },
  });
};

export const useCutoffPeriodList = (page?: number, filterType?: string, search?: string) => {
  return useQuery<GetAllCutoffResponse>({
    queryKey: ["getAllCutoff_list", page, filterType, search],
    queryFn: () => fetchAllCutofPeriodList(page!, filterType, search),
  });
};

export const useCompanyList = (page?: number, pageSize?: number, filterType?: string, search?: string) => {
  return useQuery<CompanyResponse>({
    queryKey: ["company_list", page, pageSize, filterType, search],
    queryFn: () => fetchCompanyList(page!, pageSize, filterType, search),
  });
};

export const usePayrollListQuery = (page?: number, filterType?: string, search?: string) => {
  return useQuery<PayrollListResponse>({
    queryKey: ["payroll_list", page, filterType, search],
    queryFn: () => usefetchPayrollList(page!, filterType, search),
  });
};

export const useDivisionLookUp = (
  page?: number,
  pageSize?: number,
  filterType?: string,
  search?: string,
  linkValue?: number | null
) => {
  return useQuery<DivisionListResponse>({
    queryKey: ["divisions", page, pageSize, filterType, search, linkValue],
    queryFn: () => fetchDivisionOptions(page!, pageSize, filterType, search, linkValue),
  });
};

export const useDepartmentLookUp = (
  page?: number,
  pageSize?: number,
  filterType?: string,
  search?: string,
  linkValue?: number | null
) => {
  return useQuery<DepartmentListResponse>({
    queryKey: ["departments", page, pageSize, filterType, search, linkValue],
    queryFn: () => fetchDepartmentList(page!, pageSize, filterType, search, linkValue),
  });
};

export const useBranchLookUp = (page?: number, pageSize?: number, filterType?: string, search?: string) => {
  return useQuery<BranchListResponse>({
    queryKey: ["branches", page, pageSize, filterType, search],
    queryFn: () => fetchBranchOptions(page!, pageSize, filterType, search),
  });
};

export const useDesignationLookup = (page?: number, pageSize?: number, filterType?: string, search?: string) => {
  return useQuery<DesignationResponse>({
    queryKey: ["designation", page, pageSize, filterType, search],
    queryFn: () => fetchDesignationList(page!, pageSize, filterType, search),
  });
};

export const useBranchById = (id: number) => {
  return useQuery({
    queryKey: ["branches_by_id", id],
    queryFn: () => fetchBranchByID(id),
  });
};

export const useTKProcessListQuery = (page?: number, filterType?: string, search?: string) => {
  return useQuery<TKProcessListResponse>({
    queryKey: ["tk_process_list", page, filterType, search],
    queryFn: () => fetchTkProcessList(page!, filterType, search),
  });
};

const useReportFilter: Record<
  string,
  (page?: number, pageSize?: number, filterType?: string, search?: string, linkValue?: number | null) => any
> = {
  Division: useDivisionLookUp,
  Department: useDepartmentLookUp,
  Branch: useBranchLookUp,
};

export const useReportFilterLookUp = (
  type: string,
  page?: number,
  filterType?: string,
  search?: string,
  divisionID?: number | null,
  branchID?: number | null
) => {
  const useFetchLookUp = useReportFilter[type || "Branch"];

  const linkValue = type == "Division" ? branchID : type == "Department" ? divisionID : null;

  const { data, isLoading, refetch } = useFetchLookUp(page, 15, filterType, search, linkValue);

  return {
    data: data ?? undefined,
    isLoading: isLoading,
    refetch: refetch ? refetch : () => {},
  };
};

export const useProfileQuery = () => {
  return useQuery<ProfileResponse>({
    queryKey: ["profile"],
    queryFn: fetchProfile,
  });
};

export const useProfileByIdQuery = (id: number) => {
  return useQuery<ProfileResponse>({
    queryKey: ["profile", id],
    queryFn: () => fetchProfileById(id),
    enabled: id != 0,
  });
};

export const useEmpRecordWorkInfo = () => {
  return useQuery<EmpRecordWorkInfoResponse>({
    queryKey: ["emp-record-work-info"],
  });
};

export const usePayrollGroups = () => {
  return useQuery<PayrollGroups>({
    queryKey: ["payroll-groups"],
    queryFn: () => fetchPayrollGroups(),
  });
};

export const useCurrenciesQuery = (page?: number, pageSize?: number, filterType?: string, search?: string) => {
  return useQuery<CurrenciesResponse>({
    queryKey: ["currencies", page, pageSize, filterType, search],
    queryFn: () => fetchCurrency(page!, pageSize, filterType, search),
  });
};

export const usePaymentModeQuery = (page?: number, pageSize?: number, filterType?: string, search?: string) => {
  return useQuery<PaymentModeResponse>({
    queryKey: ["payment-modes", page, pageSize, filterType, search],
    queryFn: () => fetchPaymentMode(page!, pageSize, filterType, search),
  });
};

export const useAccountTypeQuery = (page?: number, pageSize?: number, filterType?: string, search?: string) => {
  return useQuery<AccountTypeResponse>({
    queryKey: ["account-types", page, pageSize, filterType, search],
    queryFn: () => fetchAccountType(page!, pageSize, filterType, search),
  });
};

export const useBankQuery = (page?: number, pageSize?: number, filterType?: string, search?: string) => {
  return useQuery<BankResponse>({
    queryKey: ["banks", page, pageSize, filterType, search],
    queryFn: () => fetchBank(page!, pageSize, filterType, search),
  });
};

export const useSectionListQuery = (page?: number, pageSize?: number, filterType?: string, search?: string) => {
  const { jwt } = useAuthGlobalStore();
  return useQuery<SectionResponse>({
    queryKey: ["section", page, pageSize, filterType, search],
    queryFn: () => fetchSectionList(page!, pageSize, filterType, search),
    enabled: jwt?.UserGroupId === "2" || jwt?.UserGroupId === "8" || jwt?.UserGroupId === "10",
  });
};

export const usePositionGroupListQuery = (page?: number, pageSize?: number, filterType?: string, search?: string) => {
  const { jwt } = useAuthGlobalStore();
  return useQuery<PositionGroupResponse>({
    queryKey: ["section", page, pageSize, filterType, search],
    queryFn: () => fetchPositionGroupList(page!, pageSize, filterType, search),
    enabled: jwt?.UserGroupId === "2" || jwt?.UserGroupId === "8" || jwt?.UserGroupId === "10",
  });
};

export const useDesignationListQuery = (page?: number, pageSize?: number, filterType?: string, search?: string) => {
  const { jwt } = useAuthGlobalStore();
  return useQuery<DesignationResponse>({
    queryKey: ["section", page, pageSize, filterType, search],
    queryFn: () => fetchDesignationList(page!, pageSize, filterType, search),
    enabled: jwt?.UserGroupId === "2" || jwt?.UserGroupId === "8" || jwt?.UserGroupId === "10",
  });
};

export const usePaymentFrequency = () => {
  return useQuery<PaymentFrequency>({
    queryKey: ["payment-frequency"],
    queryFn: fetchPaymentFrequency,
  });
};

export const usePayrollParameter = () => {
  return useQuery<PayrollParameter>({
    queryKey: ["payroll-parameter"],
    queryFn: fetchPayrollParameter,
  });
};
