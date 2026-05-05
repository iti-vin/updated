import { Box, Card, Stack, Table, Text } from "@mantine/core";
import styles from "../../../../assets/style/index.module.css";
import { useLoanLedgerStore } from "@/modules/records/LoanLedger/store";
import { DateTimeUtils } from "@shared/utils/DateTimeUtils";
import { toTitleCase } from "@shared/utils/sharedUtils";
import { useQuery } from "@tanstack/react-query";
import { LoanLedgerServices } from "@/modules/records/LoanLedger/service/api";
import { LoanLedger } from "@/modules/records/LoanLedger/models/response/loanLedger";

export default function LoanDetails() {
  const { viewItems } = useLoanLedgerStore();

  const rows = viewItems?.filing?.paymentHistory?.length > 0 ? viewItems.filing.paymentHistory : [viewItems?.filing];

  const { data: dataCols } = useQuery<LoanLedger>({
    queryKey: ["loanFiling"],
    queryFn: () => LoanLedgerServices.getLoanLedger(),
  });

  return (
    <Card className={styles.loanDetailsContainer}>
      <Stack className="flex flex-col h-full">
        <Box className="flex flex-col flex-1 min-h-0">
          <Text className={styles.loanDetailsHeader}>Loan Details</Text>
          <Box className={`${styles.loanDetailsTableBox} flex-1 overflow-auto`}>
            <Table>
              <Table.Thead className="sticky top-0">
                <Table.Tr className={styles.loanDetailsTrThead}>
                  {dataCols?.loanDetailsCols &&
                    Object.entries(dataCols.loanDetailsCols).map(([key, label]) => (
                      <Table.Th key={key} className={styles.loanDetailsTh}>
                        {label}
                      </Table.Th>
                    ))}
                </Table.Tr>
              </Table.Thead>

              <Table.Tbody>
                {rows?.map((item: any, index: number) => (
                  <Table.Tr key={index} className={styles.loanDetailsTr}>
                    <Table.Td className={styles.loanDetailsTd}>{index + 1}</Table.Td>
                    <Table.Td className={styles.loanDetailsTd}>
                      {DateTimeUtils.getIsoDateWord(item.dateTransaction) ||
                        DateTimeUtils.getIsoDateWord(item.dateGranted) ||
                        "--"}
                    </Table.Td>
                    <Table.Td className={styles.loanDetailsTd}>
                      {item.documentNo || item.existingDocument?.documentNo || "--"}
                    </Table.Td>
                    <Table.Td className={styles.loanDetailsTd}>
                      {item.principalBalance ?? item.loanAmount ?? "--"}
                    </Table.Td>
                    <Table.Td className={styles.loanDetailsTd}>{item.payment ?? item.disbursedAmount ?? "--"}</Table.Td>
                    <Table.Td className={styles.loanDetailsTd}>{item.runningBalance ?? item.balance ?? "--"}</Table.Td>
                    <Table.Td className={styles.loanDetailsTd}>
                      {toTitleCase(item.remarks || item.reason || item.description || "") || "--"}
                    </Table.Td>
                  </Table.Tr>
                ))}
              </Table.Tbody>
            </Table>
          </Box>
        </Box>
      </Stack>
    </Card>
  );
}
