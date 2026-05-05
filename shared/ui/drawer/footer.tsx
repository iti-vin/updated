import { Stack } from "@mantine/core";
import { Button } from "@shared/components";
import { ReactNode } from "react";

interface ModalFooterButtonProps {
  handleClear: () => void;
  labelClose?: ReactNode;
  labelSubmit?: ReactNode;
}

export default function DrawerFooterButtons({
  handleClear,
  labelClose = "Clear",
  labelSubmit = "Apply",
}: ModalFooterButtonProps) {
  return (
    <Stack className="flex flex-row justify-center md:justify-between w-full">
      <Button onClick={handleClear} variant="outlineBlue" size="xs" className="w-full" children={labelClose} />
      <Button variant="gradient" type="submit" size="xs" className="w-full" children={labelSubmit} />
    </Stack>
  );
}
