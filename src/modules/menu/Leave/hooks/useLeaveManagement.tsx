import { useQuery } from "@tanstack/react-query";
import { LeaveServices } from "../services";
import {
  IconBabyCarriage,
  IconBriefcase,
  IconCake,
  IconCalendarClock,
  IconClockOff,
  IconCreditCardOff,
  IconCurrencyDollar,
  IconFaceMask,
  IconGenderMale,
  IconGrave2,
  IconUrgent,
  IconVenus,
  IconWoman,
} from "@tabler/icons-react";

export const leaveTypes = [
  { name: "VACATION LEAVE", icon: <IconBriefcase style={{ color: "#559cda" }} />, code: "VL" },
  { name: "PERSONAL TIME OFF", icon: <IconClockOff style={{ color: "#559cda" }} />, code: "VL" },
  { name: "SICK LEAVE", icon: <IconFaceMask style={{ color: "#559cda" }} />, code: "SL" },
  { name: "SINGLE PARENT LEAVE", icon: <IconWoman style={{ color: "#559cda" }} />, code: "SPL" },
  { name: "BEREAVEMENT LEAVE", icon: <IconGrave2 style={{ color: "#559cda" }} />, code: "BL" },
  { name: "COMPENSATORY TIME OFF", icon: <IconCalendarClock style={{ color: "#559cda" }} />, code: "CTO" },
  { name: "LEAVE WITHOUT PAY", icon: <IconCreditCardOff style={{ color: "#559cda" }} />, code: "LWOP" },
  { name: "MATERNITY LEAVE", icon: <IconBabyCarriage style={{ color: "#559cda" }} />, code: "ML" },
  { name: "MAGNA CARTA", icon: <IconVenus style={{ color: "#559cda" }} />, code: "MC" },
  { name: "BIRTHDAY LEAVE", icon: <IconCake style={{ color: "#559cda" }} />, code: "BDL" },
  { name: "EMERGENCY LEAVE", icon: <IconUrgent style={{ color: "#559cda" }} />, code: "EL" },
  {
    name: "SSS ALLOCATION LEAVE",
    icon: (
      <p style={{ fontSize: "1.6rem", color: "#559cda", fontWeight: "600", width: "4rem", textAlign: "center" }}>SSS</p>
    ),
    code: "SAL",
  },
  { name: "SERVICE INCENTIVE LEAVE", icon: <IconCurrencyDollar style={{ color: "#559cda" }} />, code: "SIL" },
  { name: "PATERNITY LEAVE", icon: <IconGenderMale style={{ color: "#559cda" }} />, code: "PL" },
];

export default function useLeaveManagement() {
  const leaveParameters = useQuery({
    queryKey: ["leaveParamater"],
    queryFn: async () => {
      const response = await LeaveServices.getLeaveParameters();

      const mappedBalances: { id: number; name: string; icon: JSX.Element | undefined; code: string }[] =
        response.items.map((item) => {
          const selectedItem = leaveTypes.find((data) => data.name === item.name);

          return {
            id: item?.id!,
            name: item.name,
            icon: selectedItem?.icon,
            code: item.code,
          };
        });

      return mappedBalances;
    },
  });
  return { leaveParameters };
}
