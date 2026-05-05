import apiService from "@/services/http";
import { useAuthGlobalStore } from "@shared/store/auth";
import { useQuery } from "@tanstack/react-query";
import {
  COS_APPROVAL_URL,
  COS_REVIEWAL_URL,
  CTO_APPROVAL_URL,
  CTO_REVIEWAL_URL,
  LEAVE_APPROVAL_URL,
  LEAVE_REVIEWAL_URL,
  ML_APPROVAL_URL,
  ML_REVIEWAL_URL,
  OB_APPROVAL_URL,
  OB_REVIEWAL_URL,
  OFFSET_APPROVAL_URL,
  OFFSET_REVIEWAL_URL,
  OT_APPROVAL_URL,
  OT_REVIEWAL_URL,
} from "./urls";
import { COS_QUERY_KEYS } from "@/modules/menu/ChangeSchedule/constant";
import { ChangeSchedule } from "@/modules/menu/ChangeSchedule/models/response";
import { CTOResponse } from "@/modules/menu/CompensatoryTimeOff/models/response";
import { LeaveResponse } from "@/modules/menu/Leave/models/response";
import { MissedLogResponse } from "@/modules/menu/MissedLog/models/response";
import { OfficialBusinessResponse } from "@/modules/menu/OfficialBusiness/models/response";
import { OffsetResponse } from "@/modules/menu/Offset/models/response";
import { OvertimeResponse } from "@/modules/menu/Overtime/models/response";

export const fetchCOSApprovalFiled = async (): Promise<ChangeSchedule> => {
  return await apiService.get<ChangeSchedule>(COS_APPROVAL_URL);
};

export const fetchCOSReviewalFiled = async (): Promise<ChangeSchedule> => {
  return await apiService.get<ChangeSchedule>(COS_REVIEWAL_URL);
};

export const useCOSApprovalFiledQuery = () => {
  const { jwt } = useAuthGlobalStore();
  return useQuery<ChangeSchedule | null>({
    queryKey: [COS_QUERY_KEYS.BADGE_APPROVAL],
    queryFn: () => fetchCOSApprovalFiled(),
    enabled: jwt?.CanApprove === true,
  });
};

export const useCOSReviewalFiledQuery = () => {
  const { jwt } = useAuthGlobalStore();
  return useQuery<ChangeSchedule | null>({
    queryKey: [COS_QUERY_KEYS.BADGE_REVIEWAL],
    queryFn: () => fetchCOSReviewalFiled(),
    enabled: jwt?.CanReview === true,
  });
};

export const fetchCTOApprovalFiled = async (): Promise<CTOResponse> => {
  return await apiService.get<CTOResponse>(CTO_APPROVAL_URL);
};

export const fetchCTOReviewalFiled = async (): Promise<CTOResponse> => {
  return await apiService.get<CTOResponse>(CTO_REVIEWAL_URL);
};

export const useCTOApprovalFiledQuery = () => {
  const { jwt } = useAuthGlobalStore();
  return useQuery<CTOResponse | null>({
    queryKey: ["cto_approval_filed"],
    queryFn: () => fetchCTOApprovalFiled(),
    enabled: jwt?.CanApprove === true,
  });
};

export const useCTOReviewalFiledQuery = () => {
  const { jwt } = useAuthGlobalStore();
  return useQuery<CTOResponse | null>({
    queryKey: ["cto_reviewal_filed"],
    queryFn: () => fetchCTOReviewalFiled(),
    enabled: jwt?.CanReview === true,
  });
};

export const fetchLeaveApprovalFiled = async (): Promise<LeaveResponse> => {
  return await apiService.get<LeaveResponse>(LEAVE_APPROVAL_URL);
};

export const fetchLeaveReviewalFiled = async (): Promise<LeaveResponse> => {
  return await apiService.get<LeaveResponse>(LEAVE_REVIEWAL_URL);
};

export const useLeaveApprovalFiledQuery = () => {
  const { jwt } = useAuthGlobalStore();
  return useQuery<LeaveResponse | null>({
    queryKey: ["leave_approval_filed"],
    queryFn: () => fetchLeaveApprovalFiled(),
    enabled: jwt?.CanApprove === true,
  });
};

