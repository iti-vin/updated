/**
 * @version    HRDotNet(v.2.0.0)
 * @author     Hersvin Fred De La Cruz Labastida
 */

import { Box, Flex, Skeleton, Stack, Tabs, Text } from "@mantine/core";
import profile from "./assets/account.module.css";
import { ChangeEvent, useMemo, useRef, useState } from "react";
import { Button } from "@shared/components";
import { IconCamera } from "@tabler/icons-react";
import Modal from "./components/modal";
import { useAccountSettingStore } from "./store/indes";
import { accountSettingPanel, accountSettingTab, MODAL_TYPE_KEY } from "./constant";
import styles from "./assets/styles/tabStyle.module.css";
import useAccountSettingQuery from "./hooks/useAccountSettingQuery";
import { formatNameWithLastInitial, getPhotoUrl, parsePhotoData, toTitleCase } from "@shared/utils/sharedUtils";
import ProfileImage from "@public/images/new_logoicon.png";
import { useProfileQuery } from "@shared/api/lookups";

export default function AccountSettings() {
  const [activeTab, setActiveTab] = useState<string | null>("password");
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { setSelectedImage, newImage, setOpenDialog } = useAccountSettingStore();

  const { profileData } = useAccountSettingQuery();

  const { data } = useProfileQuery();

  const photo = data?.personalInformation.photo;

  const { photoUrl } = useMemo(() => {
    const photoString = photo;

    if (!photoString || photoString.trim() === "") {
      return { photoUrl: null, photoData: null };
    }

    const parsedPhotoData = parsePhotoData(photoString);
    const url = getPhotoUrl(parsedPhotoData);

    return { photoUrl: url, photoData: parsedPhotoData };
  }, [photo]);

  const handleButtonClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => {
        if (typeof reader.result === "string") {
          setSelectedImage(reader.result);
          setOpenDialog(MODAL_TYPE_KEY.CHANGE_PROFILE);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <Stack className="h-full w-full p-4">
      <title>Account Settings</title>
      <Stack className={`bg-white ${profile.container}`}>
        <Skeleton visible={false} className="w-full h-full gap-2">
          <Flex className={profile.headerTitleContainer}>
            <Text fz={{ base: 16, md: 18 }} fw={800} c={"#6D6D6D"} children="Account Settings" />
            <Text
              fz={{ base: 12, md: 14 }}
              c={"#6d6d6d"}
              children="Manage your profile picture, password and notifications"
            />
          </Flex>
          <Flex className={profile.headContainer} style={{ border: "1px solid #cdcdcd" }}>
            <input
              type="file"
              accept="image/*"
              ref={fileInputRef}
              onChange={handleFileChange}
              style={{ display: "none" }}
            />

            <Box className="overflow-hidden w-[132px] h-[132px] rounded-full">
              <img
                src={newImage || photoUrl || ProfileImage}
                className="object-cover w-full h-full rounded-full"
                onError={(e) => {
                  e.currentTarget.src = ProfileImage;
                }}
              />
            </Box>

            <Flex className="flex flex-col w-full gap-5">
              <Flex className="flex flex-col w-full">
                <Text fz={24} fw={600} c={"#6d6d6d"}>
                  {formatNameWithLastInitial(
                    toTitleCase(profileData?.personalInformation?.name?.formalName || "Unknown")
                  )}
                </Text>
                <Text fz={14} c={"#969696"}>
                  {toTitleCase(data?.recordInformation.workInformation.company.designation.name || "Unknown")}
                </Text>
              </Flex>
              <Button
                variant="outlineBlue"
                onClick={handleButtonClick}
                leftSection={<IconCamera size={18} className="cursor-pointer" />}
                className="uppercase w-48"
                size="xs"
                children="Upload New Photo"></Button>
            </Flex>
          </Flex>
          <Stack className="w-full h-[72%] my-2 bg-white">
            <Tabs value={activeTab} onChange={setActiveTab} className="h-full w-full bg-white">
              <Tabs.List className="tabs-list h-[8%] bg-[#fafafa] w-full">
                {accountSettingTab.map((tab) => (
                  <Tabs.Tab key={tab.key} value={tab.key} className="btn-personal" classNames={{ tab: styles.tabTab }}>
                    <Text className={`${activeTab === tab.key ? "font-semibold" : ""} hover:font-semibold`}>
                      {tab.label}
                    </Text>
                  </Tabs.Tab>
                ))}
              </Tabs.List>

              {accountSettingPanel.map((panel) => (
                <Tabs.Panel key={panel.key} value={panel.key} className="h-[93%] w-full py-4">
                  {panel.element}
                </Tabs.Panel>
              ))}
            </Tabs>
          </Stack>
        </Skeleton>
      </Stack>
      <Modal />
    </Stack>
  );
}
