import { Stack } from "@mantine/core";
import { ModalNames } from "@shared/assets/enums/Modal";
import { ModalProps } from "@shared/assets/types/Modal";
import { useGlobalStore } from "@shared/store";
import Confirmation from "@shared/ui/modals/confirmation";
import { useUserGroupStore } from "../../../store/store";
import { useEditUserGroupForm } from "@shared/hooks/useForm/UserGroup";

type EditHolidayFormValues = ReturnType<typeof useEditUserGroupForm>;

interface SummaryDetailsProps extends ModalProps {
  editForm: EditHolidayFormValues;
}

export default function SummaryDetails({ opened, onClose, editForm }: SummaryDetailsProps) {
  const { setOpenConfirmation, setOpenAlert, setOpenDialog, userGroupData } = useUserGroupStore();
  const { setTwoDate } = useGlobalStore();

  const onHandleUpdate = () => {
    setOpenConfirmation(ModalNames.Empty);
    setOpenAlert(ModalNames.UpdateSuccess);
    // queryClient.invalidateQueries({ queryKey: ["missedLog", "request"] });
    // setRequestData(filingRequestMLValues);
    editForm.reset();
    setTwoDate([null, null]);
  };

  const onHandleBack = () => {
    setOpenConfirmation(ModalNames.Empty);
    setOpenDialog(ModalNames.View);
    onClose();
  };

  //   const { mutate: updateMissedLog, isPending } = useEditMissedLog({
  //     id: viewItems.filing.id,
  //     formData: formData,
  //     onSuccess: onHandleUpdate,
  //   });

  return (
    <Confirmation
      opened={opened}
      onClose={onHandleBack}
      variant="warning"
      title="Save Changes?"
      //   isLoading={isPending}
      yes={{ onClick: onHandleUpdate, title: "Confirm" }}
      no={{ onClick: onHandleBack, title: "Keep Editing" }}>
      <Stack className="w-full h-full p-4 pt-0">
        <span className="text-center">
          All changes made to the <span className="font-bold">{userGroupData.userGroupName}</span> user group will be
          saved.
        </span>
      </Stack>
    </Confirmation>
  );
}
