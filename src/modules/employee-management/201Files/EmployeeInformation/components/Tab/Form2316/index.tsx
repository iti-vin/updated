import { Stack, Tabs } from "@mantine/core";
import PreviousEmployerInformation from "./PreviousEmployerInformation";
import Summary from "./Summary";
import { FORM2316TAB } from "@/modules/employee-management/201Files/EmployeeInformation/assets/enum";
import styles from "../../../assets/styles/insideTabs.module.css";
import NonTaxableCompensation from "./Non-TaxableCompensation";
import TaxableCompensation from "./TaxableCompensation";

export function Form2316() {
  const tabItems = [
    { value: FORM2316TAB.PEI, label: "Previous Employer Information", component: <PreviousEmployerInformation /> },
    { value: FORM2316TAB.SUM, label: "Summary", component: <Summary /> },
    {
      value: FORM2316TAB.NCI,
      label: "Non-Taxable / Exempt Compensation Income",
      component: <NonTaxableCompensation />,
    },
    { value: FORM2316TAB.TCI, label: "Taxable Compensation Income Regular", component: <TaxableCompensation /> },
  ];

  return (
    <Tabs variant="none" defaultValue={FORM2316TAB.PEI} className="h-full">
      <Stack className="h-[8%]">
        <Tabs.List className={styles.tabsList}>
          {tabItems.map((item, index) => (
            <Tabs.Tab key={index} classNames={{ tab: styles.tabLabel }} value={item.value}>
              {item.label}
            </Tabs.Tab>
          ))}
        </Tabs.List>
      </Stack>

      <Stack className="h-[92%] pt-5">
        {tabItems.map((item, index) => (
          <Tabs.Panel key={index} value={item.value} className="h-full">
            <Stack className="h-full gap-6"> {item.component}</Stack>
          </Tabs.Panel>
        ))}
      </Stack>
    </Tabs>
  );
}
