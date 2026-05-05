/**
 * @version    HRDotNet(v.2.0.0)
 * @author     Hersvin Fred De La Cruz Labastida
 */

import { Avatar, Flex, Menu, rem } from "@mantine/core";
import { IconUserCircle, IconLogout, IconSettings } from "@tabler/icons-react";
import { useNavigate } from "react-router-dom";
import { useAuthGlobalStore } from "@shared/store/auth";
import { queryClient } from "@/services/client";
import { useMemo } from "react";
import ProfileImage from "@public/images/new_logoicon.png";
import { getPhotoUrl, parsePhotoData, toTitleCase } from "@shared/utils/sharedUtils";
import { useAccountSettingStore } from "@/modules/user/AccountSettings/store/indes";
import { useProfileQuery } from "@shared/api/lookups";

export default function Profile() {
  const navigate = useNavigate();
  const handleLogout = () => {
    useAuthGlobalStore.getState().clear();
    queryClient.clear();
    navigate("/login");
  };
  const { newImage } = useAccountSettingStore();
  const { data } = useProfileQuery();
  const photo = data?.personalInformation?.photo;
  const { photoUrl } = useMemo(() => {
    const photoString = photo;

    if (!photoString || photoString.trim() === "") {
      return { photoUrl: null, photoData: null };
    }

    const parsedPhotoData = parsePhotoData(photoString);
    const url = getPhotoUrl(parsedPhotoData);

    return { photoUrl: url, photoData: parsedPhotoData };
  }, [photo]);

  return (
    <Menu
      shadow="md"
      width={200}
      position="bottom-end"
      radius={10}
      transitionProps={{ transition: "fade-down", duration: 100 }}>
      <Menu.Target>
        <Avatar src={newImage || photoUrl || ProfileImage} alt="it's me" className="cursor-pointer" size="md" />
      </Menu.Target>

      <Menu.Dropdown className="pt-5 pb-2 px-2">
        <Flex mih={50} justify="center" align="center" direction="column" wrap="wrap" mb={20}>
          <Avatar src={newImage || photoUrl || ProfileImage} alt="it's me" className="cursor-pointer" size="lg" />
          <p className="my-3 leading-4 font-semibold poppins text-md text-gray-600 text-center">
            {toTitleCase(
              `${data?.personalInformation?.name?.firstName || ""} ${
                data?.personalInformation?.name?.lastName || ""
              }` || "Unavailable"
            )}
          </p>
          <p className="text-xs text-gray-600 text-center">
            {toTitleCase(data?.recordInformation?.workInformation?.company?.designation?.name || "Unavailable")}
          </p>
        </Flex>
        <Menu.Item
          className={`poppins ${location.pathname == "/user/profile" && "text-white custom-gradient"}`}
          color="#6d6d6d"
          fz={13}
          fw={500}
          onClick={() => navigate("/user/profile")}
          leftSection={<IconUserCircle visibility="sm" style={{ width: rem(20), height: rem(20) }} />}>
          Profile
        </Menu.Item>
        <Menu.Item
          onClick={() => navigate("/user/account-settings")}
          className={`poppins ${location.pathname == "/user/account-settings" && "text-white custom-gradient"}`}
          color="#6d6d6d"
          fz={13}
          fw={500}
          leftSection={<IconSettings style={{ width: rem(20), height: rem(20) }} />}>
          Account Settings
        </Menu.Item>

        <Menu.Divider />
        <Menu.Item
          className={`poppins ${location.pathname == "" && "text-white custom-gradient"}`}
          color="#6d6d6d"
          fw={500}
          fz={13}
          onClick={handleLogout}
          leftSection={<IconLogout style={{ width: rem(20), height: rem(20) }} />}>
          Logout
        </Menu.Item>
      </Menu.Dropdown>
    </Menu>
  );
}
