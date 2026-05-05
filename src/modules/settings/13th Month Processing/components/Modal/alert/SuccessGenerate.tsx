/**
 * @version    HRDotNet(v.2.0.0)
 * @author     Hersvin Fred De La Cruz Labastida
 */

import { ModalProps } from "@shared/assets/types/Modal";
import Confirmation from "@shared/ui/modals/confirmation";
import { ReactNode } from "react";

interface Props extends ModalProps {
  title: string;
  message: ReactNode;
}

export default function Success({ opened, onClose, title, message }: Props) {
  return (
    <Confirmation
      opened={opened}
      onClose={onClose}
      variant="success"
      title={title}
      yes={{ onClick: onClose, title: "Download Report " }}
      no={{ onClick: onClose, title: "Not now" }}
      description={message}
    />
  );
}
