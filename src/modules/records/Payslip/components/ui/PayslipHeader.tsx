import Header from "@/layout/main/container/header";
import { usePayslipStore } from "../../store";
import { usePayslipContext } from "../../context";

export default function PayslipHeader() {
  const { activeTab } = usePayslipStore();
  const { payslipTab } = usePayslipContext();

  const panelLabel = payslipTab.find((item) => item.key === activeTab)?.label ?? "";

  return <Header title={panelLabel} />;
}
