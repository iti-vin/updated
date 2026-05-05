import { ModalProps } from "@mantine/core";
import Alert from "@shared/ui/modals/alert";
import { ReactNode, useEffect } from "react";

interface Props extends ModalProps {
  title: string;
  message: ReactNode;
}

export default function SuccessRecordEmployeeMovement(props: Props) {
  useEffect(() => {
    if (props.opened) {
      const timer = setTimeout(props.onClose!, 3000);
      return () => clearTimeout(timer);
    }
  }, [props.opened, props.onClose]);

  return (
    <Alert
      opened={props.opened}
      onClose={props.onClose}
      variant="success"
      title={props.title}
      description={props.message}
      confirm={{ onClick: props.onClose, title: "Done" }}
    />
  );
}
