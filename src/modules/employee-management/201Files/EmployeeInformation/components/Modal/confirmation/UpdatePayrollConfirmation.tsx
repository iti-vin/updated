import { useFiles201Store } from "../../../store";
import { AlertName } from "../alert/SuccessAlert";
import { queryClient } from "@/services/client";
import { useERPayrolMutation } from "../../../api/mutation";
import Confirmation from "@shared/ui/modals/confirmation";
import Details from "@shared/ui/display/Details";
import { Stack } from "@mantine/core";
import fieldData from "shared/assets/data/placeholder.json";
import { booleanToYesNo, toTitleCase } from "@shared/utils/sharedUtils";
import { erPayrollFormValues, useEditERPayrollForm } from "@shared/hooks/useForm/ERPayroll";
import { EMQueryName } from "../../../queries";

type FormProps = ReturnType<typeof useEditERPayrollForm>;

interface Props {
  form: FormProps;
}

export function UpdatePayrollConfirmation({ form }: Props) {
  const store = useFiles201Store();

  const handleBack = () => {
    store.setUpdatePayroll(false);
    store.setEditPayroll(true);
  };

  const handleSubmit = () => {
    store.setUpdatePayroll(false);
    store.setSuccessAlert(AlertName.Payroll);
    queryClient.invalidateQueries({ queryKey: [EMQueryName.ERProfileById] });
    store.setRequestedPayrollData(erPayrollFormValues);
    form.reset();
    store.setError("");
  };

  const { mutate: updatePayroll, isPending } = useERPayrolMutation({
    id: store.selectedEmployeeId!,
    formData: store.formData,
    onSuccess: handleSubmit,
  });

  const field = fieldData.placeholder;

  const requestedData = store.requestedPayrollData;

  return (
    <Confirmation
      opened={store.isOpenUpdatePayroll}
      onClose={handleBack}
      isLoading={isPending}
      variant="warning"
      title="Update Information?"
      yes={{ onClick: updatePayroll, title: "Submit" }}
      no={{ onClick: handleBack, title: "Keep Editing" }}>
      <Stack className="w-full h-full p-4 gap-3">
        <Details direction="row" label={field.currency.label} value={toTitleCase(requestedData.Currency.Name)} />
        <Details direction="row" label={field.paymentMode.label} value={toTitleCase(requestedData.PaymentMode.Name)} />
        <Details direction="row" label={field.bank.label} value={toTitleCase(requestedData.Bank.Name)} />
        <Details direction="row" label={field.accountType.label} value={toTitleCase(requestedData.AccountType.Name)} />
        <Details direction="row" label={field.accountNumber.label} value={requestedData.AccountType.AccountNo} />
        <Details
          direction="row"
          label={field.minimumWageEarner.label}
          value={booleanToYesNo(requestedData.IsMinimum)}
        />
      </Stack>
    </Confirmation>
  );
}
