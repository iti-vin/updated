import { Tab, TabName } from "@shared/assets/types/Global";
import { useAuthGlobalStore } from "@shared/store/auth";

interface UserPermission {
  isReviewer?: boolean;
  isApprover?: boolean;
  userGroup?: string;
}

export enum UserGroup {
  HROfficer = "2",
  HRAssistant = "8",
  SuperUser = "10",
}

const FILLINGS_ALLOWED_GROUP_IDS: UserGroup[] = [UserGroup.HROfficer, UserGroup.HRAssistant, UserGroup.SuperUser];

interface Props {
  tabs: Tab[];
  permissions?: UserPermission | undefined;
}

export const useFilteredTabs = ({ tabs, permissions }: Props): Tab[] => {
  const { jwt } = useAuthGlobalStore();
  if (!jwt) return [];
  const { isReviewer = jwt?.CanReview, isApprover = jwt?.CanApprove, userGroup = jwt?.UserGroupId } = permissions ?? {};

  return tabs.filter((tab) => {
    switch (tab.path) {
      case TabName.REQUEST:
        return true;

      case TabName.REVIEWAL:
        if (!isReviewer) return false;

        if (FILLINGS_ALLOWED_GROUP_IDS.includes(userGroup as UserGroup) && isApprover && isReviewer) {
          return false;
        }

        return true;
      case TabName.APPROVAL:
        return Boolean(isApprover);

      case TabName.FILLINGS:
        return FILLINGS_ALLOWED_GROUP_IDS.includes(userGroup as UserGroup);

      default:
        return true;
    }
  });
};
