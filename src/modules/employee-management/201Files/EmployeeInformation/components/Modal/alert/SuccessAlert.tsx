import Alert from "@shared/ui/modals/alert";
import { ReactNode } from "react";
import { ModalProps } from "@mantine/core";

interface Props extends ModalProps {
  title: string;
  message: ReactNode;
}

export enum AlertName {
  JobInfo = "JobInfo",
  OtherInfo = "OtherInfo",
  Information = "Information",
  Timekeeping = "Timekeepig",
  Payroll = "Payroll",
}

export default function SuccessAlert({ opened, onClose, title, message }: Props) {
  return (
    <Alert
      opened={opened}
      onClose={onClose}
      variant="success"
      title={title}
      description={message}
      confirm={{ onClick: onClose, title: "Done" }}
    />
  );
}
