import { Flex, Pill, PillProps, Text } from "@mantine/core";
import styles from "./filter.module.css";
import { ReactNode } from "react";

interface IFilter extends PillProps {
  title?: string;
  children: ReactNode;
  onRemove: () => void;
}

export default function FilterPill({ title, children, onRemove }: IFilter) {
  return (
    <Flex className={styles.flexRow} align="center" gap={2}>
      {title && <Text className={styles.text}>{title}</Text>}
      <Pill className={styles.pill} withRemoveButton onRemove={onRemove}>
        {children}
      </Pill>
    </Flex>
  );
}
