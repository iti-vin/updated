import { FormGroup, Modal, TextInput } from "@shared/components";
import { useFiles201Store } from "../../../store";
import { SimpleGrid, Stack } from "@mantine/core";
import { GenderSelector } from "../../../ui";
import ModalFooterButton from "@shared/ui/modals/footer";
import { FieldType } from "@shared/components/input-fields/text-input";
import { useEditERPayrollForm } from "@shared/hooks/useForm/ERPayroll";
import { DiscardConfirmation, DiscardName } from "../confirmation/DiscardConfirmation";
import { placeholder } from "shared/assets/data/placeholder.json";
import ErrorNotification from "@shared/components/error-toast";
import CurrencyListModal from "@shared/modules/maintenance/CurrencyListModal";
import AccountTypeListModal from "@shared/modules/maintenance/AccountTypeListModal";
import BankListModal from "@shared/modules/maintenance/BankListModal";
import PaymentModesListModal from "@shared/modules/maintenance/PaymentModeListModal";
import { CurrencyItems } from "@shared/api/lookups/currency";
import { AccountTypeItems } from "@shared/api/lookups/accountTypes";
import { PaymentModeItems } from "@shared/api/lookups/paymentModes";
import { BankItems } from "@shared/api/lookups/banks";
import { LookUpName } from "../../../constant";
import { toTitleCase } from "@shared/utils/sharedUtils";
import { appendFormData } from "@shared/hooks/useAppendForm";
import { EMProfileByIdResponse } from "../../../models/response/emProfileById.types";
import { useEMProfileByIdQuery } from "../../../queries";
import { useEffect } from "react";

type FormProps = ReturnType<typeof useEditERPayrollForm>;

interface Props {
  form: FormProps;
  items: EMProfileByIdResponse;
}

