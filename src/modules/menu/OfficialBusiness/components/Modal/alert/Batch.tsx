/**
 * @version    HRDotNet(v.2.0.0)
 * @author     Hersvin Fred De La Cruz Labastida
 */

import { ModalProps } from "@mantine/core";
import { useEffect } from "react";
import Alert from "@shared/ui/modals/alert";
import { useOfficialBusinessStore } from "../../../store";

interface AlertProps extends ModalProps {
  title: string;
  size?: string;
  radius?: string | number;
  headerTitle?: string;
  successFilings?: string;
  failedFilings?: string;
  count: number;
  type: string;
}

export default function Batch({ opened, onClose, title, count, type }: AlertProps) {
  if (!opened) return null;
  const { setSelectedRecords } = useOfficialBusinessStore();

  const onHandleClose = () => {
    setSelectedRecords([]);
    onClose();
  };

  useEffect(() => {
    if (opened) {
      const timer = setTimeout(onHandleClose!, 3000);
      return () => clearTimeout(timer);
    }
  }, [opened, onClose]);

  return (
    <Alert
      opened={opened}
      onClose={onHandleClose}
      variant="success"
      title={title}
      description={
        <div className="text-center">
          The selected <span className="font-semibold inline-flex ">{count} request(s)</span> <br />
          has been successfully {type}. <br />
        </div>
      }
      confirm={{ onClick: onClose, title: "Done" }}
    />
  );
}
