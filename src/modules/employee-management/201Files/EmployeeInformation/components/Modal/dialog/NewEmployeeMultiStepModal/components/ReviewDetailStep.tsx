import { Checkbox, Flex, Stack, Text } from "@mantine/core";
import { DatePickerInput, FormGroup, TextInput } from "@shared/components";
import input from "@shared/assets/data/placeholder.json";
import { FormContainer } from "@/modules/employee-management/201Files/EmployeeInformation/ui/FormContainer";
import { GenderSelector, NumberField } from "@/modules/employee-management/201Files/EmployeeInformation/ui";
import { useFiles201Store } from "@/modules/employee-management/201Files/EmployeeInformation/store";
import { useNewEmployeeContext } from "../context";
import { useEmployyeeBuilderCompleteMutation } from "@/modules/employee-management/201Files/EmployeeInformation/api/mutation";
import { queryClient } from "@/services/client";
import { EMQueryName } from "@/modules/employee-management/201Files/EmployeeInformation/queries";
import { ModalName } from "@/modules/employee-management/201Files/EmployeeInformation/constant";
import { useEffect } from "react";
import { DiscardConfirmation } from "../../../confirmation";
import { resolveLookup, paymentModeArray, bankArray, accountTypeArray } from "@shared/utils/sharedUtils";