export function EditPayrollInformationModal({ form }: Props) {
  const store = useFiles201Store();

  const handleOpen = store.isOpenEditPayroll;

  const { data: profileItem } = useEMProfileByIdQuery(store.selectedEmployeeId!);

  const payrollInfo = profileItem?.recordInformation.payrollInformation;

  useEffect(() => {
    if (!handleOpen || !store.selectedEmployeeId) return;
    if (!payrollInfo) return;

    form.reset();
    form.setValues({
      Currency: {
        Id: payrollInfo.salaryInformation.currency.id,
        Name: payrollInfo.salaryInformation.currency.name,
        Code: "",
      },
      PaymentMode: {
        Id: payrollInfo.paymentMode.id,
        Name: payrollInfo.paymentMode.name,
        Code: "",
      },
      Bank: {
        Id: payrollInfo.bank.id,
        Name: payrollInfo.bank.name,
        Code: "",
      },
      AccountType: {
        Id: payrollInfo.bankAccountType.id,
        Name: payrollInfo.bankAccountType.name,
        Code: payrollInfo.bankAccountType.type,
        AccountNo: Number(payrollInfo.bankAccountType.accountNo),
      },

      IsMinimum: payrollInfo.isMinimumWageEarner,
    });
  }, [handleOpen, store.selectedEmployeeId, payrollInfo]);

  if (!profileItem) return undefined;

  const onHandleSelectCurrency = (values: CurrencyItems[]) => {
    const value = values[0];

    store.setCurrency({
      id: value.id,
      name: value.name,
      code: value?.code || "",
    });

    form.setValues({
      Currency: {
        Id: value.id,
        Code: value.code,
        Name: value.name,
      },
    });
    store.setLookUpDialog("");
  };

  const onHandleSelectPaymentMode = (values: PaymentModeItems[]) => {
    const value = values[0];

    store.setPaymentMode({
      id: value.id,
      name: value.name,
      code: value.code,
    });

    store.setLookUpDialog("");
    form.setValues({
      PaymentMode: {
        Id: value.id,
        Code: value.code,
        Name: value.name,
      },
    });
  };

  const onHandleSelectBank = (values: BankItems[]) => {
    const value = values[0];

    store.setBank({
      id: value.id,
      name: value.name,
      code: value.code,
    });

    store.setLookUpDialog("");
    form.setValues({
      Bank: {
        Id: value.id,
        Code: value.code,
        Name: value.name,
      },
    });
  };

  const onHandleSelectAccountType = (values: AccountTypeItems[]) => {
    const value = values[0];

    store.setAccountType({
      id: value.id,
      name: value.name,
      code: value.code,
    });

    store.setLookUpDialog("");
    form.setValues({
      AccountType: {
        Id: value.id,
        Code: value.code,
        Name: value.name,
      },
    });
  };

  const formId = "update-payroll-information";

  const handleClose = () => {
    if (form.isDirty()) {
      store.setDiscardConfirmation(DiscardName.Payroll);
      return;
    }
    store.setEditPayroll(false);
    store.setError("");
  };

  const handleSubmit = (values: typeof form.values) => {
    const formValues = {
      Currency: {
        Id: values.Currency.Id,
        Name: values.Currency.Name,
        Code: values.Currency.Code,
      },
      PaymentMode: {
        Id: values.PaymentMode.Id,
        Name: values.PaymentMode.Name,
        Code: values.PaymentMode.Code,
      },
      PayrollBenefits: {
        Id: values.PaymentMode.Id,
        Name: values.PaymentMode.Name,
        Code: values.PaymentMode.Code,
      },
      Bank: {
        Id: values.Bank.Id,
        Name: values.Bank.Name,
        Code: values.Bank.Code,
      },
      AccountType: {
        Id: values.AccountType.Id,
        Name: values.AccountType.Name,
        Code: values.AccountType.Code,
        AccountNo: values.AccountType.AccountNo,
      },

      IsMinimum: values.IsMinimum,
    };

    const formData = new FormData();

    appendFormData(formData, formValues);
    store.setRequestedPayrollData(formValues);
    store.setFormData(formData);
    store.setEditPayroll(false);
    store.setUpdatePayroll(true);
  };

  return (
    <Modal
      opened={store.isOpenEditPayroll}
      onClose={handleClose}
      header="Edit Payroll Information"
      formProps={{ id: formId, onSubmit: form.onSubmit(handleSubmit) }}
      footer={<ModalFooterButton formId={formId} labelSubmit="Update" handleClose={handleClose} />}
      children={
        <Stack>
          <ErrorNotification errors={store.error} />

          <FormGroup>
            <TextInput
              label={placeholder.paymentScheme.label}
              placeholder={placeholder.paymentScheme.placeholder}
              {...form.getInputProps("")}
              key={form.key("")}
              type={FieldType.LookUp}
              onClickLookUp={() => {}}
              value={""}
            />
            <TextInput
              label={placeholder.bank.label}
              placeholder={placeholder.bank.placeholder}
              {...form.getInputProps("")}
              key={form.key("")}
              type={FieldType.LookUp}
              onClickLookUp={() => {}}
              value={""}
            />
          </FormGroup>

          <FormGroup>
            <TextInput
              label={placeholder.paymentFrequency.label}
              placeholder={placeholder.paymentFrequency.placeholder}
              {...form.getInputProps("")}
              key={form.key("")}
              type={FieldType.LookUp}
              onClickLookUp={() => {}}
              value={""}
            />
            <TextInput
              label={placeholder.taxExemption.label}
              placeholder={placeholder.taxExemption.placeholder}
              {...form.getInputProps("")}
              key={form.key("")}
              type={FieldType.LookUp}
              onClickLookUp={() => {}}
              value={""}
            />
          </FormGroup>

          <FormGroup>
            <TextInput
              label={placeholder.payrollParameter.label}
              placeholder={placeholder.payrollParameter.placeholder}
              {...form.getInputProps("")}
              key={form.key("")}
              type={FieldType.LookUp}
              onClickLookUp={() => {}}
              value={""}
            />
            <TextInput
              type={FieldType.LookUp}
              label={placeholder.paymentMode.label}
              placeholder={placeholder.paymentMode.label}
              onClickLookUp={() => store.setLookUpDialog(LookUpName.PaymentMode)}
              value={toTitleCase(form.values.PaymentMode.Name)}
            />
          </FormGroup>

          <FormGroup>
            <TextInput
              type={FieldType.LookUp}
              label={placeholder.bank.label}
              placeholder={placeholder.bank.placeholder}
              onClickLookUp={() => store.setLookUpDialog(LookUpName.Bank)}
              value={toTitleCase(form.values.Bank.Name)}
            />
            <TextInput
              type={FieldType.LookUp}
              label={placeholder.accountType.label}
              placeholder={placeholder.accountType.placeholder}
              onClickLookUp={() => store.setLookUpDialog(LookUpName.AccountType)}
              value={toTitleCase(form.values.AccountType.Name)}
            />
          </FormGroup>

          <FormGroup>
            <TextInput
              label={placeholder.accountNumber.label}
              placeholder={placeholder.accountNumber.placeholder}
              {...form.getInputProps("AccountType.AccountNo")}
              key={form.key("AccountType.AccountNo")}
              value={form.values.AccountType.AccountNo === 0 ? "" : String(form.values.AccountType.AccountNo)}
            />
            <GenderSelector
              isWithAsterisk
              label={placeholder.minimumWageEarner.label}
              data={[
                { label: "Yes", value: "true" },
                { label: "No", value: "false" },
              ]}
              value={String(form.values.IsMinimum || "")}
              {...form.getInputProps("IsMinimum")}
              key={form.key("IsMinimum")}
            />
          </FormGroup>

          <SimpleGrid className="grid-cols-2">
            <TextInput
              type={FieldType.LookUp}
              label={placeholder.currency.label}
              placeholder={placeholder.currency.placeholder}
              onClickLookUp={() => store.setLookUpDialog(LookUpName.Currency)}
              value={toTitleCase(form.values.Currency.Name)}
            />
          </SimpleGrid>

          <CurrencyListModal
            onSelectRecords={onHandleSelectCurrency}
            selectedItem={store.selectedCurrencyItem}
            setSelectedItem={store.setSelectedCurrencyItem!}
            opened={store.openLookUpDialog === LookUpName.Currency}
            onClose={() => store.setLookUpDialog("")}
          />
          <AccountTypeListModal
            onSelectRecords={onHandleSelectAccountType}
            selectedItem={store.selectedAccountTypeItem}
            setSelectedItem={store.setSelectedAccountTypeItem!}
            opened={store.openLookUpDialog === LookUpName.AccountType}
            onClose={() => store.setLookUpDialog("")}
          />
          <BankListModal
            onSelectRecords={onHandleSelectBank}
            selectedItem={store.selectedBankItem}
            setSelectedItem={store.setSelectedBankItem!}
            opened={store.openLookUpDialog === LookUpName.Bank}
            onClose={() => store.setLookUpDialog("")}
          />
          <PaymentModesListModal
            onSelectRecords={onHandleSelectPaymentMode}
            selectedItem={store.selectedPaymentModeItem}
            setSelectedItem={store.setSelectedPaymentModeItem!}
            opened={store.openLookUpDialog === LookUpName.PaymentMode}
            onClose={() => store.setLookUpDialog("")}
          />

          <DiscardConfirmation
            opened={store.isOpenDiscardConfirmation === DiscardName.Payroll}
            onHandleDiscard={() => {
              form.reset();
              store.setDiscardConfirmation("");
              store.setEditPayroll(false);
              store.setViewRecord(true);
            }}
          />
        </Stack>
      }
    />
  );
}
