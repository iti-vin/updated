import { FormGroup, Select, TextInput } from "@shared/components";
import input from "@shared/assets/data/placeholder.json";
import { FieldType } from "@shared/components/input-fields/text-input";
import { FormContainer } from "@/modules/employee-management/201Files/EmployeeInformation/ui/FormContainer";
import { useEmployeeBuilderPayrollForm } from "@shared/hooks/useForm/EmployeeBuilderPayroll";
import { useNewEmployeeContext } from "../context";
import { useFiles201Store } from "@/modules/employee-management/201Files/EmployeeInformation/store";
import { appendFormData } from "@shared/hooks/useAppendForm";
import { queryClient } from "@/services/client";
import { EMQueryName } from "@/modules/employee-management/201Files/EmployeeInformation/queries";
import { ModalName } from "@/modules/employee-management/201Files/EmployeeInformation/constant";
import { useProfileQuery } from "@shared/api/lookups";
import { useEffect } from "react";
import { DiscardConfirmation } from "../../../confirmation";
import { useEmployyeeBuilderPayrollMutation } from "@/modules/employee-management/201Files/EmployeeInformation/api/mutation";
import {
  paymentModeArray,
  payrollParameterArray,
  bankArray,
  accountTypeArray,
  currencyArray,
  resolveLookup,
} from "@shared/utils/sharedUtils";

interface Props {
  form: ReturnType<typeof useEmployeeBuilderPayrollForm>;
}

