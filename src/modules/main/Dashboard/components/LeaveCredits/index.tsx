import { Flex, Stack, Text } from "@mantine/core";
import { useDashboardBalanceQuery } from "../../hooks/query";
import { LeaveBalanceCard } from "../ui/LeaveBalanceCard";
import { ModalNames } from "@shared/assets/enums/Modal";
import { useDashboardStore } from "../../store";
import { IconBriefcase, IconCalendarClock, IconFaceMask } from "@tabler/icons-react";
import useLeaveStore from "@/modules/menu/Leave/store/LeaveStore";
import { useQuery } from "@tanstack/react-query";
import { CTOServices } from "@/modules/menu/CompensatoryTimeOff/services/api";
import { handleTotalCreditsBalance } from "@/modules/menu/CompensatoryTimeOff/utils/totalCreditsBalance";
import { toTitleCase } from "@shared/utils/sharedUtils";
import { title } from "shared/assets/data/title.json";

export enum CreditName {
  VacationLeave = "VACATION LEAVE",
  PTO = "PERSONAL TIME OFF",
  SickLeave = "SICK LEAVE",
  CTO = "COMPENSATORY TIME OFF",
}

export function LeaveCredits() {
  const store = useDashboardStore();
  const { data } = useDashboardBalanceQuery();
  const { setLeaveParameter } = useLeaveStore();

  const vacationLeaveData = data?.leaveBalances?.find(
    (item) => item.name === CreditName.VacationLeave || CreditName.PTO
  );
  const sickLeaveData = data?.leaveBalances?.find((item) => item.name === CreditName.SickLeave);
  const ctoData = data?.leaveBalances?.find((item) => item.name === CreditName.CTO);

  const vacationLeaveBalance = vacationLeaveData?.balance || 0;
  const sickLeaveBalance = sickLeaveData?.balance || 0;

  const { data: CTOCreditsTotal } = useQuery({
    queryKey: ["all_cto_credits"],
    queryFn: async () => {
      const result = await CTOServices.getCTOCredits({ SortyBy: "dateExpiry", Page: 0 });

      return result;
    },
  });

  const ctoBalance = handleTotalCreditsBalance(CTOCreditsTotal!);

  return (
    <Stack className="bg-[var(--clean-white)] gap-[10px] p-[10px] w-full">
      <Text className="text-[var(--dark-gray)] font-semibold text-lg" children="Leave Credits" />

      <Flex className="items-center gap-[19px] w-full">
        <Stack className={`w-full ${vacationLeaveBalance > 0 ? "cursor-pointer" : ""}`}>
          <LeaveBalanceCard
            icon={<IconBriefcase color="var(--white)" size={46} />}
            label={toTitleCase(vacationLeaveData?.name ?? "")}
            value={vacationLeaveBalance}
            onClick={() => {
              if (vacationLeaveBalance <= 0) return;
              store.setOpenDialog(ModalNames.NewLeave);
              setLeaveParameter({
                name: CreditName.PTO,
                id: vacationLeaveData?.id || 0,
                code: "VL",
              });
            }}
          />
        </Stack>

        <Stack className={`w-full ${sickLeaveBalance > 0 ? "cursor-pointer" : ""}`}>
          <LeaveBalanceCard
            icon={<IconFaceMask color="var(--white)" size={46} />}
            label={toTitleCase(sickLeaveData?.name ?? title.sickLeave.label)}
            value={sickLeaveBalance}
            onClick={() => {
              if (sickLeaveBalance <= 0) return;
              store.setOpenDialog(ModalNames.NewLeave);
              setLeaveParameter({
                name: sickLeaveData?.name || "",
                id: sickLeaveData?.id || 0,
                code: "SL",
              });
            }}
          />
        </Stack>

        <Stack className={`w-full ${Number(ctoBalance) > 0 ? "cursor-pointer" : ""}`}>
          <LeaveBalanceCard
            icon={<IconCalendarClock color="var(--white)" size={46} />}
            label={toTitleCase(ctoData?.name ?? title.cto.label)}
            value={Number(ctoBalance.toFixed(2))}
            onClick={() => {
              if (Number(ctoBalance.toFixed(2)) <= 0) return;
              store.setOpenDialog(ModalNames.NewCTO);
            }}
          />
        </Stack>
      </Flex>
    </Stack>
  );
}
