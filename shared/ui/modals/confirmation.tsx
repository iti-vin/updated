/**
 * @version    HRDotNet(v.2.0.0)
 * @author     Hersvin Fred De La Cruz Labastida
 */

import { MantineRadius, MantineSize, Modal, ModalProps, Stack } from "@mantine/core";
import { useMediaQuery } from "@mantine/hooks";
import { IconCircleCheck, IconExclamationMark, IconQuestionMark, IconX } from "@tabler/icons-react";
import { ReactNode } from "react";
import Loading from "../display/LoadingOverlay";
import { Button } from "@shared/components";

interface AlertProps extends ModalProps {
  size?: string | MantineSize;
  radius?: string | number | MantineRadius;
  variant?: "success" | "danger" | "warning";
  title?: ReactNode;
  description?: ReactNode;
  no?: {
    onClick(): void;
    title?: string;
  };
  yes?: {
    onClick(): void;
    title?: string;
  };
  isLoading?: boolean;
  disabled?: boolean;
}

export default function Confirmation({
  overlayProps = { backgroundOpacity: 0.25 },
  opened,
  onClose,
  radius,
  size,
  variant = "success",
  title,
  description,
  no,
  yes,
  children,
  isLoading,
  disabled = false,
}: AlertProps) {
  const small = useMediaQuery("(max-width: 40em)");

  const rndrIcon = () => {
    if (variant === "warning") {
      return (
        <IconQuestionMark size={100} stroke={1} className="text-[#6d6d6d] border-4 border-[#6d6d6d] rounded-full" />
      );
    } else if (variant === "success") {
      return <IconCircleCheck size={100} stroke={1} className="text-[#1E8449]" />;
    } else if (variant === "danger") {
      return (
        <IconExclamationMark size={100} stroke={1} className="border-4 text-[#FF4B34] border-[#FF4B34] rounded-full" />
      );
    }
  };

  return (
    <Modal
      overlayProps={overlayProps}
      opened={opened}
      size={size ? size : "md"}
      centered
      padding={small ? 20 : 25}
      radius={radius || 10}
      withCloseButton={false}
      onClose={undefined!}
      styles={{ content: { boxShadow: "none" }, body: { overflow: "hidden" } }}>
      <div className="flex justify-end">
        <IconX color="#6D6D6D" className="cursor-pointer" size={20} onClick={onClose!} />
      </div>

      <div className="flex flex-col mt-3 w-full text-[#6d6d6d] items-center pt-4 gap-3 px-2 relative">
        <Loading visible={isLoading!} />
        <div>{rndrIcon()}</div>
        <div className="text-[#6d6d6d] font-semibold text-[21px] text-center">{title}</div>
        <div className="text-md ">{description}</div>

        {children && <div className="w-full">{children}</div>}

        <Stack className="flex flex-row w-full justify-evenly mt-5 ">
          {no && (
            <Button size="sm" variant="outlineBlue" className="rounded-md w-full" onClick={no.onClick}>
              {no.title ? no.title : "NO"}
            </Button>
          )}

          {yes && (
            <Button
              size="sm"
              className="rounded-md br-gradient border-none w-full"
              onClick={yes.onClick}
              disabled={disabled}>
              {yes.title ? yes.title : "YES"}
            </Button>
          )}
        </Stack>
      </div>
    </Modal>
  );
}
