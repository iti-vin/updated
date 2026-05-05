import PanelNav from "@/layout/main/panel";
import { Center, Stack } from "@mantine/core";
import { NavLink, Outlet } from "react-router-dom";
import { CalendarProvider, useCalendarContext } from "./context";
import "./index.css";
import { useAuthGlobalStore } from "@shared/store/auth";

function CalendarContent() {
  const { calendarTabs } = useCalendarContext();
  const { jwt } = useAuthGlobalStore();

  if (!jwt) return <></>;
  const filteredTabs = calendarTabs.filter((tab) => {
    if (tab.path === "personal") return true;
    if (tab.path === "team") return jwt.CanApprove;
    return true;
  });
  return (
    <Stack className="h-full">
      <title>Calendar</title>
      <Stack className="h-full">
        <PanelNav>
          {filteredTabs.map((item) => (
            <NavLink to={item.path} key={item.index} className={({ isActive }) => (isActive ? "active" : "inactive")}>
              <Center className="flex flex-row w-full h-full items-center">{item.label}</Center>
            </NavLink>
          ))}
        </PanelNav>
        <Stack className="h-full mx-4 mb-3 overflow-hidden">
          <Outlet />
        </Stack>
      </Stack>
    </Stack>
  );
}

export default function Calendar() {
  return (
    <CalendarProvider>
      <CalendarContent />
    </CalendarProvider>
  );
}
