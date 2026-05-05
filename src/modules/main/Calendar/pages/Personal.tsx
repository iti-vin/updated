/**
 * @version    HRDotNet(v.2.0.0)
 * @author     Hersvin Fred De La Cruz Labastida
 */

import { Box, Checkbox, Flex, Skeleton, Stack, Text } from "@mantine/core";
import { ResponsiveContainer } from "recharts";
import FullCalendar from "@fullcalendar/react";
import dayGridPlugin from "@fullcalendar/daygrid";
import timeGridPlugin from "@fullcalendar/timegrid";
import interactionPlugin from "@fullcalendar/interaction";
import listPlugin from "@fullcalendar/list";
import { useEffect, useRef, useState } from "react";
import "../index.css";
import { CalendarApi } from "@fullcalendar/core";
import renderEventContent from "../components/Event";
import { useCalendarStore } from "../store/store";
import dayjs from "dayjs";
import RequestDetails from "../dialog/RequestDetails";
import PersonalDetails from "../dialog/PersonalDetails";
import Loading from "@shared/ui/display/LoadingOverlay";
import { usePersonalStore } from "../store/personal";
import { useFetchPersonalCalendar } from "../hooks/usePersonalCalendar";
import MonthYear from "../dialog/MonthYear";
import { DatePicker, getStartOfWeek, MonthPicker } from "@mantine/dates";

