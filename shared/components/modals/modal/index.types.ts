import { ModalProps } from "@mantine/core";
import { FormHTMLAttributes, ReactNode } from "react";

export interface IModal extends ModalProps {
  header: ReactNode;
  footer?: ReactNode;
  size?: "xs" | "sm" | "md" | "lg" | "xl" | "lookup";
  formProps?: FormHTMLAttributes<HTMLFormElement>;
  isLoading?: boolean;
  onLoading?: () => void;
  onExport?: () => void;
  canClose?: boolean;
}
