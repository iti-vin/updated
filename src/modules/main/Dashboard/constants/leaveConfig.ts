import {
  IconCake,
  IconCalendarClock,
  IconCircleCheck,
  IconFaceMask,
  IconGrave2,
  IconLockSquareRounded,
  IconMoodKid,
  IconStethoscope,
  IconUrgent,
  IconVenus,
  type IconProps,
} from "@tabler/icons-react";
import { ComponentType } from "react";
import { MODAL_TYPE } from ".";
import { ModalNames } from "@shared/assets/enums/Modal";

export type LeaveConfigItem = {
  key: string;
  label: string;
  icon: ComponentType<IconProps>;
  modal?: string;
};

export enum LeaveKey {
  VACATION = "vacation",
  SICK = "sick",
  EMERGENCY = "emergency",
  BIRTHDAY = "birthday",
  LEAVE_NO_PAY = "leaveNoPay",
  BEREAVEMENT = "bereavement",
  MATERNITY = "maternity",
  SSS_ALLOCATION_LEAVE = "sssAllocationLeave",
  MAGNA_CARTA = "magnaCarta",
  CTO = "cto",
}

export const apiToLeaveKeyMap: Record<string, LeaveKey> = {
  "VACATION LEAVE": LeaveKey.VACATION,
  "SICK LEAVE": LeaveKey.SICK,
  "EMERGENCY LEAVE": LeaveKey.EMERGENCY,
  "BIRTHDAY LEAVE": LeaveKey.BIRTHDAY,
  "LEAVE WITHOUT PAY": LeaveKey.LEAVE_NO_PAY,
  "BEREAVEMENT PAY": LeaveKey.BEREAVEMENT,
  "MATERNITY LEAVE": LeaveKey.MATERNITY,
  "SSS ALLOCATION LEAVE": LeaveKey.SSS_ALLOCATION_LEAVE,
  "MAGNA CARTA": LeaveKey.MAGNA_CARTA,
  "COMPENSATORY TIME OFF": LeaveKey.CTO,
};

export const leaveConfig: LeaveConfigItem[] = [
  { key: LeaveKey.VACATION, label: "VACATION LEAVE", icon: IconStethoscope, modal: MODAL_TYPE.LEAVE_NEW_REQUEST },
  { key: LeaveKey.SICK, label: "SICK LEAVE", icon: IconFaceMask, modal: MODAL_TYPE.LEAVE_NEW_REQUEST },
  { key: LeaveKey.EMERGENCY, label: "EMERGENCY LEAVE", icon: IconUrgent },
  { key: LeaveKey.BIRTHDAY, label: "BIRTHDAY LEAVE", icon: IconCake },
  { key: LeaveKey.LEAVE_NO_PAY, label: "LEAVE WITHOUT PAY", icon: IconCircleCheck },
  { key: LeaveKey.BEREAVEMENT, label: "BEREAVEMENT PAY", icon: IconGrave2 },
  { key: LeaveKey.MATERNITY, label: "MATERNITY LEAVE", icon: IconMoodKid },
  { key: LeaveKey.SSS_ALLOCATION_LEAVE, label: "SSS ALLOCATION LEAVE", icon: IconLockSquareRounded },
  { key: LeaveKey.MAGNA_CARTA, label: "MAGNA CARTA", icon: IconVenus },
  { key: LeaveKey.CTO, label: "COMPENSATORY TIME OFF", icon: IconCalendarClock, modal: ModalNames.New },
];

export const DASHBOARD_LEAVES: LeaveKey[] = [LeaveKey.VACATION, LeaveKey.SICK, LeaveKey.CTO];
