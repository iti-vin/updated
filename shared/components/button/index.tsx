import { forwardRef } from "react";
import { Loader2 } from "lucide-react";
import button from "./index.module.css";
import { Button as MantineButton } from "@mantine/core";
import type { ButtonProps as MantineButtonProps } from "@mantine/core";

import { cn } from "@/lib/utils";
import useResponsive from "@shared/hooks/useResponsive";

interface IButtonProps extends MantineButtonProps {
  variant?:
    | "blue"
    | "yellow"
    | "red"
    | "orange"
    | "dark"
    | "ghost"
    | "outline"
    | "gradient"
    | "outlineBlue"
    | "outlineGray";
  size?: "xs" | "sm" | "md" | "lg";
  isLoading?: boolean;
  labelClassName?: string;
  type?: "button" | "submit" | "reset" | undefined;
  onClick?: React.MouseEventHandler<HTMLButtonElement>;
  form?: string | undefined;
}

const variantClasses: Record<string, string> = {
  gradient: button.gradient,
  blue: button.blue,
  yellow: button.yellow,
  red: button.red,
  orange: button.orange,
  dark: button.dark,
  ghost: button.ghost,
  outline: button.outline,
  outlineBlue: button.outlineBlue,
  outlineGray: button.outlineGray,
};

const sizeClasses = {
  xs: "h-[35px] text-[13px] py-[8px]",
  sm: "h-[40px] text-[13.5px] py-[12px]",
  md: "h-[48px] text-[14px] py-[14px]",
  lg: "h-[54px] text-[14.5px] py-[16px]",
};

export const Button = forwardRef<HTMLButtonElement, IButtonProps>(
  (
    {
      className,
      variant = "primary",
      size = "md",
      type,
      isLoading = false,
      children,
      labelClassName,
      onClick,
      form,
      ...props
    },
    ref
  ) => {
    const baseClasses = button.base;

    const { isSmallHeight, isSmallWidth } = useResponsive();

    const computedSize = isSmallHeight || isSmallWidth ? "sm" : size;

    return (
      <MantineButton
        onClick={onClick}
        {...props}
        form={form}
        type={type}
        ref={ref}
        className={cn(baseClasses, variantClasses[variant], sizeClasses[computedSize], className)}>
        {isLoading ? <Loader2 className="animate-spin h-5 w-5" /> : <p className={labelClassName}>{children}</p>}
      </MantineButton>
    );
  }
);

Button.displayName = "Button";
