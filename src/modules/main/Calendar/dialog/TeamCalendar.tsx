/**
 * @version    HRDotNet(v.2.0.0)
 * @author     Hersvin Fred De La Cruz Labastida
 */

//--- Node Modules
import { Stack, Skeleton, Text, Checkbox, Flex } from "@mantine/core";
//--- Shared
import { ModalProps } from "@shared/assets/types/Modal";
import FullCalendar from "@fullcalendar/react";
import dayGridPlugin from "@fullcalendar/daygrid";
import timeGridPlugin from "@fullcalendar/timegrid";
import interactionPlugin from "@fullcalendar/interaction";
import listPlugin from "@fullcalendar/list";
import { useEffect, useRef } from "react";
import "../index.css";
import { CalendarApi } from "@fullcalendar/core";
import renderEventContent from "../components/Event";
import { useCalendarStore } from "../store/store";
import dayjs from "dayjs";
import { Modal } from "@shared/components";
import { ResponsiveContainer } from "recharts";
import { useTeamStore } from "../store/team";
import { useTeamCalendar } from "../hooks/useFetching";
import TeamViewDetails from "./TeamDetails";

interface TeamCalendarI extends ModalProps {
  name?: string;
}

export default function TeamCalendar({ opened, onClose, name }: TeamCalendarI) {
  const { setType, teamMemberData } = useCalendarStore();
  const calendarRef = useRef<FullCalendar>(null);
  const api = calendarRef!.current?.getApi() as CalendarApi;
  const {
    date,
    teamMemberCalendar,
    isRestDayShow,
    isShiftShow,
    isOBShow,
    isOTShow,
    isMLShow,
    isLVShow,
    isHolidayShow,
    isCOSShow,
    isCTOShow,
  } = useTeamStore();
  const {
    setDate,
    setTeamMemberDataCalendar,
    setIsShiftShow,
    setIsRestDayShow,
    setIsOBShow,
    setIsOTShow,
    setIsMLShow,
    setIsLVShow,
    setIsHolidayShow,
    setIsCOSShow,
    setIsCTOShow,
  } = useTeamStore();
  // const [teamMember, setTeamMember] = useState<TeamMemberData>(TeamMemberDataValues);
  const filters = {
    RD: isRestDayShow,
    WS: isShiftShow,
    ML: isMLShow,
    LV: isLVShow,
    OT: isOTShow,
    OB: isOBShow,
    COS: isCOSShow,
    CTO: isCTOShow,
    HD: isHolidayShow,
    ETR: true,
  };
  const { data, isFetching, refetch } = useTeamCalendar(teamMemberCalendar.member.id, teamMemberCalendar, filters);

  useEffect(() => {
    setTeamMemberDataCalendar(teamMemberData);
  }, [teamMemberData]);

  const handleViewChange = () => {
    if (api) {
      setType(api.view.type);
      const currentDate = api.getDate();
      const date = dayjs(currentDate).format("YYYYMMDD");
      handleDateChange(date);
    }
  };

  const handleDateChange = (newDate: string) => {
    setTeamMemberDataCalendar({ ...teamMemberData, date: newDate });
    refetch();
  };

  const { dialog, setDialog } = useTeamStore();

  const handleDateClick = (arg: { dateStr: string }) => {
    setDate(arg.dateStr);
    setDialog(true);
  };

  return (
    <Modal opened={opened} onClose={onClose} header={`${name}`} size="xl" onLoading={refetch}>
      <Stack className="w-full h-[75vh] flex flex-col lg:flex-row" pos="relative">
        <Stack className="mb-4 w-[80%] h-full rounded-lg select-none">
          <Skeleton visible={false} className="w-full h-full">
            <ResponsiveContainer height="90%">
              <FullCalendar
                lazyFetching={isFetching}
                ref={calendarRef}
                plugins={[dayGridPlugin, timeGridPlugin, interactionPlugin, listPlugin]}
                headerToolbar={{
                  left: "today, prev,next",
                  center: `title`,
                  right: "dayGridMonth,timeGridDay,listWeek",
                }}
                themeSystem="bootstrap5"
                datesSet={handleViewChange}
                dayHeaderFormat={{ weekday: "long" }}
                events={data && data}
                eventContent={renderEventContent}
                dayHeaderClassNames="custom-header"
                allDayClassNames="custom-all-day"
                eventClassNames="custom-event"
                initialView="dayGridMonth"
                dayMaxEvents={true}
                dateClick={handleDateClick}
              />
            </ResponsiveContainer>
          </Skeleton>
        </Stack>
        <Stack className="w-full h-auto lg:w-1/5 rounded-lg select-none bg-white p-4">
          <Text fz={20} c={"#6d6d6d"} fw={700}>
            Filters
          </Text>
          <Flex className="w-full flex flex-col  justify-evenly gap-5">
            <Checkbox
              defaultChecked
              classNames={{ label: "text-[#6D6D6D] font-semibold" }}
              label="Work Schedule"
              color="#F2E127"
              checked={isShiftShow}
              onChange={(e) => setIsShiftShow(e.currentTarget.checked)}
            />
            <Checkbox
              defaultChecked
              classNames={{ label: "text-[#6D6D6D] font-semibold" }}
              label="Logs"
              color="#559CDA"
              checked={isShiftShow}
              onChange={(e) => setIsShiftShow(e.currentTarget.checked)}
            />
            <Checkbox
              defaultChecked
              classNames={{ label: "text-[#6D6D6D] font-semibold" }}
              label="Missing Logs"
              color="#FF4B34"
              checked={isMLShow}
              onChange={(e) => setIsMLShow(e.currentTarget.checked)}
            />
            <Checkbox
              defaultChecked
              classNames={{ label: "text-[#6D6D6D] font-semibold" }}
              label="Leave"
              color="#FE7FC9"
              checked={isLVShow}
              onChange={(e) => setIsLVShow(e.currentTarget.checked)}
            />
            <Checkbox
              defaultChecked
              classNames={{ label: "text-[#6D6D6D] font-semibold" }}
              label="CTO"
              color="#7B5446"
              checked={isCTOShow}
              onChange={(e) => setIsCTOShow(e.currentTarget.checked)}
            />
            <Checkbox
              defaultChecked
              classNames={{ label: "text-[#6D6D6D] font-semibold" }}
              label="Official Business"
              color="#B57EDC"
              checked={isOBShow}
              onChange={(e) => setIsOBShow(e.currentTarget.checked)}
            />
            <Checkbox
              defaultChecked
              classNames={{ label: "text-[#6D6D6D] font-semibold" }}
              label="COS"
              color="#FFA11F"
              checked={isCOSShow}
              onChange={(e) => setIsCOSShow(e.currentTarget.checked)}
            />
            <Checkbox
              defaultChecked
              classNames={{ label: "text-[#6D6D6D] font-semibold" }}
              label="Overtime"
              color="#559CDA"
              checked={isOTShow}
              onChange={(e) => setIsOTShow(e.currentTarget.checked)}
            />
            <Checkbox
              defaultChecked
              classNames={{ label: "text-[#6D6D6D] font-semibold" }}
              label="Rest Day"
              color="#A3A3A3"
              checked={isRestDayShow}
              onChange={(e) => setIsRestDayShow(e.currentTarget.checked)}
            />
            <Checkbox
              defaultChecked
              classNames={{ label: "text-[#6d6d6d] font-semibold" }}
              label="Holiday"
              color="#FFC4C4"
              checked={isHolidayShow}
              onChange={(e) => setIsHolidayShow(e.currentTarget.checked)}
            />
          </Flex>
        </Stack>
      </Stack>

      <TeamViewDetails opened={dialog} onClose={() => setDialog(false)} date={date} />
    </Modal>
  );
}
