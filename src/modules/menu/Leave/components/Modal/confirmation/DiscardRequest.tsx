/**
 * @version    HRDotNet(v.2.0.0)
 * @author     Hersvin Fred De La Cruz Labastida
 */

import Confirmation from "@shared/ui/modals/confirmation";
import { Text } from "@mantine/core";
import { ModalNames } from "@shared/assets/enums/Modal";
import { useEmployeeListStore } from "@shared/modules/store/EmployeeListStore";
import { EmployeeValues } from "@shared/api/lookups/employee";
import useLeaveStore from "../../../store/LeaveStore";
import { useEditRequestLeaveForm, useNewRequestLeaveForm, useOnBehalfLeaveForm } from "@shared/hooks/useForm/LV";
import { queryClient } from "@/services/client";
import { RequestDataValues } from "../../../models/request";
import { LeaveItemsValues } from "../../../assets/Values";
import { discard, discardTitle } from "@shared/assets/data/discard-messages-confirmation.json";

type NewRequestFormValues = ReturnType<typeof useNewRequestLeaveForm>;
type EditRequestFormValues = ReturnType<typeof useEditRequestLeaveForm>;
type OnBehalfFormValues = ReturnType<typeof useOnBehalfLeaveForm>;

interface IDiscardRequest {
  opened: boolean;
  newForm?: NewRequestFormValues;
  editForm?: EditRequestFormValues;
  onBehalf?: OnBehalfFormValues;
}

export default function DiscardRequest({ opened, newForm, editForm, onBehalf }: IDiscardRequest) {
  const {
    setFiles,
    setTwoDate,
    setOpenConfirmation,
    setOpenDialog,
    openDialog,
    setRequestData,
    setLeaveParameter,
    setSingleItem,
    setError,
    setTriggerRender,
  } = useLeaveStore();
  const { setSelectedRecords, setEmployee } = useEmployeeListStore();

  const onHandleDiscardRequest = () => {
    setOpenConfirmation("");
    setTwoDate([null, null]);
    setOpenDialog("");
    if (openDialog === ModalNames.New) {
      newForm?.reset();
      setFiles("new", []);
    } else if (openDialog === ModalNames.Edit) {
      editForm?.reset();
      setFiles("edit", []);
    } else if (openDialog === ModalNames.OnBehalf) {
      onBehalf?.reset();
      setFiles("onBehalf", []);
    } else undefined;
    setRequestData(RequestDataValues);
    setEmployee({ id: 0, name: "" });
    setSelectedRecords([EmployeeValues]);
    setLeaveParameter({ name: "", id: 0, code: "" });
    queryClient.invalidateQueries({ queryKey: ["leaveBalances"] });
    setSingleItem(LeaveItemsValues);
    setTriggerRender(false);
    setError("");
  };

  const isEdit = openDialog === ModalNames.Edit;
  const title = isEdit ? discardTitle.edit : discardTitle.create;

  return (
    <Confirmation
      opened={opened}
      onClose={() => setOpenConfirmation(ModalNames.Empty)}
      variant="warning"
      title={`${title}?`}
      yes={{ onClick: onHandleDiscardRequest, title: `${title}` }}
      no={{ onClick: () => setOpenConfirmation(ModalNames.Empty), title: "Continue Editing" }}
      description={<Text className="text-center whitespace-pre-line">{isEdit ? discard.edit : discard.create}</Text>}
    />
  );
}
