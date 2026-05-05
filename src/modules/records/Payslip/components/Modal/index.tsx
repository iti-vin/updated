import { usePayslipStore } from "../../store";
import MonthlyViewDetails from "./MonthlyViewDetails";
import ThirteenthDetails from "./ThirteenthMonthDetails";

export const MODAL_TYPE = {
  MONTHLY: "MonthlyDetails",
  THIRTEENTHMONTH: "ThirteenthMonth",
} as const;

export default function Modal() {
  const { openDialog, setOpenDialog } = usePayslipStore();
  return (
    <>
      <MonthlyViewDetails opened={openDialog === MODAL_TYPE.MONTHLY} onClose={() => setOpenDialog("")} />
      <ThirteenthDetails opened={openDialog === MODAL_TYPE.THIRTEENTHMONTH} onClose={() => setOpenDialog("")} />
    </>
  );
}
