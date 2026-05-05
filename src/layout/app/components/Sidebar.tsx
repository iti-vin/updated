/**
 * @version    HRDotNet(v.2.0.0)
 * @author     Hersvin Fred De La Cruz Labastida
 */

import { NavLink } from "react-router-dom";
import {
  ActionIcon,
  AppShell,
  Badge,
  Divider,
  Flex,
  Image,
  ScrollArea,
  Text,
  TextInput,
  Tooltip,
  Transition,
} from "@mantine/core";
import { Search } from "lucide-react";
import { useLogoWidth } from "@shared/hooks/useWidth";
import TooltipIcon from "./sidebar/TooltipIcon";
import { SidebarProps } from "../assets/types";
import sidebar from "../assets/menu.json";
import "../assets/styles.css";
import { useEffect, useState } from "react";
import SwitchCompany from "./sidebar/SwitchCompany";
import { IconChevronLeft, IconChevronRight } from "@tabler/icons-react";
import { iconMap } from "@shared/ui/display/IconDisplay";
import { useApplicationBadge } from "@shared/utils/applicationBadgeUtils";
import { useAuthGlobalStore } from "@shared/store/auth";
import { UserGroup } from "@shared/utils/applicationFilterTab";
import { badgeCapCount } from "shared/assets/data/max-badge-count.json";

