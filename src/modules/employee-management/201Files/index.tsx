import { useFiles201Store } from "./EmployeeInformation/store";
import { Files201Provider, useFiles201Context } from "./context";
import { useEffect } from "react";
import { Center, Stack } from "@mantine/core";
import PanelNav from "@/layout/main/panel";
import { NavLink, Outlet } from "react-router-dom";

const Files201Context = () => {
  const { files201Tabs } = useFiles201Context();
  const { loading, activeTab, setActiveTab, setStoredPage, setPage } = useFiles201Store();

  useEffect(() => {
    setStoredPage([]);
    setPage(1);
  }, [activeTab, loading]);

  return (
    <Stack className="h-full">
      <title>201 Files</title>
      <PanelNav>
        {files201Tabs.map((item) => (
          <NavLink
            to={item.path}
            key={item.index}
            className={({ isActive }) => (isActive ? "active" : "inactive")}
            onClick={() => setActiveTab(item.index)}>
            {({}) => <Center className="flex flex-row w-full h-full items-center">{item.label}</Center>}
          </NavLink>
        ))}
      </PanelNav>

      <Stack className="h-full bg-white mx-4 mb-3 p-8 rounded-lg select-none overflow-hidden relative">
        <Outlet />
      </Stack>
    </Stack>
  );
};

export function Files201() {
  return (
    <Files201Provider>
      <Files201Context />
    </Files201Provider>
  );
}
