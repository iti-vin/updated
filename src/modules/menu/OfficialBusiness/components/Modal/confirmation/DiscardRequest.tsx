/**
 * @version    HRDotNet(v.2.0.0)
 * @author     Hersvin Fred De La Cruz Labastida
 */

import Confirmation from "@shared/ui/modals/confirmation";
import { Text } from "@mantine/core";
import { useOfficialBusinessStore } from "../../../store";
import { ModalNames } from "@shared/assets/enums/Modal";
import { useEmployeeListStore } from "@shared/modules/store/EmployeeListStore";
import { EmployeeValues } from "@shared/api/lookups/employee";
import {
  filingRequestOBValues,
  useEditRequestOBForm,
  useFilingOnBehalfOBForm,
  useNewRequestOBForm,
} from "@shared/hooks/useForm/OB";
import { useGlobalStore } from "@shared/store";
import { useLocationListStore } from "@shared/modules/store/LocationStore";
import { FileName } from "../../../constant";
import { discard, discardTitle } from "@shared/assets/data/discard-messages-confirmation.json";

type NewRequestFormValues = ReturnType<typeof useNewRequestOBForm>;
type OnBehalfFormValues = ReturnType<typeof useFilingOnBehalfOBForm>;
type EditRequestFormValues = ReturnType<typeof useEditRequestOBForm>;

interface Props {
  newForm?: NewRequestFormValues;
  onBehalfForm?: OnBehalfFormValues;
  editForm?: EditRequestFormValues;
}

export default function DiscardRequest({ newForm, onBehalfForm, editForm }: Props) {
  const store = useOfficialBusinessStore();
  const { setSelectedRecords, setEmployee } = useEmployeeListStore();
  const { setTwoDate } = useGlobalStore();
  const { setSelectedRecords: setSelectedLocations } = useLocationListStore();

  const onHandleDiscardRequest = () => {
    store.setOpenConfirmation("");
    setTwoDate([null, null]);
    store.setOpenDialog("");
    if (store.openDialog === ModalNames.New) {
      newForm?.reset();
      store.clearFiles(FileName.New);
    }

    if (store.openDialog === ModalNames.Edit) {
      editForm?.reset();
      store.clearFiles(FileName.Edit);
    }

    if (store.openDialog === ModalNames.OnBehalf) {
      onBehalfForm?.reset();
      store.clearFiles(FileName.OnBehalf);
    }

    setSelectedLocations([]);
    store.setRequestData(filingRequestOBValues);
    store.setBranches([]);
    store.setBranchId("");
    setEmployee({ id: 0, name: "" });
    setSelectedRecords([EmployeeValues]);
    store.setOBPeriod([null, null]);
    store.setError("");
  };

  const isEdit = store.openDialog === ModalNames.Edit;
  const title = isEdit ? discardTitle.edit : discardTitle.create;

  return (
    <Confirmation
      opened={store.openConfirmation === ModalNames.DiscardConfirmation}
      onClose={() => {
        store.setOpenConfirmation(ModalNames.Empty);
      }}
      variant="warning"
      title={`${title}?`}
      yes={{ onClick: onHandleDiscardRequest, title: `${title}` }}
      no={{ onClick: () => store.setOpenConfirmation(ModalNames.Empty), title: "Continue Editing" }}
      description={
        <Text className="text-center whitespace-pre-line">
          {store.openDialog === ModalNames.Edit ? discard.edit : discard.create}
        </Text>
      }
    />
  );
}