export const useLeaveReviewalFiledQuery = () => {
  const { jwt } = useAuthGlobalStore();
  return useQuery<LeaveResponse | null>({
    queryKey: ["leave_reviewal_filed"],
    queryFn: () => fetchLeaveReviewalFiled(),
    enabled: jwt?.CanReview === true,
  });
};

export const fetchMLApprovalFiled = async (): Promise<MissedLogResponse> => {
  return await apiService.get<MissedLogResponse>(ML_APPROVAL_URL);
};

export const fetchMLReviewalFiled = async (): Promise<MissedLogResponse> => {
  return await apiService.get<MissedLogResponse>(ML_REVIEWAL_URL);
};

export const useMLApprovalFiledQuery = () => {
  const { jwt } = useAuthGlobalStore();
  return useQuery<MissedLogResponse | null>({
    queryKey: ["ml_approval_filed"],
    queryFn: () => fetchMLApprovalFiled(),
    enabled: jwt?.CanApprove === true,
  });
};

export const useMLReviewalFiledQuery = () => {
  const { jwt } = useAuthGlobalStore();
  return useQuery<MissedLogResponse | null>({
    queryKey: ["ml_reviewal_filed"],
    queryFn: () => fetchMLReviewalFiled(),
    enabled: jwt?.CanReview === true,
  });
};

export const fetchOBApprovalFiled = async (): Promise<OfficialBusinessResponse> => {
  return await apiService.get<OfficialBusinessResponse>(OB_APPROVAL_URL);
};

export const fetchOBReviewalFiled = async (): Promise<OfficialBusinessResponse> => {
  return await apiService.get<OfficialBusinessResponse>(OB_REVIEWAL_URL);
};

export const useOBApprovalFiledQuery = () => {
  const { jwt } = useAuthGlobalStore();
  return useQuery<OfficialBusinessResponse | null>({
    queryKey: ["ob_approval_filed"],
    queryFn: () => fetchOBApprovalFiled(),
    enabled: jwt?.CanApprove === true,
  });
};

export const useOBReviewalFiledQuery = () => {
  const { jwt } = useAuthGlobalStore();
  return useQuery<OfficialBusinessResponse | null>({
    queryKey: ["ob_reviewal_filed"],
    queryFn: () => fetchOBReviewalFiled(),
    enabled: jwt?.CanReview === true,
  });
};

export const fetchOffsetApprovalFiled = async (): Promise<OffsetResponse> => {
  return await apiService.get<OffsetResponse>(OFFSET_APPROVAL_URL);
};

export const fetchOffsetReviewalFiled = async (): Promise<OffsetResponse> => {
  return await apiService.get<OffsetResponse>(OFFSET_REVIEWAL_URL);
};

export const useOffsetApprovalFiledQuery = () => {
  const { jwt } = useAuthGlobalStore();
  return useQuery<OffsetResponse | null>({
    queryKey: ["offset_approval_filed"],
    queryFn: () => fetchOffsetApprovalFiled(),
    enabled: jwt?.CanApprove === true,
  });
};

export const useOffsetReviewalFiledQuery = () => {
  const { jwt } = useAuthGlobalStore();
  return useQuery<OffsetResponse | null>({
    queryKey: ["offset_reviewal_filed"],
    queryFn: () => fetchOffsetReviewalFiled(),
    enabled: jwt?.CanReview === true,
  });
};

export const fetchOTApprovalFiled = async (): Promise<OvertimeResponse> => {
  return await apiService.get<OvertimeResponse>(OT_APPROVAL_URL);
};

export const fetchOTReviewalFiled = async (): Promise<OvertimeResponse> => {
  return await apiService.get<OvertimeResponse>(OT_REVIEWAL_URL);
};

export const useOTApprovalFiledQuery = () => {
  const { jwt } = useAuthGlobalStore();
  return useQuery<OvertimeResponse | null>({
    queryKey: ["overtime_approval_filed"],
    queryFn: () => fetchOTApprovalFiled(),
    enabled: jwt?.CanApprove === true,
  });
};

export const useOTReviewalFiledQuery = () => {
  const { jwt } = useAuthGlobalStore();
  return useQuery<OvertimeResponse | null>({
    queryKey: ["overtime_reviewal_filed"],
    queryFn: () => fetchOTReviewalFiled(),
    enabled: jwt?.CanReview === true,
  });
};
