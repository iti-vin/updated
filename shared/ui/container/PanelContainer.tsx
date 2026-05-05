/**
 * @version    HRDotNet(v.2.0.0)
 * @author     Hersvin Fred De La Cruz Labastida
 */

import { Stack } from "@mantine/core";
import { Outlet } from "react-router-dom";
import { PropsWithChildren, ReactNode } from "react";

import PanelNav from "@/layout/main/panel";
import Loading from "../display/LoadingOverlay";

interface PanelContainerProps extends PropsWithChildren {
  title: string;
  panel?: ReactNode;
  loading?: boolean;
}

export default function PanelContainer(props: PanelContainerProps) {
  return (
    <Stack className="h-full">
      <title children={props.title} />
      <PanelNav children={props.panel} />

      <Stack className="h-full bg-white mx-4 mb-3 p-8 rounded-lg select-none overflow-hidden relative">
        <Loading visible={props.loading!} />
        <Outlet />
      </Stack>
    </Stack>
  );
}
