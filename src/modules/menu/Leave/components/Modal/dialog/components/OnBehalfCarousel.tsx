import useLeaveManagement from "@/modules/menu/Leave/hooks/useLeaveManagement";
import { LeaveServices } from "@/modules/menu/Leave/services";
import useLeaveStore from "@/modules/menu/Leave/store/LeaveStore";
import { Carousel } from "@mantine/carousel";
import { Flex, Stack, Text, Tooltip } from "@mantine/core";
import { useOnBehalfLeaveForm } from "@shared/hooks/useForm/LV";
import { toTitleCase } from "@shared/utils/sharedUtils";
import { IconQuestionMark } from "@tabler/icons-react";
import { useQuery } from "@tanstack/react-query";
import React from "react";
import classes from "@shared/assets/styles/carousel.module.css";

type OnBehalfValues = ReturnType<typeof useOnBehalfLeaveForm>;

interface LeaveTypeCarouselProps {
  id: number;
  onBehalf?: OnBehalfValues;
}

export default function LeaveTypeOnBehalf({ id, onBehalf }: LeaveTypeCarouselProps) {
  const { leaveParameters } = useLeaveManagement();
  const { setLeaveParameter, leaveParameter } = useLeaveStore();

  const { data, isFetching } = useQuery({
    queryKey: ["leaveBalances_hr", id],
    queryFn: async () => {
      const result = await LeaveServices.getLeaveBalancesById(id);

      return result;
    },
    enabled: Number.isInteger(id) && id > 0,
  });

  return (
    <Stack className="w-full h-auto p-0">
      <Text className="font-medium text-[var(--dark-gray)]">Select Available Leave Type</Text>
      <Carousel slideSize={{ base: "70%", xs: "50%", sm: "33.333%", md: "20%" }} slideGap="lg" classNames={classes}>
        {leaveParameters.data
          ?.filter((item) => item.code !== "CTO")
          .sort((a, b) => a.id - b.id)
          .map((item) => {
            const selectedItem = data!.leaveBalances.find((data) => data.name === item.name);

            if (selectedItem) {
              return (
                <Tooltip key={item.id} label={item.name}>
                  <Carousel.Slide
                    key={item.id}
                    onClick={() => {
                      onBehalf?.setValues({ LeaveParameter: { Name: item.name, Code: item.code, Id: item.id } });
                      setLeaveParameter({ name: item.name, id: selectedItem.id, code: item.code });

                      onBehalf?.clearFieldError(["LeaveParameter"]);
                    }}>
                    <Stack className={`gap-[1px] ${item.name === leaveParameter.name ? "selected" : "unselected"}`}>
                      <Flex className="w-full flex flex-row px-2 justify-center items-center gap-3">
                        <div className="w-[49px] h-[48px] flex items-center justify-center">
                          {item.name === "SSS ALLOCATION LEAVE" ? (
                            <div
                              className={`text-2xl text-[#559cda] ${item.name === (leaveParameter.name === "" ? name : leaveParameter.name) ? "text-white" : "text-[#559cda] "} `}
                              style={{ fontWeight: 800 }}>
                              SSS
                            </div>
                          ) : (
                            <>
                              {item.icon &&
                                React.cloneElement(item.icon ?? <IconQuestionMark />, {
                                  style: { color: item.name === leaveParameter.name! ? "white" : "#559cda" },
                                  size: 45,
                                  stroke: 1.5,
                                  color: item.name === leaveParameter.name ? "white" : "#559cda",
                                })}
                            </>
                          )}
                        </div>

                        <Text
                          className="font-semibold text-[32px]"
                          c={isFetching ? "gray" : item.name === leaveParameter.name ? "white" : "#559cda"}>
                          {isFetching ? 0 : item.id !== 7 ? (selectedItem?.balance ?? 0) : null}
                        </Text>
                      </Flex>

                      <Text
                        className={`font-semibold text-[10px] transition-opacity duration-300  ${
                          item.name === leaveParameter.name ? "opacity-100 text-white" : "text-[#559cda]"
                        }`}>
                        {toTitleCase(item.name)}
                      </Text>
                    </Stack>
                  </Carousel.Slide>
                </Tooltip>
              );
            } else return null;
          })}
      </Carousel>
    </Stack>
  );
}
