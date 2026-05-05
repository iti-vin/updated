import Confirmation from "@shared/ui/modals/confirmation";
import { useFiles201Store } from "../../../store";
import { ModalName } from "../../../constant";
import { employmentRecordNewValues, useEmploymentRecordNewForm } from "@shared/hooks/useForm/EmploymentRecordsNew";
import { queryClient } from "@/services/client";
import { EMQueryName } from "../../../queries";
import { useEmploymentRecordNewMutation } from "../../../api/mutation";
import { useResetRecords } from "../../../utils";
import { EMProfileByIdResponse } from "../../../models/response/emProfileById.types";

interface Props {
  form: ReturnType<typeof useEmploymentRecordNewForm>;
}

export function EmployeeSetupConfirmation({ form }: Props) {
  const store = useFiles201Store();

  const { resetRecords } = useResetRecords();

  const handleBack = () => {
    store.setConfirmation("");
    store.setDialog(ModalName.NewEmployee);
  };

  const handleSuccessRequest = (data: EMProfileByIdResponse) => {
    queryClient.invalidateQueries({ queryKey: [EMQueryName.ERProfileById] });
    queryClient.invalidateQueries({ queryKey: [EMQueryName.EREmployeeList] });
    store.setNewEMRequestData(employmentRecordNewValues);
    store.setNewEmployeeId(data?.id ?? 0);
    store.setNewEmployeeData(data ?? null);
    resetRecords();
    form.reset();
    store.setError("");
    store.setConfirmation("");
  };

  const handleSubmit = {
    save: (data: EMProfileByIdResponse) => {
      store.setSuccessAlert(ModalName.NewEmployeeSave);
      handleSuccessRequest(data);
    },
    proceed: (data: EMProfileByIdResponse) => {
      store.setDialog(ModalName.NewEmployeeeMultiStep);
      handleSuccessRequest(data);
    },
  };

  const { mutate: employmentRecordNew, isPending } = useEmploymentRecordNewMutation({
    id: store.selectedEmployeeId!,
    formData: store.formData,
  });

  const handleOpen = store.openConfirmation === ModalName.EmployeeSetupConfirmation;

  return (
    <Confirmation
      opened={handleOpen}
      onClose={handleBack}
      isLoading={isPending}
      variant="warning"
      title="Continue Employee Setup?"
      yes={{ onClick: () => employmentRecordNew(undefined, { onSuccess: handleSubmit["proceed"] }), title: "Proceed" }}
      no={{ onClick: () => employmentRecordNew(undefined, { onSuccess: handleSubmit["save"] }), title: "Save" }}
      children={
        <p className="text-center">
          Choose <b>'Proceed"</b> to continue setting up the employee profile. Information entered in this form will be
          saved automaticall, or select <b>'Save'</b> to finish here.
        </p>
      }
    />
  );
}
