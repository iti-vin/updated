/**
 * @version    HRDotNet(v.2.0.0)
 * @author     Hersvin Fred De La Cruz Labastida
 */

import { ModalProps } from "@mantine/core";
import Alert from "@shared/ui/modals/alert";
import useLeaveStore from "../../../store/LeaveStore";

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
  const { setSelectedRecords } = useLeaveStore();

  const onHandleClose = () => {
    setSelectedRecords([]);
    onClose();
  };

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
      confirm={{ onClick: onHandleClose, title: "Done" }}
    />
  );
}
