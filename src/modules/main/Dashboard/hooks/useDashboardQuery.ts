import { useQuery } from "@tanstack/react-query";
import { DashboardServices, IEventParameter, IWorkDaysRequest, IWorkHoursRequest } from "../services/api";
import {
  DashboardLeaveBalanceResponse,
  IEventResponse,
  IPendingApplication,
  ITimeRecordResponse,
  IWorkDaysResponse,
  IWorkHoursResponse,
} from "../models/response";
import { CutOffPeriodResponse } from "../models/response/cutOffPeriod";

interface DashboardQueryProps {
  workHoursParams?: IWorkHoursRequest;
  workDaysParams?: IWorkDaysRequest;
  eventParams?: IEventParameter;
}

interface DashboardQueryProps {
  workHoursParams?: IWorkHoursRequest;
  workDaysParams?: IWorkDaysRequest;
  page?: number;
  pageSize?: number;
  period?: string;
  name?: string;
  search?: string;
  filterType?: string;
  viewMode?: string;
}

export function useDashboardQuery({
  workHoursParams,
  workDaysParams,
  page = 1,
  pageSize = 10,
  filterType,
  search,
  viewMode,
}: DashboardQueryProps = {}) {
  const pendingApplications = useQuery<IPendingApplication>({
    queryKey: ["dashboard", "pendingApplications"],
    queryFn: DashboardServices.getPendingApplication,
  });

  const leaveBalances = useQuery<DashboardLeaveBalanceResponse>({
    queryKey: ["dashboard", "leaveBalances"],
    queryFn: DashboardServices.getLeaveBalances,
  });

  const workHours = useQuery<IWorkHoursResponse>({
    queryKey: ["dashboard", "workHours", workHoursParams, viewMode],
    queryFn: () => DashboardServices.getWorkHours(workHoursParams!),
    enabled: !!workHoursParams,
  });

  const workDays = useQuery<IWorkDaysResponse>({
    queryKey: ["dashboard", "workDays", workDaysParams, viewMode],
    queryFn: () => DashboardServices.getWorkDays(workDaysParams!),
    enabled: !!workDaysParams,
  });

  const events = useQuery<IEventResponse>({
    queryKey: ["dashboard", "events"],
    queryFn: DashboardServices.getEvents,
  });

  const timeRecord = useQuery<ITimeRecordResponse>({
    queryKey: ["dashboard", "timeRecord"],
    queryFn: DashboardServices.getTimeRecord,
  });

  const cutOffQuery = useQuery<CutOffPeriodResponse>({
    queryKey: ["getAllCutOff", { page, pageSize, filterType, search, viewMode }],
    queryFn: () => DashboardServices.getAllCutOffPeriod({ page, pageSize, filterType, search }),
  });

  return {
    pendingApplications,
    leaveBalances,
    workHours,
    workDays,
    events,
    timeRecord,
    cutOffData: cutOffQuery.data,
    isFetching: cutOffQuery.isFetching,
    isLoading: cutOffQuery.isLoading,
    refetch: cutOffQuery.refetch,
  };
}
