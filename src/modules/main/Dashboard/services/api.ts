import apiService from "@/services/http";
import {
  BASE_URL,
  EVENTS,
  GET_ALL_CUTOFF_PERIOD,
  LEAVE_BALANCES,
  PENDING_APPLICATIONS,
  TIME_RECORD,
  WORK_DAYS,
  WORK_HOURS,
} from "./url";
import {
  DashboardLeaveBalanceResponse,
  IEventResponse,
  IPendingApplication,
  IWorkDaysResponse,
  IWorkHoursResponse,
} from "../models/response";
import { DateTimeUtils } from "@shared/utils/DateTimeUtils";
import { CutOffPeriodResponse } from "../models/response/cutOffPeriod";
import { filterParamsRecord } from "../constants";
import { ITimeRecordResponse } from "../models/response/TimeRecord.types";

export interface IWorkHoursRequest {
  month: number;
  year: number;
  cutOffPeriodId: number;
}

export interface IWorkDaysRequest {
  dateFrom: string;
  dateTo: string;
}

export interface IEventParameter {
  date: string;
}

interface GetAllCutOffParams {
  page?: number;
  pageSize?: number;
  period?: string;
  search?: string;
  filterType?: string;
}

export const DashboardServices = {
  getPendingApplication: async (): Promise<IPendingApplication> => {
    return apiService.get<IPendingApplication>(`${BASE_URL}/${PENDING_APPLICATIONS}`);
  },

  getLeaveBalances: async (): Promise<DashboardLeaveBalanceResponse> => {
    return apiService.get<DashboardLeaveBalanceResponse>(`${BASE_URL}/${LEAVE_BALANCES}`);
  },

  getWorkHours: async (params: IWorkHoursRequest): Promise<IWorkHoursResponse> => {
    const formData = new FormData();
    formData.append("month", params.month.toString());
    formData.append("year", params.year.toString());
    formData.append("cutOffPeriodId", "0");

    return apiService.post<IWorkHoursResponse>(`${BASE_URL}/${WORK_HOURS}`, formData);
  },

  getWorkDays: async (params: IWorkDaysRequest): Promise<IWorkDaysResponse> => {
    const payload = {
      dateFrom: DateTimeUtils.dateDashToDefault(params.dateFrom),
      dateTo: DateTimeUtils.dateDashToDefault(params.dateTo),
    };

    return apiService.post<IWorkDaysResponse>(`${BASE_URL}/${WORK_DAYS}`, payload);
  },

  getEvents: async (): Promise<IEventResponse> => {
    const formattedDate = DateTimeUtils.day().format("YYYYMMDD");
    return apiService.get<IEventResponse>(`${BASE_URL}/${EVENTS}/${formattedDate}`);
  },

  getTimeRecord: async (): Promise<ITimeRecordResponse> => {
    const formattedDate = DateTimeUtils.day().format("YYYYMMDD");
    return apiService.get<ITimeRecordResponse>(`${TIME_RECORD}${formattedDate}`);
  },

  getAllCutOffPeriod: async (params: GetAllCutOffParams = {}): Promise<CutOffPeriodResponse> => {
    const query = new URLSearchParams();
    if (params.page) query.append("page", params.page.toString());
    if (params.pageSize) query.append("pageSize", params.pageSize.toString());
    if (params.period) query.append("period", params.period);
    if (params.filterType && params.search) {
      const filterType = filterParamsRecord[params.filterType] || params.filterType;
      query.append(`${filterType}`, params.search);
    }

    const url = `${GET_ALL_CUTOFF_PERIOD}?${query.toString()}`;
    return apiService.get(url);
  },
};
