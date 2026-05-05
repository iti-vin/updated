import { useQuery } from "@tanstack/react-query";
import { AccountSettingServices } from "../service/api";

export default function useAccountSettingQuery() {
  const { data: profileData, ...profileQuery } = useQuery({
    queryKey: ["profile"],
    queryFn: () => AccountSettingServices.getEmployeeProfile(),
  });

  return {
    profileQuery,
    profileData,
  };
}
