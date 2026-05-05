import { Badge, BadgeProps } from "@mantine/core";
import styles from "./index.module.css";
import { badgeCapCount } from "shared/assets/data/max-badge-count.json";

export interface IBadge extends BadgeProps {
  label: number;
  isActive: boolean;
}
export default function CustomBadge({ label, isActive = false, ...props }: IBadge) {
  const numericLabel = Number(label);

  if (!Number.isFinite(numericLabel) || numericLabel <= 0) return null;

  return (
    <Badge {...props} className={`${styles.badgeStyle} ${isActive ? styles.badgeActive : styles.badgeInActive}`}>
      {label > badgeCapCount.max ? badgeCapCount.display : label}
    </Badge>
  );
}
