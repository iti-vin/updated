import { useCurrentCutoff } from "@shared/api/lookups";
import {
  useCOSApprovalFiledQuery,
  useCOSReviewalFiledQuery,
  useCTOApprovalFiledQuery,
  useCTOReviewalFiledQuery,
  useLeaveApprovalFiledQuery,
  useLeaveReviewalFiledQuery,
  useMLApprovalFiledQuery,
  useMLReviewalFiledQuery,
  useOBApprovalFiledQuery,
  useOBReviewalFiledQuery,
  useOffsetApprovalFiledQuery,
  useOffsetReviewalFiledQuery,
  useOTApprovalFiledQuery,
  useOTReviewalFiledQuery,
} from "@shared/api/lookups/applicationBadge";
import { StatusName } from "@shared/assets/enums/Modal";
import { useAuthGlobalStore } from "@shared/store/auth";

enum MenuName {
  COS = "COS",
  CTO = "CTO",
  Leave = "LEAVE",
  ML = "MISSED_LOG",
  OB = "OFFICIAL_BUSINESS",
  Offset = "OFFSET",
  Overtime = "OVERTIME",
}
export const useApplicationBadge = () => {
  const { data: cosApproval } = useCOSApprovalFiledQuery();
  const { data: cosReviewal } = useCOSReviewalFiledQuery();
  const { data: ctoApproval } = useCTOApprovalFiledQuery();
  const { data: ctoReviewal } = useCTOReviewalFiledQuery();
  const { data: leaveApproval } = useLeaveApprovalFiledQuery();
  const { data: leaveReviewal } = useLeaveReviewalFiledQuery();
  const { data: missedlogApproval } = useMLApprovalFiledQuery();
  const { data: missedlogReviewal } = useMLReviewalFiledQuery();
  const { data: obApproval } = useOBApprovalFiledQuery();
  const { data: obReviewal } = useOBReviewalFiledQuery();
  const { data: offsetApproval } = useOffsetApprovalFiledQuery();
  const { data: offsetReviewal } = useOffsetReviewalFiledQuery();
  const { data: otApproval } = useOTApprovalFiledQuery();
  const { data: otReviewal } = useOTReviewalFiledQuery();

  const { data: cutOff } = useCurrentCutoff();

  const dateFrom = cutOff?.dateRange.dateFrom;
  const dateTo = cutOff?.datePayoutSchedule;

  const badgeStatus: string[] = [StatusName.Filed, StatusName.Reviewed];

  const { jwt } = useAuthGlobalStore();

  const reviewer = jwt?.CanReview;
  const approver = jwt?.CanApprove;

  const cosApprovalFiled =
    cosApproval?.items?.filter(
      (item) =>
        badgeStatus.includes(item.filing?.filingStatus?.name) &&
        item.filing?.dateFiled?.dateFrom >= dateFrom! &&
        item.filing?.dateFiled?.dateFrom <= dateTo!
    ).length ?? 0;

  const cosReviewalFiled =
    cosReviewal?.items?.filter(
      (item) =>
        item.filing.filingStatus.name === StatusName.Filed &&
        item.filing?.dateFiled?.dateFrom >= dateFrom! &&
        item.filing?.dateFiled?.dateFrom <= dateTo!
    ).length ?? 0;

  const ctoApprovalFiled =
    ctoApproval?.items.filter(
      (item) =>
        badgeStatus.includes(item.filing.filingStatus.name) &&
        item.filing?.dateFiled?.dateFrom >= dateFrom! &&
        item.filing?.dateFiled?.dateFrom <= dateTo!
    ).length ?? 0;

  const ctoReviewalFiled = (ctoReviewal?.items ?? []).filter(
    (item) =>
      item.filing?.filingStatus?.name === StatusName.Filed &&
      item.filing?.dateFiled?.dateFrom >= dateFrom! &&
      item.filing?.dateFiled?.dateFrom <= dateTo!
  ).length;

  const leaveApprovalFiled =
    leaveApproval?.items.filter(
      (item) =>
        badgeStatus.includes(item.filing.filingStatus.name) &&
        item.filing?.dateFiled?.dateFrom >= dateFrom! &&
        item.filing?.dateFiled?.dateFrom <= dateTo!
    ).length ?? 0;

  const leaveReviewalFiled =
    (leaveReviewal?.items ?? []).filter(
      (item) =>
        item.filing.filingStatus.name === StatusName.Filed &&
        item.filing?.dateFiled?.dateFrom >= dateFrom! &&
        item.filing?.dateFiled?.dateFrom <= dateTo!
    ).length ?? 0;

  const mlApprovalFiled =
    missedlogApproval?.items.filter(
      (item) =>
        badgeStatus.includes(item.filing.filingStatus.name) &&
        item?.filing?.dateFiled! >= dateFrom! &&
        item?.filing?.dateFiled! <= dateTo!
    ).length ?? 0;

  const mlReviewalFiled =
    (missedlogReviewal?.items ?? []).filter(
      (item) =>
        item.filing.filingStatus.name === StatusName.Filed &&
        item?.filing?.dateFiled! >= dateFrom! &&
        item?.filing?.dateFiled! <= dateTo!
    ).length ?? 0;

  const obApprovalFiled =
    obApproval?.items.filter(
      (item) =>
        badgeStatus.includes(item.filing.filingStatus.name) &&
        item.filing?.dateRange?.dateFrom >= dateFrom! &&
        item.filing?.dateRange?.dateFrom <= dateTo!
    ).length ?? 0;

  const obReviewalFiled =
    (obReviewal?.items ?? []).filter(
      (item) =>
        item.filing.filingStatus.name === StatusName.Filed &&
        item.filing?.dateRange?.dateFrom >= dateFrom! &&
        item.filing?.dateRange?.dateFrom <= dateTo!
    ).length ?? 0;

  const offsetApprovalFiled =
    offsetApproval?.items.filter(
      (item) =>
        badgeStatus.includes(item.filing.filingStatus.name) &&
        item.filing.dateFiled >= dateFrom! &&
        item.filing.dateFiled <= dateTo!
    ).length ?? 0;

  const offsetReviewalFiled =
    (offsetReviewal?.items ?? []).filter(
      (item) =>
        item.filing.filingStatus.name === StatusName.Filed &&
        item.filing.dateFiled >= dateFrom! &&
        item.filing.dateFiled <= dateTo!
    ).length ?? 0;

  const overtimeApprovalFiled =
    otApproval?.items.filter(
      (item) =>
        badgeStatus.includes(item.filing.filingStatus.name) &&
        item.filing.dateFiled >= dateFrom! &&
        item.filing.dateFiled <= dateTo!
    ).length ?? 0;

  const overtimeReviewalFiled =
    (otReviewal?.items ?? []).filter(
      (item) =>
        item.filing.filingStatus.name === StatusName.Filed &&
        item.filing.dateFiled >= dateFrom! &&
        item.filing.dateFiled <= dateTo!
    ).length ?? 0;

  const getFiledCount = (key: string) => {
    switch (key) {
      case MenuName.COS:
        if (reviewer && approver) {
          return cosApprovalFiled + cosReviewalFiled;
        }
        if (approver) {
          return cosApprovalFiled;
        }
        if (reviewer) {
          return cosReviewalFiled;
        }
        return 0;

      case MenuName.CTO:
        if (reviewer && approver) {
          return ctoApprovalFiled + ctoReviewalFiled;
        }
        if (reviewer) {
          return ctoReviewalFiled;
        }
        if (approver) {
          return ctoApprovalFiled;
        }
        return 0;

      case MenuName.Leave:
        if (reviewer && approver) {
          return leaveApprovalFiled + leaveReviewalFiled;
        }
        if (reviewer) {
          return leaveReviewalFiled;
        }
        if (approver) {
          return leaveApprovalFiled;
        }
        return 0;

      case MenuName.ML:
        if (reviewer && approver) {
          return mlApprovalFiled + mlReviewalFiled;
        }
        if (reviewer) {
          return mlReviewalFiled;
        }
        if (approver) {
          return mlApprovalFiled;
        }
        return 0;

      case MenuName.OB:
        if (reviewer && approver) {
          return obApprovalFiled + obReviewalFiled;
        }
        if (reviewer) {
          return obReviewalFiled;
        }
        if (approver) {
          return obApprovalFiled;
        }
        return 0;

      case MenuName.Offset:
        if (reviewer && approver) {
          return offsetApprovalFiled + offsetReviewalFiled;
        }
        if (reviewer) {
          return offsetReviewalFiled;
        }
        if (approver) {
          return offsetApprovalFiled;
        }
        return 0;

      case MenuName.Overtime:
        if (reviewer && approver) {
          return overtimeApprovalFiled + overtimeReviewalFiled;
        }
        if (reviewer) {
          return overtimeReviewalFiled;
        }
        if (approver) {
          return overtimeApprovalFiled;
        }
        return 0;

      default:
        return 0;
    }
  };

  return {
    cosApprovalFiled,
    cosReviewalFiled,
    ctoApprovalFiled,
    ctoReviewalFiled,
    leaveApprovalFiled,
    leaveReviewalFiled,
    mlApprovalFiled,
    mlReviewalFiled,
    obApprovalFiled,
    obReviewalFiled,
    offsetApprovalFiled,
    offsetReviewalFiled,
    overtimeApprovalFiled,
    overtimeReviewalFiled,
    getFiledCount,
  };
};
