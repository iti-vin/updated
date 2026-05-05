/**
 * @version    HRDotNet(v.2.0.0)
 * @author     Hersvin Fred De La Cruz Labastida
 */

import { MantineRadius, MantineSize, Modal, ModalProps } from "@mantine/core";
import { useMediaQuery } from "@mantine/hooks";
import { ReactNode, useEffect, useState } from "react";

import { Loader } from "lucide-react";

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
}

export default function Generating({
  overlayProps = { backgroundOpacity: 0.25 },
  opened,
  onClose,
  radius,
  size,
  title = "Generating",
  description,
  children,
}: AlertProps) {
  const small = useMediaQuery("(max-width: 40em)");

  const [dots, setDots] = useState("");

  // Ellipsis animation
  useEffect(() => {
    if (!opened) return;

    const interval = setInterval(() => {
      setDots((prev) => (prev.length < 3 ? prev + "." : ""));
    }, 500);

    return () => clearInterval(interval);
  }, [opened]);

  if (!opened) return null;

  return (
    <Modal
      opened={opened}
      size={size ? size : "md"}
      centered
      overlayProps={overlayProps}
      padding={small ? 20 : 25}
      radius={radius || 10}
      withCloseButton={false}
      onClose={onClose!}
      styles={{ body: { overflow: "hidden" } }}>
      <div className="flex flex-col mt-3 w-full text-[#6d6d6d] items-center pt-4 gap-3 px-2">
        <div>
          <Loader size={100} className="text-[#87CEEB] animate-spin [animation-duration:2s]" strokeWidth={"1px"} />
        </div>
        <div className="text-[#6d6d6d] font-semibold text-xl text-center">
          {title}
          {dots}
        </div>
        <div className="text-md text-center">{description}</div>

        {children && <div className="w-full">{children}</div>}
      </div>
    </Modal>
  );
}
