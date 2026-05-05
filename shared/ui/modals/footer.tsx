import { Stack } from "@mantine/core";
import { Button } from "@shared/components";
import { ReactNode } from "react";

interface ModalFooterButtonProps {
  handleClose: () => void;
  handleSubmit?: () => void;
  labelClose?: ReactNode;
  labelSubmit?: ReactNode;
  disabled?: boolean;
  formId?: string;
}

export default function ModalFooterButton({
  handleClose,
  handleSubmit,
  labelClose = "Close",
  labelSubmit = "Submit",
  disabled,
  formId,
}: ModalFooterButtonProps) {
  return (
    <Stack className="flex flex-row justify-center md:justify-between">
      <Button onClick={handleClose} size="sm" variant="outlineBlue" children={labelClose} />
      <Button
        type="submit"
        size="sm"
        form={formId!}
        variant="gradient"
        onClick={handleSubmit}
        children={labelSubmit}
        disabled={disabled}
      />
    </Stack>
  );
}