export function ReviewDetailStep() {
  const store = useFiles201Store();
  const { setFormId, setOnSaveAsDraft, setOnSaveFinish, setOnDiscard } = useNewEmployeeContext();

  const personal = store.newEmployeeData?.personalInformation;
  const workInfo = store.newEmployeeData?.recordInformation?.workInformation;
  const payrollInfo = store.newEmployeeData?.recordInformation?.payrollInformation;

  useEffect(() => {
    setFormId("review-detail-step");
    setOnSaveAsDraft(handleSaveAsDraft);
    setOnSaveFinish(handleFinish);
    setOnDiscard(handleDiscard);
  }, []);

  const { mutate: builderCompleteMutate } = useEmployyeeBuilderCompleteMutation({
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [EMQueryName.ERProfileById] });
      store.setError("");
    },
    id: store.newEmployeeId!,
  });

  const handleFinish = () => {
    builderCompleteMutate(undefined, {
      onSuccess: (data) => {
        store.setNewEmployeeData(data);
        store.setSelectedEmployeeId(data.id);
        store.setViewRecord(true);
        store.setDialog("");
      },
    });
  };

  const handleSaveAsDraft = () => {
    builderCompleteMutate(undefined, {
      onSuccess: (data) => {
        store.setNewEmployeeData(data);
        store.setSelectedEmployeeId(data.id);
        store.setViewRecord(true);
        store.setDialog("");
      },
    });
  };

  const handleDiscard = () => {
    if (store.newEmployeeData) {
      store.setDiscardConfirmation(ModalName.EmployeeBuilderComplete);
      return;
    }
    store.setSelectedEmployeeId(store.newEmployeeId);
    store.setViewRecord(true);
    store.setDialog("");
    store.setError("");
  };

  return (
    <Stack>
      <FormContainer label="Basic Information">
        <FormGroup>
          <TextInput isDisabled label={input.placeholder.lastName.label} value={personal?.name?.lastName ?? ""} />
          <TextInput isDisabled label={input.placeholder.firstName.label} value={personal?.name?.firstName ?? ""} />
          <TextInput isDisabled label={input.placeholder.middleName.label} value={personal?.name?.middleName ?? ""} />
          <TextInput isDisabled label={input.placeholder.suffix.label} value={personal?.name?.suffix ?? ""} />
        </FormGroup>
        <FormGroup>
          <GenderSelector
            disabled
            label="Gender"
            data={[
              { label: "Male", value: "male" },
              { label: "Female", value: "female" },
            ]}
            value={String(personal?.gender?.id ?? "")}
          />
          <DatePickerInput
            disabled
            label={input.placeholder.dateOfBirth.label}
            value={personal?.birthDate ?? ""}
            setValue={() => {}}
          />
          <TextInput isDisabled label={input.placeholder.placeOfBirth.label} value={personal?.birthPlace ?? ""} />
          <TextInput isDisabled label={input.placeholder.civilStatus.label} value={personal?.civilStatus?.name ?? ""} />
        </FormGroup>
        <FormGroup>
          <TextInput isDisabled label={input.placeholder.citizenship.label} value={personal?.citizenship?.name ?? ""} />
          <TextInput isDisabled label={input.placeholder.religion.label} value={personal?.religion?.name ?? ""} />
          <TextInput isDisabled label={input.placeholder.bloodType.label} value={personal?.bloodType?.name ?? ""} />
          <Flex className="gap-4 w-full">
            <NumberField disabled label="Weight" unit="kg" value={String(personal?.weight ?? "")} />
            <NumberField disabled label="Height" unit="cm" value={String(personal?.height ?? "")} />
          </Flex>
        </FormGroup>
      </FormContainer>

      <FormContainer label="Contact Information">
        <TextInput isDisabled label={input.placeholder.mobileNumber.label} value={personal?.contact?.mobileNo ?? ""} />
        <TextInput
          isDisabled
          label={input.placeholder.telephoneNumber.label}
          value={personal?.contact?.telephoneNo ?? ""}
        />
        <TextInput isDisabled label={input.placeholder.emailAddress.label} value={personal?.contact?.email ?? ""} />
      </FormContainer>

      <FormContainer label="Address Information">
        <Text children="Present Address" className="text-[var(--dark-gray)]" />
        <FormGroup>
          <TextInput isDisabled label={input.placeholder.houseNumber.label} value={personal?.address?.home ?? ""} />
          <TextInput isDisabled label={input.placeholder.streetName.label} value="" />
          <TextInput isDisabled label={input.placeholder.subdivision.label} value="" />
          <TextInput isDisabled label={input.placeholder.barangay.label} value="" />
        </FormGroup>
        <FormGroup>
          <TextInput isDisabled label={input.placeholder.city.label} value="" />
          <TextInput
            isDisabled
            label={input.placeholder.zipCode.label}
            value={personal?.address?.homeZipCode?.name ?? ""}
          />
        </FormGroup>
        <Flex className="items-center gap-4">
          <Text children="Permanent Address" className="text-[var(--dark-gray)]" />
          <Checkbox label="Same as above" disabled />
        </Flex>
      </FormContainer>

      <FormContainer label="Job Information">
        <FormGroup>
          <TextInput
            isDisabled
            label={input.placeholder.employeeCode.label}
            value={store.newEmployeeData?.code ?? ""}
          />
          <TextInput
            isDisabled
            label={input.placeholder.employeeStatus.label}
            value={workInfo?.employmentStatus?.name ?? ""}
          />
        </FormGroup>
        <FormGroup>
          <DatePickerInput
            disabled
            label={input.placeholder.startDate.label}
            value={workInfo?.dateStart ?? ""}
            setValue={() => {}}
          />
          <TextInput isDisabled label={input.placeholder.company.label} value={workInfo?.company?.name ?? ""} />
        </FormGroup>
        <FormGroup>
          <TextInput isDisabled label={input.placeholder.branch.label} value={workInfo?.company?.branch?.name ?? ""} />
          <TextInput
            isDisabled
            label={input.placeholder.division.label}
            value={workInfo?.company?.division?.name ?? ""}
          />
        </FormGroup>
        <FormGroup>
          <TextInput
            isDisabled
            label={input.placeholder.department.label}
            value={workInfo?.company?.department?.name ?? ""}
          />
          <TextInput
            isDisabled
            label={input.placeholder.section.label}
            value={workInfo?.company?.section?.name ?? ""}
          />
        </FormGroup>
        <FormGroup>
          <TextInput
            isDisabled
            label={input.placeholder.positionLevel.label}
            value={workInfo?.company?.position?.name ?? ""}
          />
          <TextInput
            isDisabled
            label={input.placeholder.designation.label}
            value={workInfo?.company?.designation?.name ?? ""}
          />
        </FormGroup>
        <FormGroup>
          <TextInput isDisabled label={input.placeholder.accessNumber.label} value={workInfo?.accessNo ?? ""} />
          <TextInput
            isDisabled
            label={input.placeholder.payrollGroup.label}
            value={payrollInfo?.payrollGroup?.name ?? ""}
          />
        </FormGroup>
        <FormGroup>
          <TextInput isDisabled label={input.placeholder.unionMember.label} value={workInfo?.union?.name ?? ""} />
          <TextInput
            isDisabled
            label={input.placeholder.requiredToLog.label}
            value={workInfo?.isRequiredToLog ? "Yes" : "No"}
          />
        </FormGroup>
      </FormContainer>

      <FormContainer label="Payroll Information">
        <FormGroup>
          <TextInput
            isDisabled
            label={input.placeholder.paymentScheme.label}
            value={resolveLookup(accountTypeArray, payrollInfo?.paymentScheme?.id ?? 0).Name}
          />
          <TextInput
            isDisabled
            label={input.placeholder.paymentFrequency.label}
            value={resolveLookup(accountTypeArray, payrollInfo?.paymentFrequency?.id ?? 0).Name}
          />
        </FormGroup>
        <FormGroup>
          <TextInput
            isDisabled
            label={input.placeholder.monthlyRate.label}
            value={String(payrollInfo?.salaryInformation?.monthly ?? "")}
          />
          <TextInput
            isDisabled
            label={input.placeholder.dailyRate.label}
            value={String(payrollInfo?.salaryInformation?.daily ?? "")}
          />
        </FormGroup>
        <FormGroup>
          <TextInput
            isDisabled
            label={input.placeholder.taxExemption.label}
            value={resolveLookup(accountTypeArray, payrollInfo?.taxExemption?.id ?? 0).Name}
          />
          <TextInput
            isDisabled
            label={input.placeholder.payrollParameter.label}
            value={payrollInfo?.payrollParameter?.name ?? ""}
          />
        </FormGroup>
        <FormGroup>
          <TextInput
            isDisabled
            label={input.placeholder.paymentMode.label}
            value={resolveLookup(paymentModeArray, payrollInfo?.paymentMode?.id ?? 0).Name}
          />
          <TextInput
            isDisabled
            label={input.placeholder.bank.label}
            value={resolveLookup(bankArray, payrollInfo?.bank?.id ?? 0).Name}
          />
        </FormGroup>
        <FormGroup>
          <TextInput
            isDisabled
            label={input.placeholder.accountType.label}
            value={resolveLookup(accountTypeArray, payrollInfo?.bankAccountType?.id ?? 0).Name}
          />
          <TextInput
            isDisabled
            label={input.placeholder.accessNumber.label}
            value={payrollInfo?.bankAccountType?.accountNo ?? ""}
          />
        </FormGroup>
      </FormContainer>

      <DiscardConfirmation
        opened={store.isOpenDiscardConfirmation === ModalName.EmployeeBuilderComplete}
        onHandleDiscard={() => {
          store.setDiscardConfirmation("");
          store.setSelectedEmployeeId(store.newEmployeeId);
          store.setDialog("");
          store.setViewRecord(true);
        }}
      />
    </Stack>
  );
}
