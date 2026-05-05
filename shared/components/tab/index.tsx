import { Tabs } from "@mantine/core";
import { ItabItem } from "./tab.type";
import styles from "./index.module.css";

interface TabModalProps {
  tabs: ItabItem[];
  value?: string;
  defaultValue?: string;
  onChange?: (value: string | null) => void;
}

export default function TabModal({ tabs, defaultValue, value, onChange }: TabModalProps) {
  return (
    <Tabs
      variant="pills"
      defaultValue={defaultValue}
      value={value}
      onChange={onChange}
      className="h-full gap-0 flex flex-col">
      <Tabs.List className={styles.tabList}>
        {tabs.map((tab) => (
          <Tabs.Tab key={tab.value} value={tab.value} classNames={{ tab: styles.tabTab }}>
            {tab.label}
          </Tabs.Tab>
        ))}
      </Tabs.List>

      {tabs.map((tab) => (
        <Tabs.Panel key={tab.value} value={tab.value} className="h-[92%]">
          {tab.component}
        </Tabs.Panel>
      ))}
    </Tabs>
  );
}
