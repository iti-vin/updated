import React, { useEffect, useMemo, useState } from "react";
import { Flex, ScrollArea, Stack, Text } from "@mantine/core";
import LeaveType from "../components/Table/ledger";
import { useLeaveBalances } from "../hooks/useFilings";
import useLeaveStore from "../store/LeaveStore";
import { leaveTypes } from "../hooks/useLeaveManagement";
import { useMediaQuery } from "@mantine/hooks";
import { useLeaveParameters } from "@shared/api/lookups";

export default function Ledger() {
  const useIsMobile = () => useMediaQuery("(max-width: 768px)");
  const useCodeName = () => useMediaQuery("(max-width: 1230px)");
  const isMobile = useIsMobile();
  const isCodeName = useCodeName();
  const { data } = useLeaveBalances();
  const { setAvailableCredits } = useLeaveStore();

  const [selectedLeave, setSelectedLeave] = useState({
    id: 1,
    name: "PERSONAL TIME OFF",
    credits: 0,
  });

  const leaveBalanceMap = useMemo(() => {
    return new Map(data?.map((item) => [item.name, item]) ?? []);
  }, [data]);

  const { data: leaveParameters } = useLeaveParameters();

  const onHandleSelect = (leave: typeof selectedLeave) => {
    setSelectedLeave(leave);
    setAvailableCredits(leave.credits);
  };

  useEffect(() => {
    if (!leaveTypes?.length) return;

    const defaultLeave = leaveParameters?.items?.find((item) => item.id === selectedLeave.id);

    if (!defaultLeave) return;

    const balanceItem = leaveBalanceMap.get(defaultLeave.name);

    setSelectedLeave((prev) => ({
      ...prev,
      id: defaultLeave.id,
      credits: balanceItem?.value ?? 0,
    }));
  }, [leaveTypes, leaveBalanceMap, selectedLeave]);

  useEffect(() => {
    if (data && data.length > 0) {
      setSelectedLeave((prev) => ({
        ...prev,
        id: data[0]?.id ?? 0,
        name: data[0]?.name ?? "",
        credits: data[0]?.value ?? 0,
      }));
    }
  }, [data]);

  return (
    <Stack h="100%" w="100%">
      <Flex
        direction={{ base: "column", sm: "row" }}
        justify={{ base: "center", sm: "space-between" }}
        align={{ base: "center", sm: "space-between" }}
        className="w-full">
        <Text className="text-xl font-semibold text-[#6d6d6d]" fz={22} children="Leave Ledger" />
      </Flex>
      <div className="h-[95%] w-full flex flex-col sm:flex-row gap-6">
        {/* Desktop Ledger */}
        <Stack className="hidden sm:flex w-4/6" h="100%" pos="relative" gap={0}>
          <LeaveType id={selectedLeave.id} />
        </Stack>

        {/* Leave Cards */}
        <ScrollArea className="flex-1">
          {isMobile && (
            <Text fz="lg" fw={600} c="#559CDA" mb="md">
              Leave Ledger
            </Text>
          )}

          <Stack gap="md">
            {leaveTypes.map((leave) => {
              const item = leaveBalanceMap.get(leave.name);
              if (!item) return null;

              const isSelected = leave.name === selectedLeave.name;

              return (
                <div
                  key={leave.name}
                  className={`cursor-pointer border flex flex-col items-end justify-center  rounded-lg ${isSelected ? "bg-[#559CDA]" : ""}`}
                  onClick={() =>
                    onHandleSelect({
                      id: item.id,
                      name: leave.name,
                      credits: item.value,
                    })
                  }>
                  <div className="flex justify-evenly items-center sm:gap-6 w-full p-4">
                    <Stack className="w-4/12">
                      <Text fz={30} c={isSelected ? "white" : "#559CDA"}>
                        {item.value <= 0 ? (leave.name === "LEAVE WITHOUT PAY" ? null : 0) : item.value}
                      </Text>
                    </Stack>

                    <Stack className="w-4/12">
                      {!isMobile && (
                        <Text className="text-center break-words" c={isSelected ? "white" : "#767F8C"}>
                          {isCodeName ? leave.code : leave.name}
                        </Text>
                      )}
                    </Stack>

                    <Stack className="w-4/12">
                      <div className="flex rounded-full justify-end">
                        {React.cloneElement(leave.icon, {
                          style: {
                            ...leave.icon.props.style,
                            color: isSelected ? "white" : "#559cda",
                          },
                          size: 40,
                          color: isSelected ? "white" : "#559CDA",
                        })}
                      </div>
                    </Stack>
                  </div>
                </div>
              );
            })}
          </Stack>
        </ScrollArea>
      </div>
    </Stack>
  );
}
