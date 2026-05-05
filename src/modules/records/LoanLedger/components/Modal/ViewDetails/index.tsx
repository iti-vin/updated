import { ActionIcon, ModalProps, Text, Stack, Tooltip } from "@mantine/core";
import { Modal } from "@shared/components";
import { IconRefresh } from "@tabler/icons-react";
import styles from "../../../assets/style/index.module.css";
import { LoanDetails, LoanInformation } from "./components";
import { toTitleCase } from "@shared/utils/sharedUtils";
import { useLoanLedgerStore } from "../../../store";
import { DateTimeUtils } from "@shared/utils/DateTimeUtils";
import { useQuery } from "@tanstack/react-query";
import { LoanLedgerServices } from "../../../service/api";
import Loading from "@shared/components/loading";

interface IViewDetails extends ModalProps {
  opened: boolean;
  onClose: () => void;
}

export default function ViewDetails({ opened, onClose }: IViewDetails) {
  const { viewItems } = useLoanLedgerStore();
  const { isFetching, refetch } = useQuery({
    queryKey: ["loan-ledger-data"],
    queryFn: () => LoanLedgerServices.getLoanFiling(),
    enabled: opened,
    staleTime: 5 * 60 * 1000,
  });

  const handleRefresh = async () => {
    await refetch();
  };

  return (
    <Modal
      size="xl"
      opened={opened}
      onClose={onClose}
      header={
        <div className={styles.headerContainer}>
          <Text className={styles.headerText}>
            Loan Ledger:{" "}
            {`${toTitleCase(viewItems.filing.loanClassification?.name) ?? ""} - ${
              toTitleCase(viewItems.filing.loanType?.name) ?? ""
            } (${DateTimeUtils.getIsoDateWord(viewItems.filing.dateTransaction)})`}{" "}
          </Text>

          <Tooltip label="Refresh">
            <ActionIcon className={styles.iconBtn} onClick={handleRefresh} disabled={isFetching}>
              <IconRefresh className={`${isFetching ? "animate-spin" : ""}`} />
            </ActionIcon>
          </Tooltip>
        </div>
      }>
      <Stack className="h-[700px] flex flex-col  gap-0">
        {isFetching ? (
          <Loading />
        ) : (
          <>
            <LoanInformation /> <LoanDetails />
          </>
        )}
      </Stack>
    </Modal>
  );
}
