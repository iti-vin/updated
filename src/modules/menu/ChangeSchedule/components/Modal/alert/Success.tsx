/**
 * @version    HRDotNet(v.2.0.0)
 * @author     Hersvin Fred De La Cruz Labastida
 */

import Alert from "@shared/ui/modals/alert";
import { ReactNode } from "react";
import { CosFormRequestValues } from "@shared/hooks/useForm/COS";
import { useChangeOfScheduleStore } from "../../../store";
import { useEmployeeListStore } from "@shared/modules/store/EmployeeListStore";

interface Props {
  title: string;
  message: ReactNode;
  opened: boolean;
}

export default function Success({ opened, title, message }: Props) {
  const { setRequestData, setOpenAlert, setOpenAlertOnBehalf } = useChangeOfScheduleStore();
  const { setEmployee } = useEmployeeListStore();
  const handleClose = () => {
    setRequestData(CosFormRequestValues);
    setEmployee({ id: 0, name: "" });
    setOpenAlert("");
    setOpenAlertOnBehalf(false);
  };
  return (
    <Alert
      opened={opened}
      onClose={handleClose}
      variant="success"
      title={title}
      description={message}
      confirm={{ onClick: handleClose, title: "Done" }}
    />
  );
}