export default function Sidebar({ toggle }: SidebarProps) {
  const { isLogowordVisible, toggleLogos } = useLogoWidth();
  const [searchFilter, setSearchFilter] = useState<string>("");
  const [isHovered, setIsHovered] = useState(false);
  const { getFiledCount } = useApplicationBadge();
  const { jwt } = useAuthGlobalStore();

  const isHROfficer = jwt?.UserGroupId === UserGroup.HROfficer;

  const filteredMain = sidebar.main.filter((link) => link.label.toLowerCase().includes(searchFilter.toLowerCase()));
  const filterRecords = sidebar.RECORDS.filter((link) =>
    link.label.toLowerCase().includes(searchFilter.toLocaleLowerCase())
  );
  const filteredMenu = sidebar.menu.filter((link) => link.label.toLowerCase().includes(searchFilter.toLowerCase()));

  const filteredEmployeeManagement = sidebar["EMPLOYEE MANANGEMENT"].filter((link) =>
    link.label.toLowerCase().includes(searchFilter.toLowerCase())
  );

  const filteredTK = sidebar.TIMEKEEPING.filter((link) =>
    link.label.toLowerCase().includes(searchFilter.toLowerCase())
  );
  const filteredPayroll = sidebar.PAYROLL.filter((link) =>
    link.label.toLowerCase().includes(searchFilter.toLowerCase())
  );
  const filteredReports = sidebar.REPORTS.filter((link) =>
    link.label.toLowerCase().includes(searchFilter.toLowerCase())
  );

  useEffect(() => {
    const handleKeyToggle = (event: KeyboardEvent) => {
      const targetTag = (event.target as HTMLElement).tagName;
      if (["INPUT", "TEXTAREA"].includes(targetTag)) return;

      if (event.key === "[" && isLogowordVisible === true) {
        toggleLogos();
      } else if (event.key === "]" && isLogowordVisible === false) {
        toggleLogos();
      }
    };

    window.addEventListener("keydown", handleKeyToggle);
    return () => window.removeEventListener("keydown", handleKeyToggle);
  }, [isLogowordVisible]);

  const onCloseSidebar = () => {
    setSearchFilter("");
    toggle();
  };

  return (
    <AppShell.Navbar className="select-none">
      {/* Icon and Logo Section */}
      <AppShell.Section
        px="md"
        pt={15}
        display="flex"
        className="flex flex-row justify-center items-center border-b-2 py-4"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}>
        <Image src={`/images/new_logoword.png`} h={35} w="auto" onClick={toggle} hiddenFrom="md" />
        <Transition transition="scale" exitDuration={3} enterDelay={5} mounted={true}>
          {(styles) => {
            if (isLogowordVisible === true)
              return (
                <Flex>
                  <Image src={`/images/new_logoicon.png`} h={35} w={35} visibleFrom="sm" />
                  <Image
                    src={`/images/new_logoword.png`}
                    visibleFrom="sm"
                    style={styles}
                    h={35}
                    w="auto"
                    className=""
                    onClick={toggle}
                  />
                </Flex>
              );
            else return <Image src={`/images/new_logoicon.png`} h={35} w={35} visibleFrom="sm" style={styles} />;
          }}
        </Transition>

        <Transition
          mounted={isHovered}
          transition="scale"
          duration={200}
          timingFunction="ease"
          enterDelay={5}
          exitDuration={3}>
          {(styles) => (
            <ActionIcon
              variant="white"
              aria-label="Toggle"
              visibleFrom="md"
              className="absolute border-[1px] border-[#6d6d6d] rounded-full right-[-12px]">
              {isLogowordVisible ? (
                <Tooltip
                  label={
                    <Flex gap={10} align="center">
                      <Text fz={12}>Collapse</Text>
                      <Text fz={10} bg="#6d6d6d" w="17" className="text-center" py={2}>{`[`}</Text>
                    </Flex>
                  }
                  position="right"
                  offset={{ mainAxis: 20, crossAxis: 0 }}>
                  <IconChevronLeft
                    style={{ ...styles, width: "780%", height: "70%" }}
                    stroke={2}
                    color="#6d6d6d"
                    onClick={() => {
                      toggleLogos();
                      setIsHovered(false);
                    }}
                  />
                </Tooltip>
              ) : (
                <Tooltip
                  label={
                    <Flex gap={10} align="center">
                      <Text fz={12}>Expand</Text>
                      <Text fz={10} bg="#6d6d6d" w="17" className="text-center" py={2}>{`]`}</Text>
                    </Flex>
                  }
                  position="right"
                  offset={{ mainAxis: 20, crossAxis: 0 }}>
                  <IconChevronRight
                    style={{ ...styles, width: "70%", height: "70%" }}
                    stroke={2}
                    color="#6d6d6d"
                    onClick={toggleLogos}
                  />
                </Tooltip>
              )}
            </ActionIcon>
          )}
        </Transition>
      </AppShell.Section>

      {/* Switch Company Section */}
      <AppShell.Section px="md" mt="lg">
        <SwitchCompany />
      </AppShell.Section>

      {/* Search Section */}
      <AppShell.Section px="md" mt="md">
        <Flex
          justify="flex-start"
          align={isLogowordVisible ? "flex-start" : "center"}
          direction="column"
          wrap="wrap"
          gap={10}>
          {isLogowordVisible ? (
            <TextInput
              leftSection={<Search color="#6d6d6d" />}
              placeholder="Search..."
              value={searchFilter}
              onChange={(e) => setSearchFilter(e.currentTarget.value)}
              styles={{
                input: {
                  borderColor: "#6d6d6d",
                  borderWidth: 1,
                  borderRadius: 5,
                  color: "#6d6d6d",
                },
              }}
              classNames={{
                input: "poppins",
              }}
              className="w-full"
            />
          ) : (
            <div className="text-center mt-1">
              <Search size={20} color="black" />
            </div>
          )}
        </Flex>
      </AppShell.Section>

      {/* Modules List Section */}
      <AppShell.Section p="md" component={ScrollArea}>
        {/* Main Section */}
        <Flex
          justify="flex-start"
          align={isLogowordVisible ? "flex-start" : "center"}
          direction="column"
          wrap="wrap"
          gap={10}>
          {filteredMain.map((item) => {
            const Icon = iconMap[item.icon as keyof typeof iconMap];
            return (
              <NavLink
                key={item.id}
                to={item.path}
                onClick={onCloseSidebar}
                className={({ isActive }) => (isActive ? "module-active w-full rounded-lg" : "w-full text-menuText")}>
                <Flex
                  justify={isLogowordVisible ? "flex-start" : "center"}
                  className={`module flex-menu ${isLogowordVisible && "pl-4 font-regular rounded-lg"}`}>
                  {isLogowordVisible ? (
                    <Icon size={22} />
                  ) : (
                    <TooltipIcon label={item.label} icon={<Icon size={22} />} />
                  )}
                  {isLogowordVisible && <Text className="no-underline  text-sm">{item.label}</Text>}
                </Flex>
              </NavLink>
            );
          })}
        </Flex>
        {/* Record Section */}
        <AppShell.Section mt={10}>
          {filterRecords.length != 0 && (
            <div className="text-menuText text-xs">{isLogowordVisible ? "RECORDS" : <Divider my="md" />}</div>
          )}
        </AppShell.Section>
        <Flex
          justify="flex-start"
          align={isLogowordVisible ? "flex-start" : "center"}
          direction="column"
          wrap="wrap"
          mt={10}
          gap={10}>
          {filterRecords.map((item) => {
            const Icon = iconMap[item.icon as keyof typeof iconMap];
            return (
              <NavLink
                key={item.id}
                to={item.path}
                onClick={onCloseSidebar}
                className={({ isActive }) => (isActive ? "module-active w-full rounded-lg" : "w-full text-menuText")}>
                <Flex
                  justify={isLogowordVisible ? "flex-start" : "center"}
                  className={`module flex-menu ${isLogowordVisible && "pl-4 font-regular rounded-lg"}`}>
                  {isLogowordVisible ? (
                    <Icon size={22} />
                  ) : (
                    <TooltipIcon label={item.label} icon={<Icon size={22} />} />
                  )}
                  {isLogowordVisible && <Text className="no-underline  text-sm">{item.label}</Text>}
                </Flex>
              </NavLink>
            );
          })}
        </Flex>
        {/* Menu Section */}
        <AppShell.Section mt={10}>
          {filteredMenu.length != 0 && (
            <div className="text-menuText text-xs">{isLogowordVisible ? "APPLICATIONS" : <Divider my="md" />}</div>
          )}
        </AppShell.Section>
        <Flex
          justify="flex-start"
          align={isLogowordVisible ? "flex-start" : "center"}
          direction="column"
          wrap="wrap"
          mt={20}
          gap={10}>
          {filteredMenu.map((item) => {
            const Icon = iconMap[item.icon as keyof typeof iconMap];
            const filedCount = getFiledCount(item.key);

            return (
              <NavLink
                key={item.key}
                to={item.path}
                onClick={onCloseSidebar}
                className={({ isActive }) =>
                  isActive ? "module-active w-full rounded-lg" : "w-full text-menuText module group"
                }>
                {({ isActive }) => (
                  <div className="flex flex-row items-center">
                    <Flex
                      justify={isLogowordVisible ? "flex-start" : "center"}
                      className={` flex-menu ${isLogowordVisible && "pl-4 font-regular rounded-lg"}`}>
                      {isLogowordVisible ? (
                        <Icon size={22} />
                      ) : (
                        <TooltipIcon label={item.label} icon={<Icon size={22} />} />
                      )}
                      {isLogowordVisible && <Text className="no-underline min-w-fit text-sm">{item.label}</Text>}
                    </Flex>

                    {isLogowordVisible && filedCount > 0 && (
                      <Badge
                        className={`ml-2 w-11 p-0 group-hover:text-orange-500 group-hover:bg-white mr-2 ${
                          isActive ? "bg-white text-orange-500" : "bg-orange-500 text-white"
                        }`}>
                        <span className="w-full">
                          {filedCount > badgeCapCount.max ? badgeCapCount.display : filedCount}
                        </span>
                      </Badge>
                    )}
                  </div>
                )}
              </NavLink>
            );
          })}
        </Flex>

        {/* Employee Management */}
        {isHROfficer && (
          <AppShell.Section mt={10}>
            {filteredEmployeeManagement.length != 0 && (
              <div className="text-menuText text-xs">
                {isLogowordVisible ? "EMPLOYEE MANANGEMENT" : <Divider my="md" />}
              </div>
            )}
          </AppShell.Section>
        )}

        {isHROfficer && (
          <Flex
            justify="flex-start"
            align={isLogowordVisible ? "flex-start" : "center"}
            direction="column"
            wrap="wrap"
            mt={20}
            gap={10}>
            {filteredEmployeeManagement.map((item) => {
              const Icon = iconMap[item.icon as keyof typeof iconMap];
              return (
                <NavLink
                  key={item.id}
                  to={item.path}
                  onClick={onCloseSidebar}
                  className={({ isActive }) => (isActive ? "module-active w-full rounded-lg" : "w-full text-menuText")}>
                  <Flex
                    justify={isLogowordVisible ? "flex-start" : "center"}
                    className={`module flex-menu ${isLogowordVisible && "pl-4 font-regular rounded-lg"}`}>
                    {isLogowordVisible ? (
                      <Icon size={22} />
                    ) : (
                      <TooltipIcon label={item.label} icon={<Icon size={22} />} />
                    )}
                    {isLogowordVisible && <Text className="no-underline  text-sm">{item.label}</Text>}
                  </Flex>
                </NavLink>
              );
            })}
          </Flex>
        )}

        {/* Timekeeping Section */}
        <AppShell.Section mt={10}>
          {filteredTK.length != 0 && (
            <div className="text-menuText text-xs">{isLogowordVisible ? "TIMEKEEPING" : <Divider my="md" />}</div>
          )}
        </AppShell.Section>
        <Flex
          justify="flex-start"
          align={isLogowordVisible ? "flex-start" : "center"}
          direction="column"
          wrap="wrap"
          mt={20}
          gap={10}>
          {filteredTK.map((item) => {
            const Icon = iconMap[item.icon as keyof typeof iconMap];
            return (
              <NavLink
                key={item.id}
                to={item.path}
                onClick={onCloseSidebar}
                className={({ isActive }) => (isActive ? "module-active w-full rounded-lg" : "w-full text-menuText")}>
                <Flex
                  justify={isLogowordVisible ? "flex-start" : "center"}
                  className={`module flex-menu ${isLogowordVisible && "pl-4 font-regular rounded-lg"}`}>
                  {isLogowordVisible ? (
                    <Icon size={22} />
                  ) : (
                    <TooltipIcon label={item.label} icon={<Icon size={22} />} />
                  )}
                  {isLogowordVisible && <Text className="no-underline  text-sm">{item.label}</Text>}
                </Flex>
              </NavLink>
            );
          })}
        </Flex>

        {/* Payroll Section */}
        <AppShell.Section mt={10}>
          {filteredPayroll.length != 0 && (
            <div className="text-menuText text-xs">{isLogowordVisible ? "PAYROLL" : <Divider my="md" />}</div>
          )}
        </AppShell.Section>
        <Flex
          justify="flex-start"
          align={isLogowordVisible ? "flex-start" : "center"}
          direction="column"
          wrap="wrap"
          mt={20}
          gap={10}>
          {filteredPayroll.map((item) => {
            const Icon = iconMap[item.icon as keyof typeof iconMap];
            return (
              <NavLink
                key={item.id}
                to={item.path}
                onClick={onCloseSidebar}
                className={({ isActive }) => (isActive ? "module-active w-full rounded-lg" : "w-full text-menuText")}>
                <Flex
                  justify={isLogowordVisible ? "flex-start" : "center"}
                  className={`module flex-menu ${isLogowordVisible && "pl-4 font-regular rounded-lg"}`}>
                  {isLogowordVisible ? (
                    <Icon size={22} />
                  ) : (
                    <TooltipIcon label={item.label} icon={<Icon size={22} />} />
                  )}
                  {isLogowordVisible && <Text className="no-underline  text-sm">{item.label}</Text>}
                </Flex>
              </NavLink>
            );
          })}
        </Flex>

        {/* Reports Section */}
        <AppShell.Section mt={10} w="auto">
          {filteredReports.length != 0 && (
            <div className="text-menuText text-xs">{isLogowordVisible ? "REPORTS" : <Divider my="md" />}</div>
          )}
        </AppShell.Section>
        <Flex
          justify="flex-start"
          align={isLogowordVisible ? "flex-start" : "center"}
          direction="column"
          wrap="wrap"
          mt={20}
          gap={10}>
          {filteredReports.map((item) => {
            const Icon = iconMap[item.icon as keyof typeof iconMap];
            return (
              <NavLink
                key={item.id}
                to={item.path}
                onClick={onCloseSidebar}
                className={({ isActive }) => (isActive ? "module-active w-full rounded-lg" : "w-full text-menuText")}>
                <Flex
                  justify={isLogowordVisible ? "flex-start" : "center"}
                  className={`module flex-menu ${isLogowordVisible && "pl-4 font-regular rounded-lg"}`}>
                  {isLogowordVisible ? (
                    <Icon size={22} />
                  ) : (
                    <TooltipIcon label={item.label} icon={<Icon size={22} />} />
                  )}
                  {isLogowordVisible && <Text className="no-underline  text-sm">{item.label}</Text>}
                </Flex>
              </NavLink>
            );
          })}
        </Flex>
      </AppShell.Section>
    </AppShell.Navbar>
  );
}
