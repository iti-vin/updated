import { useLoanLedgerStore } from "../../store";
import ViewDetails from "./ViewDetails";

export default function Modal() {
  const { openDialog, setOpenDialog } = useLoanLedgerStore();
  return <ViewDetails opened={openDialog === "ViewDetails"} onClose={() => setOpenDialog("")} />;
}
