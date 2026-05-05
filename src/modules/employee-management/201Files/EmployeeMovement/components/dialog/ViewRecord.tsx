/**
 * @version    HRDotNet(v.2.0.0)
 * @author     Hersvin Fred De La Cruz Labastida
 */

import { Flex, ModalProps, Stack, Text } from "@mantine/core";

import { Modal, TextInput } from "@shared/components";
import ModalContainer from "@shared/ui/container/ModalContainer";
import { useEmployeeMovementStore } from "../../store";
import { DateTimeUtils } from "@shared/utils/DateTimeUtils";

interface ViewRecordProps extends ModalProps {
  handleSubmit?: () => void;
  form?: any;
}

export default function EmployeeMovementViewRecord(props: ViewRecordProps) {
  const { viewItems } = useEmployeeMovementStore();

  return (
    <Modal
      size="lg"
      centered
      opened={props.opened}
      onClose={props.onClose}
      header="Employee Movement: Abella, Maria Cruz"
      formProps={{ onSubmit: undefined, id: "new-payroll-processing" }}>
      <ModalContainer>
        <Flex gap={30} direction="column" className="w-full h-full">
          <Flex gap={30} direction="row" className="w-full h-full">
            <Stack className="w-full md:w-1/2 flex flex-col gap-2 items-start justify-between border-solid border-0.5 border-[#6d6d6d] p-6 rounded-lg h-auto">
              <Text className="text-[#6D6D6D] font-semibold text-lg poppins mb-2">General Information</Text>
              <Flex className="w-full h-full" direction="column" gap={20}>
                <TextInput
                  label="Employee Code"
                  placeholder={viewItems.code}
                  size={"md"}
                  onChange={() => {}}
                  radius={8}
                  className="w-full"
                  disabled
                />
                <TextInput
                  label="Employee Name"
                  placeholder={viewItems.name}
                  size={"md"}
                  onChange={() => {}}
                  radius={8}
                  className="w-full"
                  disabled
                />
              </Flex>
            </Stack>
            <Stack className="w-full md:w-1/2 flex flex-col gap-2 items-start justify-between border-solid border-0.5 border-[#6d6d6d] p-6 rounded-lg h-auto">
              <Text className="text-[#6D6D6D] font-semibold text-lg poppins mb-2">Detailed Information</Text>
              <Flex className="w-full h-full" direction="column" gap={20}>
                <TextInput
                  label="Document No"
                  placeholder={viewItems.movement.documentNo}
                  size={"md"}
                  radius={8}
                  className="w-full"
                  disabled
                />
                <TextInput
                  label="Transaction Date"
                  placeholder={DateTimeUtils.dateDefaultToHalfMonthWord(viewItems.movement.dateTransaction)}
                  size={"md"}
                  onChange={() => {}}
                  radius={8}
                  className="w-full"
                  disabled
                />
              </Flex>
            </Stack>
          </Flex>
          <Stack className="w-full h-fit border-solid border-0.5 border-[#6d6d6d] p-6 rounded-lg">
            <Text className="text-[#6D6D6D] font-semibold text-lg poppins mb-2">Correction</Text>
            <Flex className="w-full h-full" direction="column" gap={20}>
              <Flex className="w-full h-full" gap={20}>
                <TextInput
                  label="Current Employee Status"
                  placeholder="Probationary"
                  size={"md"}
                  onChange={() => {}}
                  radius={8}
                  className="w-full"
                  disabled
                />
                <TextInput
                  label="New Employment Status"
                  placeholder="Regular"
                  size={"md"}
                  onChange={() => {}}
                  radius={8}
                  className="w-full"
                  disabled
                />
              </Flex>
              <Flex className="w-full h-full" gap={20}>
                <TextInput
                  label="Current Start Date"
                  placeholder="May 13, 2025"
                  size={"md"}
                  onChange={() => {}}
                  radius={8}
                  className="w-full"
                  disabled
                />
                <TextInput
                  label="New Start Date"
                  placeholder="May 15, 2025"
                  size={"md"}
                  onChange={() => {}}
                  radius={8}
                  className="w-full"
                  disabled
                />
              </Flex>
              <Flex className="w-full h-full" gap={20}>
                <TextInput
                  label="Current Payment Scheme"
                  placeholder="Semi Monthly"
                  size={"md"}
                  onChange={() => {}}
                  radius={8}
                  className="w-full"
                  disabled
                />
                <TextInput
                  label="New Payment Scheme"
                  placeholder="Monthly"
                  size={"md"}
                  onChange={() => {}}
                  radius={8}
                  className="w-full"
                  disabled
                />
              </Flex>
              <Flex className="w-full h-full" gap={20}>
                <TextInput
                  label="Current Payment Frequency"
                  placeholder="Semi Monthly"
                  size={"md"}
                  onChange={() => {}}
                  radius={8}
                  className="w-full"
                  disabled
                />
                <TextInput
                  label="New Payment Frequency"
                  placeholder="Monthly"
                  size={"md"}
                  onChange={() => {}}
                  radius={8}
                  className="w-full"
                  disabled
                />
              </Flex>
              <Flex className="w-full h-full" gap={20}>
                <TextInput
                  label="Current Tax Exemption"
                  placeholder="Semi Monthly"
                  size={"md"}
                  onChange={() => {}}
                  radius={8}
                  className="w-full"
                  disabled
                />
                <TextInput
                  label="New Tax Exemption"
                  placeholder="Monthly"
                  size={"md"}
                  onChange={() => {}}
                  radius={8}
                  className="w-full"
                  disabled
                />
              </Flex>
              <Flex className="w-full h-full" gap={20}>
                <TextInput
                  label="Current Payroll Parameter"
                  placeholder="Monthly"
                  size={"md"}
                  onChange={() => {}}
                  radius={8}
                  className="w-full"
                  disabled
                />
                <TextInput
                  label="New Payroll Parameter"
                  placeholder="Semi Monthly"
                  size={"md"}
                  onChange={() => {}}
                  radius={8}
                  className="w-full"
                  disabled
                />
              </Flex>
            </Flex>
          </Stack>
        </Flex>
      </ModalContainer>
    </Modal>
  );
}
