import { Box, Card, Flex, Grid, Stack, Text } from "@mantine/core";
import { TextInput } from "@shared/components";
import styles from "../../../../assets/style/index.module.css";
import { statusColors } from "@shared/assets/types/Global";
import { useLoanLedgerStore } from "@/modules/records/LoanLedger/store";
import { toTitleCase } from "@shared/utils/sharedUtils";
import { DateTimeUtils } from "@shared/utils/DateTimeUtils";

export default function LoanInformation() {
  const { viewItems } = useLoanLedgerStore();
  const filing = viewItems?.filing;

  if (!filing) return null;

  const statusInfo = statusColors.find((item) => item.status === filing.filingStatus.name) || {
    status: "Unknown",
    color: "gray",
  };

  return (
    <Card className={styles.cardBorder}>
      <Stack>
        <Text className={styles.cardHeader}>Loan Information</Text>

        <Grid columns={12} className="w-full">
          <Grid.Col span={3}>
            <TextInput label="Document No" value={filing.documentNo} isDisabled={true} readOnly />
          </Grid.Col>
          <Grid.Col span={3}>
            <TextInput
              label="Transaction Date"
              value={DateTimeUtils.getIsoDateWord(filing.dateTransaction)}
              isDisabled={true}
              readOnly
            />
          </Grid.Col>
          <Grid.Col span={3}>
            <TextInput
              label="Loan Classification-Type"
              value={`${toTitleCase(filing.loanClassification?.name) ?? ""} - ${
                toTitleCase(filing.loanType?.name) ?? ""
              }`}
              isDisabled={true}
              readOnly
            />
          </Grid.Col>
          <Grid.Col span={3}>
            <Stack gap={0}>
              <Text className="text-[#6D6D6D]">Status</Text>
              <Box
                bg={statusInfo.color}
                className="text-white text-sm leading-[21px] rounded-lg flex items-center px-4 py-[9px]">
                {filing.filingStatus.name}
              </Box>
            </Stack>
          </Grid.Col>
        </Grid>

        <Flex gap={16} className="w-full">
          <TextInput
            label="Loan Amount"
            value={filing.loanAmount.toLocaleString("en-US", { minimumFractionDigits: 2 })}
            isDisabled={true}
            readOnly
          />
          <TextInput
            label="Amount Disbursed"
            value={filing.disbursedAmount.toLocaleString("en-US", { minimumFractionDigits: 2 })}
            isDisabled={true}
            readOnly
          />
          <TextInput
            label="Monthly Installment"
            value={filing.perMonth.toLocaleString("en-US", { minimumFractionDigits: 2 })}
            isDisabled={true}
            readOnly
          />
          <TextInput
            label="Running Balance"
            value={filing.balance.toLocaleString("en-US", { minimumFractionDigits: 2 })}
            isDisabled={true}
            readOnly
          />
        </Flex>

        <Flex gap={16} className="w-full">
          <TextInput label="Terms" value={filing.terms.toString()} isDisabled={true} readOnly />
          <TextInput label="Cycle" value={filing.cycle?.name ?? ""} isDisabled={true} readOnly />
          <TextInput label="Reference No" value={filing.referenceNo} isDisabled={true} readOnly />
          <TextInput label="Description" value={filing.description} isDisabled={true} readOnly />
        </Flex>
      </Stack>
    </Card>
  );
}
