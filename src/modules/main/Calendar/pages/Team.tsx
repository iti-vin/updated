import { ActionIcon, Avatar, Button, Card, Flex, Image, ScrollArea, Skeleton, Stack, Text } from "@mantine/core";
import {
  IconCaretDownFilled,
  IconCircleCheckFilled,
  IconCircleXFilled,
  IconLayoutGrid,
  IconList,
  IconSearch,
} from "@tabler/icons-react";
import { useEffect, useState } from "react";
import TeamCalendar from "../dialog/TeamCalendar";
import { useCalendarStore } from "../store/store";
import { DateTimeUtils } from "@shared/utils/DateTimeUtils";
import "../index.css";
import DrawerFilter from "../components/DrawerFilter";
import { Select, TextInput } from "@shared/components";
import dayjs from "dayjs";
import { useQuery } from "@tanstack/react-query";
import { TeamCalendarResponse, TeamMemberData } from "../assets/types";
import apiService from "@/services/http";
import Loading from "@shared/ui/display/LoadingOverlay";
import { upperCaseToCapitalize } from "@shared/hooks/useFormatText";
import { DatePickerInput } from "@mantine/dates";

interface Team {
  name: string;
  position: string;
  active: boolean;
  image: string;
}

export default function Team() {
  const { dialog, setDialog, teamMemberData, setTeamMemberData } = useCalendarStore();
  const [isList, setIsList] = useState<boolean>(true);

  const [key, setKey] = useState("Name");
  const [dateToday, setDateToday] = useState<string | Date>(new Date());
  const [searchValue, setSearchValue] = useState<string | null>(null);
  const [debouncedValue, setDebouncedValue] = useState<string | null>(null);

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedValue(searchValue);
    }, 500);

    return () => clearTimeout(handler);
  }, [searchValue]);

  const { data: teamMembers, isLoading } = useQuery({
    queryKey: ["teamCalendar", dayjs(dateToday).format("YYYYMMDD"), debouncedValue!],
    queryFn: async () => {
      const date = dayjs(dateToday).format("YYYYMMDD");
      const params = { Date: date, Name: debouncedValue };
      const cleanedValues = Object.fromEntries(Object.entries(params).filter(([_, value]) => value !== null));
      const response = await apiService.get<TeamCalendarResponse>("/calendar/my-team/members", {
        params: cleanedValues,
      });
      return response.items;
    },
  });

  const onHandleOpen = (data: TeamMemberData) => {
    setDialog("TeamCalendar");
    setTeamMemberData(data);
  };

  return (
    <Stack className="h-full w-full overflow-hidden gap-2 p-8 bg-white rounded-md">
      <Flex className="justify-between h-[15%] md:h-[5%] flex flex-col md:flex-row items-center">
        <Text className="text-lg lg:text-2xl font-bold text-[#6d6d6d]">
          {DateTimeUtils.getIsoDateFullWord(dateToday!.toString())}
        </Text>

        <form>
          <Flex className="gap-2" align="center">
            <Flex direction={{ base: "row", md: "row" }} align="center" justify="end" gap={5}>
              {/* <Text size="sm">Search By:</Text> */}
              <Select
                variant="outline"
                size="md"
                radius={8}
                value={key}
                onChange={(val) => setKey(val!)}
                w={150}
                data={["Date", "Name"]}
                rightSection={<IconCaretDownFilled size={18} color="#a8a8a8" />}
                styles={{
                  input: {
                    backgroundColor: "white",
                    border: "1px solid #a8a8a8",
                    color: "#a8a8a8",
                    fontSize: 14,
                  },
                }}
              />
              {key === "Name" ? (
                <TextInput
                  placeholder="Search...."
                  radius={8}
                  w={200}
                  value={searchValue!}
                  onChange={(e) => setSearchValue(e.currentTarget.value)}
                  leftSection={<IconSearch size={18} color="#6d6d6d" />}
                  classNames={{ input: "poppins text-[#6d6d6d]" }}
                  styles={{
                    input: { backgroundColor: "white", border: "1px solid #a8a8a8", color: "#6d6d6d", fontSize: 14 },
                  }}
                />
              ) : (
                <DatePickerInput
                  placeholder="Select Date"
                  w={200}
                  size="md"
                  value={dateToday}
                  radius={8}
                  onChange={(date) => setDateToday(date!)}
                  classNames={{ input: "poppins text-[#a8a8a8]" }}
                  styles={{ input: { backgroundColor: "white", border: "1px solid #a8a8a8", fontSize: 14 } }}
                />
              )}
            </Flex>
            <Flex className="gap-2 bg-[#EBF6FA] p-1 rounded-md">
              <ActionIcon
                variant={isList ? "filled" : "transparent"}
                color="white"
                size="lg"
                className="rounded-md hover:bg-white"
                onClick={() => setIsList(true)}>
                <IconLayoutGrid style={{ width: "70%", height: "70%" }} stroke={2} color="#7E7E7E" />
              </ActionIcon>
              <ActionIcon
                variant={isList ? "transparent" : "filled"}
                color="white"
                size="lg"
                className="rounded-md hover:bg-white"
                onClick={() => setIsList(false)}>
                <IconList style={{ width: "70%", height: "70%" }} stroke={2} color="#7E7E7E" />
              </ActionIcon>
            </Flex>
          </Flex>
        </form>
      </Flex>
      <ScrollArea className="h-[85%] md:h-[95%] w-full" pos="relative">
        <Loading visible={isLoading} />
        {isList ? (
          <Skeleton visible={isLoading} className="w-full h-full">
            <Stack className="h-[85%] md:h-[95%] w-full grid grid-cols-1 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 place-items-center gap-7">
              {teamMembers?.map((player, index) => (
                <Card
                  key={index}
                  radius="md"
                  className="w-full h-[350px] md:h-[300px] lg:w-[220px] 2xl:w-[250px] cursor-pointer shadow-md shadow-slate-400 hover:scale-105 bg-[#fafafa] hover:bg-slate-200"
                  onClick={() =>
                    onHandleOpen({
                      date: dayjs(dateToday).format("YYYYMMDD"),
                      member: {
                        id: player.id,
                        code: player.code,
                        name: player.name,
                        companyId: player.companyId,
                        branchId: player.branchId,
                        departmentId: player.departmentId,
                      },
                    })
                  }>
                  <Flex className="w-full h-full flex flex-col justify-between">
                    <Flex className="h-full w-full px-4">
                      {player.photo ? (
                        <Image src={player.photo} alt={player.name} height={160} width={160} fit="cover" radius="md" />
                      ) : (
                        <div className="h-full w-full bg-gray-300 flex items-center justify-center rounded-full">
                          <Avatar style={{ width: "100%", height: "100%" }} className="rounded-full" color="gray" />
                        </div>
                      )}
                    </Flex>
                    <Flex className="flex flex-col">
                      <Text
                        fw={500}
                        mt="md"
                        className="text-center truncate"
                        children={upperCaseToCapitalize(player.name)}
                      />
                      <Text
                        size="sm"
                        color="dimmed"
                        className="text-center truncate"
                        w="100%"
                        children={upperCaseToCapitalize(player.position.name)}
                      />
                      <Flex className="items-center justify-center gap-4 mt-2">
                        {player.isPresent ? <IconCircleCheckFilled color="green" /> : <IconCircleXFilled color="red" />}
                        <Text
                          size="sm"
                          color={player.isPresent ? "green" : "red"}
                          className="text-center"
                          children={player.isPresent ? "In Office" : "Out of the Office"}
                        />
                      </Flex>
                    </Flex>
                  </Flex>
                </Card>
              ))}
            </Stack>
          </Skeleton>
        ) : (
          <Skeleton visible={isLoading} className="w-full h-full">
            <Stack className="h-[85%] md:h-[95%] w-full flex flex-col py-4 px-1" pos="relative">
              {teamMembers?.map((player, index) => (
                <Flex
                  key={index}
                  className="w-full h-auto cursor-pointer shadow-md shadow-slate-400  bg-[#fafafa] px-4 rounded-md hover:bg-slate-200">
                  <Flex className="flex flex-row w-full justify-between p-2">
                    <Flex className="w-full h-full items-center">
                      {player.photo ? <Avatar src={player.photo} alt="it's me" /> : <Avatar radius="xl" />}
                      <Flex className="flex flex-col">
                        <Text size="sm" fw={500} className="truncate" children={upperCaseToCapitalize(player.name)} />
                        <Text
                          size="xs"
                          c="dimmed"
                          className="truncate"
                          children={upperCaseToCapitalize(player.position.name)}
                        />
                      </Flex>
                    </Flex>
                    <Flex className="w-full h-full items-center gap-4">
                      {player.isPresent ? <IconCircleCheckFilled color="green" /> : <IconCircleXFilled color="red" />}
                      <Text
                        size="sm"
                        color={player.isPresent ? "green" : "red"}
                        className="text-center"
                        children={player.isPresent ? "In Office" : "Out of the Office"}
                      />
                    </Flex>
                    <Flex className="w-full h-full justify-end items-center">
                      <Button
                        className="rounded-2xl bg-white hover:bg-white hover:scale-105 text-[#6d6d6d] hover:text-[#6d6d6d] shadow-md shadow-slate-300"
                        size="xs"
                        children="View Schedule"
                        onClick={() =>
                          onHandleOpen({
                            date: dayjs(dateToday).format("YYYYMMDD"),
                            member: {
                              id: player.id,
                              code: player.code,
                              name: player.name,
                              companyId: player.companyId,
                              branchId: player.branchId,
                              departmentId: player.departmentId,
                            },
                          })
                        }
                      />
                    </Flex>
                  </Flex>
                </Flex>
              ))}
            </Stack>
          </Skeleton>
        )}
      </ScrollArea>

      {/* <Pagination currentPage={1} pageSize={15} recordsLength={10} total={5} time="0.340" /> */}

      {teamMemberData && (
        <TeamCalendar
          opened={dialog === "TeamCalendar"}
          onClose={() => setDialog("")}
          buttonClose={() => setDialog("")}
          name={upperCaseToCapitalize(teamMemberData.member.name)}
        />
      )}

      <DrawerFilter />
    </Stack>
  );
}
