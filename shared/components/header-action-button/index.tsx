import { Flex, Text } from "@mantine/core";
import { PanelNavList } from "../../../src/modules/payroll/PayrollDisbursement/constant";
import { Button } from "@shared/components";
import { ReactNode } from "react";

export interface HeaderActionProps {
  label: string;
  leftLabelBtn?: string;
  rightLabelBtn?: string;
  leftOnClick?: () => void;
  rightOnClick?: () => void;
  panel?: PanelNavList;
  leftIcon?: ReactNode;
  rightIcon?: ReactNode;
  leftDisabled?: boolean;
  rightDisabled?: boolean;
}

export function HeaderAction({
  label,
  leftLabelBtn,
  rightLabelBtn,
  leftOnClick,
  rightOnClick,
  leftIcon,
  rightIcon,
  leftDisabled = false,
  rightDisabled = false,
}: HeaderActionProps) {
  const hasLeftBtn = !!leftLabelBtn;
  const hasRightBtn = !!rightLabelBtn;
  const hasAnyBtn = hasLeftBtn || hasRightBtn;

  return (
    <Flex justify="space-between" align="center">
      <Text className="text-[var(--dark-gray)] font-semibold text-[22px]">{label}</Text>

      {hasAnyBtn && (
        <Flex className="gap-4 items-center">
          {hasLeftBtn && (
            <Button variant="outlineBlue" leftSection={leftIcon} disabled={leftDisabled} onClick={leftOnClick}>
              {leftLabelBtn}
            </Button>
          )}
          {hasRightBtn && (
            <Button variant="blue" leftSection={rightIcon} disabled={rightDisabled} onClick={rightOnClick}>
              {rightLabelBtn}
            </Button>
          )}
        </Flex>
      )}
    </Flex>
  );
}
