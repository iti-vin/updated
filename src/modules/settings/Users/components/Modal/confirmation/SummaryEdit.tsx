import { Stack } from "@mantine/core";
import { ModalNames } from "@shared/assets/enums/Modal";
import { ModalProps } from "@shared/assets/types/Modal";
import { useGlobalStore } from "@shared/store";
import Confirmation from "@shared/ui/modals/confirmation";
import { useUserStore } from "../../../store/store";
import { useUserFormContext } from "../../../context";
import Details from "@shared/ui/display/Details";
import { useCompanyListStore } from "@shared/modules/store/CompanyListStore";
import { permissionsConfig } from "../../../assets/Values";
import { useEditUser } from "../../../services/mutation";
import { queryClient } from "@/services/client";

export default function SummaryDetails({ opened, onClose }: ModalProps) {
  const {
    formData,
    setOpenConfirmation,
    setOpenAlert,
    setOpenDialog,
    userData,
    checkedPermissions,
    setCheckedPermissions,
  } = useUserStore();
  const { setTwoDate } = useGlobalStore();
  const { companies } = useCompanyListStore();
  const { editForm } = useUserFormContext();

  const onHandleUpdate = () => {
    queryClient.invalidateQueries({ queryKey: ["allUser"] });
    setOpenConfirmation(ModalNames.Empty);
    setOpenAlert(ModalNames.UpdateSuccess);
    editForm.reset();
    setTwoDate([null, null]);
    setCheckedPermissions([]);
  };

  const onHandleBack = () => {
    setOpenConfirmation(ModalNames.Empty);
    setOpenDialog(ModalNames.Edit);
    onClose();
  };

  const checkedLabels = permissionsConfig.filter((p) => checkedPermissions.includes(p.key)).map((p) => p.label);

  const { mutate: editUser, isPending } = useEditUser({
    id: formData.id!,
    formData: formData,
    onSuccess: onHandleUpdate,
  });

  return (
    <Confirmation
      opened={opened}
      onClose={onHandleBack}
      variant="warning"
      title="Save Changes?"
      isLoading={isPending}
      yes={{ onClick: editUser, title: "Confirm" }}
      no={{ onClick: onHandleBack, title: "Keep Editing" }}>
      <Stack className="w-full h-40 p-4 overflow-scroll [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
        <Details direction="row" label="Employee Name:" value={userData.employeeName} />
        <Details direction="row" label="Employee Address:" value={userData.employeeAddress} />
        <Details direction="row" label="Username:" value={userData.username} />
        <Details direction="row" label="Password Expiration:" value={userData.passwordExpiration} />
        <Details direction="row" label="User Group:" value={userData.userGroup || "-"} />
        <Details direction="row" label="Payroll Processing Rights:" value={userData.payrollGroup} />
        <Details
          direction="row"
          label="Permissions:"
          value={checkedLabels.map((p) => (
            <div>
              {p}
              <br />
            </div>
          ))}
        />
        <Details
          direction="row"
          label="Company Access:"
          value={companies.map((c) => (
            <div>
              {c.name.businessName} <br />
            </div>
          ))}
        />
      </Stack>
    </Confirmation>
  );
}
