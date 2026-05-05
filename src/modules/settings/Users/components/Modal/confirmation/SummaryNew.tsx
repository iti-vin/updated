import { ModalProps, Stack } from "@mantine/core";
import Confirmation from "@shared/ui/modals/confirmation";
import Details from "@shared/ui/display/Details";
import { ModalNames } from "@shared/assets/enums/Modal";
import { useUserStore } from "../../../store/store";
import { useUserFormContext } from "../../../context";
import { permissionsConfig } from "../../../assets/Values";
import { useCompanyListStore } from "@shared/modules/store/CompanyListStore";
import { useNewUser } from "../../../services/mutation";
import { queryClient } from "@/services/client";

export default function SummaryNew({ opened, onClose }: ModalProps) {
  const {
    formData,
    setOpenDialog,
    setOpenAlert,
    setOpenConfirmation,
    userData,
    checkedPermissions,
    setCheckedPermissions,
  } = useUserStore();
  const { companies } = useCompanyListStore();
  const { newForm } = useUserFormContext();

  const onHandleSubmit = () => {
    queryClient.invalidateQueries({ queryKey: ["allUser"] });
    setOpenConfirmation(ModalNames.Empty);
    setOpenAlert(ModalNames.SubmitSuccess);
    newForm.reset();
    setCheckedPermissions([]);
  };

  const onHandleBack = () => {
    setOpenConfirmation(ModalNames.Empty);
    setOpenDialog(ModalNames.New);
    onClose();
  };

  const checkedLabels = permissionsConfig.filter((p) => checkedPermissions.includes(p.key)).map((p) => p.label);

  const { mutate: createUser, isPending } = useNewUser({
    formData: formData,
    onSuccess: onHandleSubmit,
  });

  return (
    <Confirmation
      opened={opened}
      onClose={onHandleBack}
      variant="warning"
      title="Save User?"
      isLoading={isPending}
      yes={{ onClick: () => createUser(), title: "Save" }}
      no={{ onClick: () => onHandleBack(), title: "Back" }}>
      <Stack className="w-full h-56 p-4 overflow-scroll [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
        <Details direction="row" label="Employee Name:" value={userData.employeeName} />
        <Details direction="row" label="Employee Address:" value={userData.employeeAddress} />
        <Details direction="row" label="Username:" value={userData.username} />
        <Details direction="row" label="Password Expiration:" value={userData.passwordExpiration} />
        <Details direction="row" label="User Group:" value={userData.userGroup || "-"} />
        <Details direction="row" label="Payroll Processing Rights:" value={userData.payrollGroup} />
        <Details
          direction="row"
          label="Permissions:"
          value={
            checkedLabels.length !== 0
              ? checkedLabels.map((p) => (
                  <div>
                    {p}
                    <br />
                  </div>
                ))
              : "-"
          }
        />
        <Details
          direction="row"
          label="Company Access:"
          value={
            companies.length !== 0
              ? companies.map((c) => (
                  <div>
                    {c.name.businessName} <br />
                  </div>
                ))
              : "-"
          }
        />
      </Stack>
    </Confirmation>
  );
}
