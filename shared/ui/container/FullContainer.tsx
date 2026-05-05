/**
 * @version    HRDotNet(v.2.0.0)
 * @author     Hersvin Fred De La Cruz Labastida
 */

import { Stack } from "@mantine/core";
import { PropsWithChildren } from "react";
import Loading from "../display/LoadingOverlay";

interface FullContainerProps extends PropsWithChildren {
  title: string;
  loading?: boolean;
}

export function FullContainer(props: FullContainerProps) {
  return (
    <Stack className="h-full w-full">
      <Stack className="h-full bg-white rounded-lg select-none overflow-hidden relative">
        <Loading visible={props.loading!} />
        <title>{props.title}</title>
        {props.children}
      </Stack>
    </Stack>
  );
}
