import { createContext, FunctionComponent, PropsWithChildren, useContext, useMemo } from "react";
import {
  getAllTabsCompleteness,
  getOverallCompleteness,
  getProfileTabsCompleteness,
  getRecordTabsCompleteness,
  getTabCompleteness,
  TabCompleteness,
} from "./utils";
import { EMProfileByIdResponse } from "./models/response/emProfileById.types";

interface ProfileCompletenessContextValue {
  profileTabs: TabCompleteness[];
  recordTabs: TabCompleteness[];
  allTabs: TabCompleteness[];
  overallPercentage: number;
  getTab(tabKey: string): TabCompleteness | undefined;
}

const ProfileCompletenessContext = createContext<ProfileCompletenessContextValue | null>(null);

interface Props extends PropsWithChildren {
  data: EMProfileByIdResponse;
}

export const ProfileCompletenessProvider: FunctionComponent<Props> = ({ data, children }) => {
  const value = useMemo<ProfileCompletenessContextValue>(() => {
    const profileTabs = getProfileTabsCompleteness(data);
    const recordTabs = getRecordTabsCompleteness(data);
    const allTabs = getAllTabsCompleteness(data);
    const overallPercentage = getOverallCompleteness(data);

    return {
      profileTabs,
      recordTabs,
      allTabs,
      overallPercentage,
      getTab: (key) => getTabCompleteness(data, key),
    };
  }, [data]);

  return <ProfileCompletenessContext.Provider value={value}>{children}</ProfileCompletenessContext.Provider>;
};

export function useProfileCompleteness(): ProfileCompletenessContextValue {
  const ctx = useContext(ProfileCompletenessContext);
  if (!ctx) {
    throw new Error("useProfileCompleteness must be used inside <ProfileCompletenessProvider>");
  }
  return ctx;
}

export function useTabCompleteness(tabKey: string): TabCompleteness | undefined {
  const { getTab } = useProfileCompleteness();
  return useMemo(() => getTab(tabKey), [getTab, tabKey]);
}
