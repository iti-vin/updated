import { ScrollArea, Stack, Tabs } from "@mantine/core";
import { ReactNode } from "react";
import styles from "../../assets/tabStyle.module.css";

export interface ProfileTabProps {
  key: string;
  label: string;
  element: ReactNode;
}

interface Props {
  tabs: ProfileTabProps[];
  defaultValue: string;
}

export function ProfileTab({ ...props }: Props) {
  return (
    <Tabs defaultValue={props.defaultValue}>
      <Tabs.List className={styles.tabList}>
        {props.tabs.map((item, index) => (
          <Tabs.Tab
            key={index}
            classNames={{
              tab: styles.tabTab,
            }}
            value={item.key}>
            {item.label}
          </Tabs.Tab>
        ))}
      </Tabs.List>

      {props.tabs.map((item, index) => (
        <Tabs.Panel key={index} value={item.key} className="py-6">
          <ScrollArea h={350}>
            <Stack className="gap-6"> {item.element}</Stack>
          </ScrollArea>
        </Tabs.Panel>
      ))}
    </Tabs>
  );
}
