import { DatePickerInput, FormGroup, Select, TextInput } from "@shared/components";
import input from "@shared/assets/data/placeholder.json";
import { FieldType } from "@shared/components/input-fields/text-input";
import { FormContainer } from "@/modules/employee-management/201Files/EmployeeInformation/ui/FormContainer";
import { useEmployeeBuilderJobForm } from "@shared/hooks/useForm/EmployeeBuilderJob";
import { useNewEmployeeContext } from "../context";
import { useFiles201Store } from "@/modules/employee-management/201Files/EmployeeInformation/store";
import { appendFormData } from "@shared/hooks/useAppendForm";
import { queryClient } from "@/services/client";
import { EMQueryName } from "@/modules/employee-management/201Files/EmployeeInformation/queries";
import { ModalName } from "@/modules/employee-management/201Files/EmployeeInformation/constant";
import { useProfileQuery } from "@shared/api/lookups";
import { useEffect } from "react";
import { DiscardConfirmation } from "../../../confirmation";
import { useEmployyeeBuilderJobMutation } from "@/modules/employee-management/201Files/EmployeeInformation/api/mutation";
import { payrollGroupArray, resolveLookupName, unionMemberpArray } from "@shared/utils/sharedUtils";

interface Props {
  form: ReturnType<typeof useEmployeeBuilderJobForm>;
}