export function PayrollInformationStep({ form }: Props) {
  const store = useFiles201Store();
  const { setFormId, nextStep, setOnSaveAsDraft, setOnSaveProceedNext, setOnDiscard } = useNewEmployeeContext();

  const formId = "payroll-information-step";

  const { data: profileItem } = useProfileQuery();

  useEffect(() => {
    setFormId(formId);
    setOnSaveAsDraft(form.onSubmit(handleSaveAsDraft));
    setOnSaveProceedNext(form.onSubmit(handleProceedNext));
    setOnDiscard(handleDiscard);

    if (form.isDirty()) return;

    const payrollInfo = store.newEmployeeData?.recordInformation?.payrollInformation;

    form.setValues({
      Scheme: resolveLookup(accountTypeArray, payrollInfo?.paymentScheme?.id ?? 0),
      Frequency: resolveLookup(accountTypeArray, payrollInfo?.paymentFrequency?.id ?? 0),
      MonthlyRate: payrollInfo?.salaryInformation?.monthly ?? 0,
      Currency: resolveLookup(currencyArray, payrollInfo?.salaryInformation?.currency?.id ?? 0),
      TaxExemption: resolveLookup(accountTypeArray, payrollInfo?.taxExemption?.id ?? 0),
      Parameter: resolveLookup(payrollParameterArray, payrollInfo?.payrollParameter?.id ?? 0),
      PaymentMode: resolveLookup(paymentModeArray, payrollInfo?.paymentMode?.id ?? 0),
      Bank: resolveLookup(bankArray, payrollInfo?.bank?.id ?? 0),
      AccountType: {
        ...resolveLookup(accountTypeArray, payrollInfo?.bankAccountType?.id ?? 0),
        Type: payrollInfo?.bankAccountType?.type ?? "",
        AccountNo: payrollInfo?.bankAccountType?.accountNo ?? "",
      },
      Code: store.newEmployeeData?.code ?? "",
      Guid: profileItem?.guid ?? "",
      isComplete: "",
    });
  }, []);

  const { mutate: builderPayrollMutate } = useEmployyeeBuilderPayrollMutation({
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [EMQueryName.ERProfileById] });
      form.reset();
      store.setError("");
    },
    id: store.newEmployeeId!,
  });

  const buildFormData = (values: typeof form.values, isComplete: boolean) => {
    const formData = new FormData();
    appendFormData(formData, {
      ...values,
      Scheme: { Id: values.Scheme.Id, Name: values.Scheme.Name, Code: values.Scheme.Code },
      Frequency: { Id: values.Frequency.Id, Name: values.Frequency.Name, Code: values.Frequency.Code },
      Currency: { Id: values.Currency.Id, Name: values.Currency.Name, Code: values.Currency.Code },
      TaxExemption: { Id: values.TaxExemption.Id, Name: values.TaxExemption.Name, Code: values.TaxExemption.Code },
      Parameter: { Id: values.Parameter.Id, Name: values.Parameter.Name, Code: values.Parameter.Code },
      PaymentMode: { Id: values.PaymentMode.Id, Name: values.PaymentMode.Name, Code: values.PaymentMode.Code },
      Bank: { Id: values.Bank.Id, Name: values.Bank.Name, Code: values.Bank.Code },
      AccountType: {
        Id: values.AccountType.Id,
        Name: values.AccountType.Name,
        Code: values.AccountType.Code,
        Type: values.AccountType.Type,
        AccountNo: values.AccountType.AccountNo,
      },
      isComplete,
    });
    return formData;
  };

  const handleProceedNext = (values: typeof form.values) => {
    builderPayrollMutate(buildFormData(values, false), {
      onSuccess: () => nextStep(),
    });
  };

  const handleSaveAsDraft = (values: typeof form.values) => {
    builderPayrollMutate(buildFormData(values, false), {
      onSuccess: (data) => {
        store.setNewEmployeeData(data);
        store.setSelectedEmployeeId(data.id);
        store.setViewRecord(true);
        store.setDialog("");
      },
    });
  };

  const handleDiscard = () => {
    if (form.isDirty()) {
      store.setDiscardConfirmation(ModalName.EmployeeBuilderPayroll);
      return;
    }
    store.setSelectedEmployeeId(store.newEmployeeId);
    store.setViewRecord(true);
    store.setDialog("");
    store.setError("");
  };

  return (
    <FormContainer label="Payroll Information">
      <FormGroup>
        <Select
          withAsterisk
          label={input.placeholder.paymentScheme.label}
          placeholder={input.placeholder.paymentScheme.placeholder}
          data={accountTypeArray}
          value={String(form.values.Scheme.Id || "")}
          key={form.key("Scheme.Id")}
          {...form.getInputProps("Scheme.Id")}
          onChange={(val) => {
            const found = accountTypeArray.find((item) => item.value === val);
            form.setFieldValue("Scheme", {
              Id: Number(val),
              Name: found?.label ?? "",
              Code: found?.code ?? "",
            });
          }}
        />
        <Select
          withAsterisk
          label={input.placeholder.paymentFrequency.label}
          placeholder={input.placeholder.paymentFrequency.placeholder}
          data={accountTypeArray}
          value={String(form.values.Frequency.Id || "")}
          key={form.key("Frequency.Id")}
          {...form.getInputProps("Frequency.Id")}
          onChange={(val) => {
            const found = accountTypeArray.find((item) => item.value === val);
            form.setFieldValue("Frequency", {
              Id: Number(val),
              Name: found?.label ?? "",
              Code: found?.code ?? "",
            });
          }}
        />
      </FormGroup>
      <FormGroup>
        <TextInput
          withAsterisk
          label={input.placeholder.monthlyRate.label}
          placeholder={input.placeholder.monthlyRate.placeholder}
          key={form.key("MonthlyRate")}
          {...form.getInputProps("MonthlyRate")}
        />
        <TextInput
          isDisabled
          label={input.placeholder.dailyRate.label}
          placeholder={input.placeholder.dailyRate.placeholder}
        />
      </FormGroup>
      <FormGroup>
        <Select
          label={input.placeholder.taxExemption.label}
          placeholder={input.placeholder.taxExemption.placeholder}
          data={accountTypeArray}
          value={String(form.values.TaxExemption.Id || "")}
          key={form.key("TaxExemption.Id")}
          {...form.getInputProps("TaxExemption.Id")}
          onChange={(val) => {
            const found = accountTypeArray.find((item) => item.value === val);
            form.setFieldValue("TaxExemption", {
              Id: Number(val),
              Name: found?.label ?? "",
              Code: found?.code ?? "",
            });
          }}
        />
        <TextInput
          withAsterisk
          label={input.placeholder.payrollParameter.label}
          placeholder={input.placeholder.payrollParameter.placeholder}
          type={FieldType.LookUp}
          onClickLookUp={() => {}}
          key={form.key("Parameter.Name")}
          {...form.getInputProps("Parameter.Name")}
        />
      </FormGroup>
      <FormGroup>
        <Select
          withAsterisk
          label={input.placeholder.paymentMode.label}
          placeholder={input.placeholder.paymentMode.placeholder}
          data={paymentModeArray}
          value={String(form.values.PaymentMode.Id || "")}
          key={form.key("PaymentMode.Id")}
          {...form.getInputProps("PaymentMode.Id")}
          onChange={(val) => {
            const found = paymentModeArray.find((item) => item.value === val);
            form.setFieldValue("PaymentMode", {
              Id: Number(val),
              Name: found?.label ?? "",
            });
          }}
        />
        <Select
          withAsterisk
          label={input.placeholder.bank.label}
          placeholder={input.placeholder.bank.placeholder}
          data={bankArray}
          value={String(form.values.Bank.Id || "")}
          key={form.key("Bank.Id")}
          {...form.getInputProps("Bank.Id")}
          onChange={(val) => {
            const found = bankArray.find((item) => item.value === val);
            form.setFieldValue("Bank", {
              Id: Number(val),
              Name: found?.label ?? "",
              Code: found?.code ?? "",
            });
          }}
        />
      </FormGroup>
      <FormGroup>
        <Select
          withAsterisk
          label={input.placeholder.accountType.label}
          placeholder={input.placeholder.accountType.placeholder}
          data={accountTypeArray}
          value={String(form.values.AccountType.Id || "")}
          key={form.key("AccountType.Id")}
          {...form.getInputProps("AccountType.Id")}
          onChange={(val) => {
            const found = accountTypeArray.find((item) => item.value === val);
            form.setFieldValue("AccountType", {
              Id: Number(val),
              Name: found?.label ?? "",
              Code: found?.code ?? "",
              Type: "",
              AccountNo: form.values.AccountType.AccountNo,
            });
          }}
        />
        <TextInput
          withAsterisk
          label={input.placeholder.accessNumber.label}
          placeholder={input.placeholder.accessNumber.placeholder}
          key={form.key("AccountType.AccountNo")}
          {...form.getInputProps("AccountType.AccountNo")}
        />
      </FormGroup>

      <DiscardConfirmation
        opened={store.isOpenDiscardConfirmation === ModalName.EmployeeBuilderPayroll}
        onHandleDiscard={() => {
          form.reset();
          store.setDiscardConfirmation("");
          store.setSelectedEmployeeId(store.newEmployeeId);
          store.setDialog("");
          store.setViewRecord(true);
        }}
      />
    </FormContainer>
  );
}
