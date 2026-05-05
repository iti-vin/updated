import { ReactNode } from "react";
import ChangePassword from "../tabs/ChangePassword";
import Notifications from "../tabs/Notifications";

export const MODAL_TYPE_KEY = {
  SUCCESS: "SuccessAlert",
  CHANGE_PROFILE: "ChangeProfile",
  UPLOAD_SUCCESS: "UploadSuccess",
} as const;

export interface Tab {
  key: string;
  label?: string;
  element?: ReactNode;
}

export const TAB_PANEL_KEY = {
  PASSWORD: "password",
  NOTIFICATIONS: "notifications",
};
export const accountSettingTab: Tab[] = [
  { key: TAB_PANEL_KEY.PASSWORD, label: "Change Password" },
  { key: TAB_PANEL_KEY.NOTIFICATIONS, label: "Notifications" },
];

export const accountSettingPanel: Tab[] = [
  { key: TAB_PANEL_KEY.PASSWORD, element: <ChangePassword /> },
  { key: TAB_PANEL_KEY.NOTIFICATIONS, element: <Notifications /> },
];