export function JobInformationStep({ form }: Props) {
  const store = useFiles201Store();
  const { setFormId, nextStep, setOnSaveAsDraft, setOnSaveProceedNext, setOnDiscard } = useNewEmployeeContext();

  const formId = "job-information-step";

  const { data: profileItem } = useProfileQuery();

  useEffect(() => {
    setFormId(formId);
    setOnSaveAsDraft(form.onSubmit(handleSaveAsDraft));
    setOnSaveProceedNext(form.onSubmit(handleProceedNext));
    setOnDiscard(handleDiscard);

    if (form.isDirty()) return;

    const workInfo = store.newEmployeeData?.recordInformation?.workInformation;

    form.setValues({
      EmploymentStatus: {
        Id: workInfo?.employmentStatus?.id ?? 0,
        Name: workInfo?.employmentStatus?.name ?? "",
      },
      StartDate: workInfo?.dateStart ?? "",
      Organization: {
        Company: {
          Id: workInfo?.company?.id ?? 0,
          Name: workInfo?.company?.name ?? "",
        },
        CompanyEmail: workInfo?.company?.email ?? "",
        Branch: {
          Id: workInfo?.company?.branch?.id ?? 0,
          Name: workInfo?.company?.branch?.name ?? "",
        },
        Division: {
          Id: workInfo?.company?.division?.id ?? 0,
          Name: workInfo?.company?.division?.name ?? "",
        },
        Department: {
          Id: workInfo?.company?.department?.id ?? 0,
          Name: workInfo?.company?.department?.name ?? "",
        },
        Section: {
          Id: workInfo?.company?.section?.id ?? 0,
          Name: workInfo?.company?.section?.name ?? "",
        },
        Position: {
          Id: workInfo?.company?.position?.id ?? 0,
          Name: workInfo?.company?.position?.name ?? "",
        },
        Designation: {
          Id: workInfo?.company?.designation?.id ?? 0,
          Name: workInfo?.company?.designation?.name ?? "",
        },
      },
      AccessNo: workInfo?.accessNo ?? "",
      PayrollGroup: {
        Id: store.newEmployeeData?.recordInformation?.payrollInformation?.payrollGroup?.id ?? 0,
        Name: resolveLookupName(
          payrollGroupArray,
          store.newEmployeeData?.recordInformation?.payrollInformation?.payrollGroup?.id ?? 0
        ),
      },
      Union: {
        Id: workInfo?.union?.id ?? 0,
        Name: resolveLookupName(unionMemberpArray, workInfo?.union?.id ?? 0),
      },
      IsRequiredToLog: workInfo?.isRequiredToLog ?? false,
      Code: store.newEmployeeData?.code ?? "",
      Guid: profileItem?.guid ?? "",
      isComplete: "",
    });
  }, []);

  const { mutate: builderJobMutate } = useEmployyeeBuilderJobMutation({
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [EMQueryName.ERProfileById] });
      form.reset();
      store.setError("");
    },
    id: store.newEmployeeId!,
  });

  const handleProceedNext = (values: typeof form.values) => {
    const formData = new FormData();
    appendFormData(formData, { ...values, isComplete: false });

    builderJobMutate(formData, {
      onSuccess: () => {
        nextStep();
      },
    });
  };

  const handleSaveAsDraft = (values: typeof form.values) => {
    const formData = new FormData();
    appendFormData(formData, { ...values, isComplete: false });

    builderJobMutate(formData, {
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
      store.setDiscardConfirmation(ModalName.EmployeeBuilderJob);
      return;
    }
    store.setSelectedEmployeeId(store.newEmployeeId);
    store.setViewRecord(true);
    store.setDialog("");
    store.setError("");
  };

  return (
    <FormContainer label="Job Information">
      <FormGroup>
        <TextInput
          withAsterisk
          label={input.placeholder.employeeCode.label}
          placeholder={input.placeholder.employeeCode.placeholder}
          key={form.key("Code")}
          {...form.getInputProps("Code")}
        />
        <TextInput
          withAsterisk
          label={input.placeholder.employeeStatus.label}
          placeholder={input.placeholder.employeeStatus.placeholder}
          type={FieldType.LookUp}
          onClickLookUp={() => []}
          key={form.key("EmploymentStatus.Name")}
          {...form.getInputProps("EmploymentStatus.Name")}
        />
      </FormGroup>
      <FormGroup>
        <DatePickerInput
          label={input.placeholder.startDate.label}
          withAsterisk
          value={form.values.StartDate}
          setValue={(iso) => form.setFieldValue("StartDate", iso!)}
          error={form.errors.StartDate}
        />
        <TextInput
          isDisabled
          label={input.placeholder.company.label}
          placeholder={input.placeholder.company.placeholder}
          key={form.key("Organization.Company.Name")}
          {...form.getInputProps("Organization.Company.Name")}
        />
      </FormGroup>
      <FormGroup>
        <TextInput
          withAsterisk
          label={input.placeholder.branch.label}
          placeholder={input.placeholder.branch.placeholder}
          type={FieldType.LookUp}
          onClickLookUp={() => []}
          key={form.key("Organization.Branch.Name")}
          {...form.getInputProps("Organization.Branch.Name")}
        />
        <TextInput
          withAsterisk
          label={input.placeholder.division.label}
          placeholder={input.placeholder.division.placeholder}
          type={FieldType.LookUp}
          onClickLookUp={() => []}
          key={form.key("Organization.Division.Name")}
          {...form.getInputProps("Organization.Division.Name")}
        />
      </FormGroup>
      <FormGroup>
        <TextInput
          withAsterisk
          label={input.placeholder.department.label}
          placeholder={input.placeholder.department.placeholder}
          type={FieldType.LookUp}
          onClickLookUp={() => []}
          key={form.key("Organization.Department.Name")}
          {...form.getInputProps("Organization.Department.Name")}
        />
        <TextInput
          withAsterisk
          label={input.placeholder.section.label}
          placeholder={input.placeholder.section.placeholder}
          type={FieldType.LookUp}
          onClickLookUp={() => []}
          key={form.key("Organization.Section.Name")}
          {...form.getInputProps("Organization.Section.Name")}
        />
      </FormGroup>
      <FormGroup>
        <TextInput
          withAsterisk
          label={input.placeholder.positionLevel.label}
          placeholder={input.placeholder.positionLevel.placeholder}
          type={FieldType.LookUp}
          onClickLookUp={() => []}
          key={form.key("Organization.Position.Name")}
          {...form.getInputProps("Organization.Position.Name")}
        />
        <TextInput
          withAsterisk
          label={input.placeholder.designation.label}
          placeholder={input.placeholder.designation.placeholder}
          type={FieldType.LookUp}
          onClickLookUp={() => []}
          key={form.key("Organization.Designation.Name")}
          {...form.getInputProps("Organization.Designation.Name")}
        />
      </FormGroup>
      <FormGroup>
        <TextInput
          withAsterisk
          label={input.placeholder.accessNumber.label}
          placeholder={input.placeholder.accessNumber.placeholder}
          key={form.key("AccessNo")}
          {...form.getInputProps("AccessNo")}
        />
        <Select
          label={input.placeholder.payrollGroup.label}
          placeholder={input.placeholder.payrollGroup.placeholder}
          allowDeselect={false}
          data={payrollGroupArray}
          value={String(form.values.PayrollGroup.Id)}
          key={form.key("PayrollGroup.Id")}
          {...form.getInputProps("PayrollGroup.Id")}
          onChange={(val) => {
            const selected = payrollGroupArray.find((item) => String(item.value) === val);
            form.setFieldValue("PayrollGroup", {
              Id: Number(val),
              Name: selected?.label ?? "",
            });
          }}
        />
      </FormGroup>
      <FormGroup>
        <Select
          withAsterisk
          label={input.placeholder.unionMember.label}
          placeholder={input.placeholder.unionMember.placeholder}
          allowDeselect={false}
          data={unionMemberpArray}
          value={String(form.values.Union.Id)}
          key={form.key("Union.Id")}
          {...form.getInputProps("Union.Id")}
          onChange={(val) => {
            const selected = unionMemberpArray.find((item) => String(item.value) === val);
            form.setFieldValue("Union", {
              Id: Number(val),
              Name: selected?.label ?? "",
            });
          }}
        />
        <Select
          withAsterisk
          allowDeselect={false}
          label={input.placeholder.requiredToLog.label}
          placeholder={input.placeholder.requiredToLog.placeholder}
          value={String(form.values.IsRequiredToLog)}
          data={[
            { value: "true", label: "Yes" },
            { value: "false", label: "No" },
          ]}
          key={form.key("IsRequiredToLog")}
          {...form.getInputProps("IsRequiredToLog")}
          onChange={(val) => form.setFieldValue("IsRequiredToLog", val === "true")}
        />
      </FormGroup>

      <DiscardConfirmation
        opened={store.isOpenDiscardConfirmation === ModalName.EmployeeBuilderJob}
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