export default function Personal() {
  const calendarRef = useRef<FullCalendar>(null);
  const api = calendarRef!.current?.getApi() as CalendarApi;
  const { setType, date, loading, dialog, setDialog } = useCalendarStore();
  const { isLVShow, isOTShow, isOBShow, isCOSShow, isCTOShow, isMLShow, isHolidayShow } = usePersonalStore();
  const { setIsOBShow, setIsOTShow, setIsLVShow, setIsCTOShow, setIsCOSShow, setIsMLShow, setIsHolidayShow } =
    usePersonalStore();

  const { calendarEvents, fetchCalendar } = useFetchPersonalCalendar();

  useEffect(() => {
    fetchCalendar(date);
  }, [fetchCalendar, date]);

  const handleViewChange = () => {
    if (api) {
      setType(api.view.type);
      const currentDate = api.getDate();
      const date = dayjs(currentDate).format("YYYYMMDD");
      handleDateChange(date);
      closePopover();
    }
  };

  const handleDateChange = (newDate: string) => {
    fetchCalendar(newDate);
  };

  const [selectedDate, setSelectedDate] = useState<string>("");

  const handleDateClick = (arg: { dateStr: string }) => {
    setSelectedDate(arg.dateStr);
    setDialog("DateDetails");
  };

  const calendarApi = calendarRef.current?.getApi();
  const currentView = calendarApi?.view.type;
  const dateToday = calendarApi?.getDate();

  const handleChange = (date: string) => {
    if (!calendarRef.current) return;

    const calendarApi = calendarRef.current.getApi();
    const currentView = calendarApi.view.type;

    if (currentView === "listWeek") {
      const start = getStartOfWeek(date, 0);
      calendarApi.gotoDate(start);
      return;
    }

    calendarApi.gotoDate(date);
    closePopover();
  };
  const [open, setOpen] = useState(false);
  const popoverRef = useRef<HTMLDivElement | null>(null);
  const togglePopover = () => setOpen((prev) => !prev);
  const closePopover = () => setOpen(false);

  useEffect(() => {
    if (!open) return;

    const handleClick = () => {
      setOpen(false);
    };

    return () => {
      document.removeEventListener("click", handleClick);
    };
  }, [open]);

  const [hoveredDate, setHoveredDate] = useState<Date | null>(null);
  return (
    <Stack className="h-full  flex flex-col lg:flex-row">
      <Stack className="w-full h-[80%] lg:h-full rounded-lg select-none bg-white p-4" pos="relative">
        <Loading visible={loading} />

        <Skeleton visible={loading} className="w-full h-full">
          <Box w={"100%"} h={"100%"}>
            <ResponsiveContainer width="100%" height="100%">
              <FullCalendar
                ref={calendarRef}
                plugins={[dayGridPlugin, timeGridPlugin, interactionPlugin, listPlugin]}
                headerToolbar={{
                  left: "today, prev,next",
                  center: `title, filter`,
                  right: "dayGridMonth,listWeek",
                }}
                customButtons={{
                  filter: {
                    click: () => {
                      togglePopover();
                      const el = document.getElementById("fc-filter-popover");
                      el?.classList.toggle("hidden");
                    },
                    text: ">",
                  },
                }}
                themeSystem="bootstrap5"
                datesSet={handleViewChange}
                dayHeaderFormat={{ weekday: "long" }}
                events={calendarEvents}
                eventContent={renderEventContent}
                allDayClassNames="custom-all-day"
                eventClassNames="custom-event"
                initialView="dayGridMonth"
                initialDate={date}
                dayMaxEvents={true}
                dateClick={handleDateClick}
                eventOrder="priority,end"
              />
            </ResponsiveContainer>

            <div id="fc-filter-popover" ref={popoverRef} className={`fc-filter-popover ${open ? "block" : "hidden"}`}>
              <div className="fc-filter-content">
                {currentView != "dayGridMonth" ? (
                  <DatePicker
                    value={dateToday}
                    onChange={(date) => date && handleChange(date)}
                    size={"sm"}
                    firstDayOfWeek={0}
                    allowDeselect={false}
                    getDayProps={(date) => {
                      if (currentView !== "listWeek") return {};

                      if (!dateToday) return {};

                      const start = getStartOfWeek(dateToday.toString(), 0);
                      const end = new Date(start);
                      end.setDate(new Date(start).getDate() + 6);

                      const isInWeek = date >= start && new Date(date) <= end;
                      let isHoverWeek = false;
                      if (hoveredDate) {
                        const hoverStart = getStartOfWeek(hoveredDate.toString(), 0);
                        const hoverEnd = new Date(hoverStart);
                        hoverEnd.setDate(new Date(hoverStart).getDate() + 6);

                        isHoverWeek = date >= hoverStart && new Date(date) <= hoverEnd;
                      }
                      return {
                        style: {
                          backgroundColor: isInWeek
                            ? "#228be6" // active
                            : isHoverWeek
                              ? "#dfecfe" // hover
                              : undefined,
                          color: isInWeek ? "#fff" : "#000",
                        },
                        onMouseEnter: () => setHoveredDate(new Date(date)),
                        onMouseLeave: () => setHoveredDate(null),
                        onClick: () => {
                          closePopover();
                        },
                      };
                    }}
                  />
                ) : (
                  <MonthPicker size="sm" value={dateToday} onChange={(date) => date && handleChange(date)} />
                )}
              </div>
            </div>
          </Box>
        </Skeleton>
      </Stack>
      <Stack className="w-full h-auto lg:w-1/5 rounded-lg select-none bg-white p-4">
        <Text fz={20} c={"#6d6d6d"} fw={700}>
          Filters
        </Text>
        <Flex className="w-full flex flex-col  justify-evenly gap-5">
          <Checkbox
            classNames={{ label: "text-[#6D6D6D] font-semibold" }}
            label="Default Schedule"
            color="#FFF9C4"
            iconColor="#6D6D6D"
            checked={true}
          />
          <Checkbox
            classNames={{ label: "text-[#6D6D6D] font-semibold" }}
            label="Work Schedule"
            color="#DAD9FF"
            iconColor="#6D6D6D"
            checked={true}
          />
          <Checkbox
            classNames={{ label: "text-[#6D6D6D] font-semibold" }}
            label="Logs"
            color="#DBF3E0"
            iconColor="#6D6D6D"
            checked={true}
          />
          <Checkbox
            checked={isMLShow}
            onChange={(e) => setIsMLShow(e.currentTarget.checked)}
            classNames={{ label: "text-[#6D6D6D] font-semibold" }}
            label="Missing Logs/No Logs"
            color="#FFC9C2"
            iconColor="#6D6D6D"
          />
          <Checkbox
            classNames={{ label: "text-[#6D6D6D] font-semibold" }}
            label="Leave"
            color="#FFD4F1"
            iconColor="#6D6D6D"
            checked={isLVShow}
            onChange={(e) => setIsLVShow(e.currentTarget.checked)}
          />
          <Checkbox
            classNames={{ label: "text-[#6D6D6D] font-semibold" }}
            label="CTO"
            color="#EDD2B7"
            iconColor="#6D6D6D"
            checked={isCTOShow}
            onChange={(e) => setIsCTOShow(e.currentTarget.checked)}
          />
          <Checkbox
            classNames={{ label: "text-[#6D6D6D] font-semibold" }}
            label="Official Business"
            color="#E6CCFF"
            iconColor="#6D6D6D"
            checked={isOBShow}
            onChange={(e) => setIsOBShow(e.currentTarget.checked)}
          />
          <Checkbox
            checked={isCOSShow}
            onChange={(e) => setIsCOSShow(e.currentTarget.checked)}
            classNames={{ label: "text-[#6D6D6D] font-semibold" }}
            label="COS"
            color="#FFDEB2"
            iconColor="#6D6D6D"
          />
          <Checkbox
            classNames={{ label: "text-[#6D6D6D] font-semibold" }}
            label="Overtime"
            color="#BFE1FF"
            iconColor="#6D6D6D"
            checked={isOTShow}
            onChange={(e) => setIsOTShow(e.currentTarget.checked)}
          />
          <Checkbox
            checked={true}
            classNames={{ label: "text-[#6D6D6D] font-semibold" }}
            label="Rest Day"
            color="#EBEBEB"
            iconColor="#6D6D6D"
          />
          <Checkbox
            checked={isHolidayShow}
            onChange={(e) => setIsHolidayShow(e.currentTarget.checked)}
            classNames={{ label: "text-[#6d6d6d] font-semibold" }}
            label="Holiday"
            color="#FFE2DE"
            iconColor="#6D6D6D"
          />
        </Flex>
      </Stack>

      <PersonalDetails
        opened={dialog === "DateDetails"}
        onClose={() => setDialog("")}
        buttonClose={() => setDialog("")}
        date={selectedDate}
      />

      <MonthYear opened={dialog === "MonthYear"} onClose={() => setDialog("")} calendarRef={calendarRef} />

      <RequestDetails opened={dialog === "RequestDetails"} onClose={() => setDialog("")} />
    </Stack>
  );
}
