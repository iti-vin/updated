import { Flex } from "@mantine/core";
import { Container } from "../../../../../../../../../shared/components/container";
import { TextArea, TextInput } from "@shared/components";
import { StatusField } from "./StatusField";

export function OverviewTab() {
  return (
    <Flex gap={24}>
      <Container label="General Information">
        <TextInput size="md" label="Income and Deduction Name" placeholder="unavailable" isDisabled readOnly />
        <TextInput size="md" label="Cutoff Period" placeholder="unavailable" isDisabled readOnly />
        <TextInput size="md" label="Coverage Dates" placeholder="unavailable" isDisabled readOnly />
        <TextInput size="md" label="Payroll Group" placeholder="unavailable" isDisabled readOnly />
        <TextInput size="md" label="PayDate" placeholder="unavailable" isDisabled readOnly />
        <TextArea label="Remarks" placeholder="unavailable" isDisabled readOnly showCharNum={false} />
      </Container>
      <Container label="Detailed Information">
        <StatusField label="Status" value="Posted" />
        <TextInput label="Detailed Information" placeholder="unavailable" isDisabled readOnly />
        <Flex gap={12}>
          <TextInput size="md" className="w-full" label="Document No." placeholder="unavailable" isDisabled readOnly />
          <TextInput
            size="md"
            className="w-full"
            label="Transaction Date"
            placeholder="unavailable"
            isDisabled
            readOnly
          />
        </Flex>
        <TextInput size="md" label="Approved Date" placeholder="unavailable" isDisabled readOnly />
      </Container>
    </Flex>
  );
}
