import useLeaveManagement from "@/modules/menu/Leave/hooks/useLeaveManagement";
import { LeaveServices } from "@/modules/menu/Leave/services";
import useLeaveStore from "@/modules/menu/Leave/store/LeaveStore";
import { Carousel } from "@mantine/carousel";
import { Flex, Stack, Text, Tooltip } from "@mantine/core";
import { useNewRequestLeaveForm } from "@shared/hooks/useForm/LV";
import { toTitleCase } from "@shared/utils/sharedUtils";
import { useQuery } from "@tanstack/react-query";
import React from "react";
import classes from "@shared/assets/styles/carousel.module.css";

type NewFormValues = ReturnType<typeof useNewRequestLeaveForm>;

interface LeaveTypeCarouselProps {
  newForm?: NewFormValues;
  name?: string;
}

export default function LeaveTypeCarousel({ newForm, name }: LeaveTypeCarouselProps) {
  const { leaveParameters } = useLeaveManagement();
  const { setLeaveParameter, leaveParameter } = useLeaveStore();

  const leaveBalances = useQuery({
    queryKey: ["leaveBalances"],
    queryFn: async () => {
      const result = await LeaveServices.getLeaveBalances();

      const mappedBalances = result.leaveBalances.map((item) => {
        return {
          id: item.id,
          value: item.balance,
          name: item.name,
          icon: item.name,
        };
      });

      return mappedBalances;
    },
  });

  return (
    <Stack className="w-full h-auto p-0">
      <Text className="font-medium text-[#6d6d6d]">Select Available Leave Type</Text>
      <Carousel slideSize={{ base: "70%", xs: "50%", sm: "33.333%", md: "20%" }} slideGap="lg" classNames={classes}>
        {leaveParameters.data
          ?.filter((item) => {
            if (item.code === "CTO") return false;

            if (item.id === 7) return true;

            const selectedItem = leaveBalances.data?.find((data) => data.id === item.id);

            return selectedItem && selectedItem.value > 0;
          })
          .sort((a, b) => a.id - b.id)
          .map((item) => {
            const selectedItem = leaveBalances.data?.find((data) => data.id === item.id);

            return (
              <Tooltip key={item.id} label={item.name}>
                <Carousel.Slide
                  key={item.id}
                  onClick={() => {
                    newForm?.setValues({
                      LeaveParameter: {
                        Name: item.name,
                        Code: item.code,
                        Id: item.id,
                      },
                    });
                    setLeaveParameter({
                      name: item.name,
                      id: selectedItem?.id ?? item.id,
                      code: item.code,
                    });

                    newForm?.clearFieldError(["LeaveParameter"]);
                  }}>
                  <Stack
                    className={`gap-[1px] ${
                      item.name === (leaveParameter.name === "" ? name : leaveParameter.name)
                        ? "selected"
                        : "unselected"
                    }`}>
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
                              React.cloneElement(item.icon, {
                                style: {
                                  color:
                                    item.name === (leaveParameter.name === "" ? name : leaveParameter.name)
                                      ? "white"
                                      : "#559cda",
                                },
                                size: 45,
                                stroke: 1.5,
                              })}
                          </>
                        )}
                      </div>

                      <Text
                        className="font-semibold text-[32px]"
                        c={
                          item.name === (leaveParameter.name === "" ? name : leaveParameter.name) ? "white" : "#559cda"
                        }>
                        {item.id !== 7 ? (selectedItem?.value ?? 0) : null}
                      </Text>
                    </Flex>

                    <Text
                      className={`font-semibold text-[10px] transition-opacity duration-300  ${
                        item.name === (leaveParameter.name === "" ? name : leaveParameter.name)
                          ? "opacity-100 text-white"
                          : "text-[#559cda]"
                      }`}>
                      {toTitleCase(item.name)}
                    </Text>
                  </Stack>
                </Carousel.Slide>
              </Tooltip>
            );
          })}
      </Carousel>
    </Stack>
  );
}
