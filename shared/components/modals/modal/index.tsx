import { ActionIcon, Modal, Stack, Tooltip } from "@mantine/core";
import styles from "./styles.module.css";
import { Upload, X } from "lucide-react";
import { IModal } from "./index.types";
import { bodyClass, footerClass, headerClass, sizeClass } from "./modalClassMap";
import { IconRefresh } from "@tabler/icons-react";
import Loading from "@shared/ui/display/LoadingOverlay";
import { cn } from "@/lib/utils";
import { useMediaQuery } from "@mantine/hooks";

export function StandardModal({
  formProps,
  opened,
  onClose,
  header,
  children,
  footer,
  size = "lg",
  overlayProps = { backgroundOpacity: 0.25 },
  classNames,
  isLoading,
  onLoading,
  onExport,
  canClose = false,
  ...props
}: IModal) {
  const small = useMediaQuery("(max-width: 40em)");

  const handleClose = () => {
    if (!canClose) return;
    onClose();
  };

  return (
    <Modal
      opened={opened}
      onClose={handleClose}
      withCloseButton={false}
      centered
      overlayProps={overlayProps}
      {...props}
      size={small ? "100%" : "auto"}
      // fullScreen={small}
      classNames={{
        content: cn(styles.modalOverrides, classNames?.content),
        body: cn(styles.modalOverrides, classNames?.body),
        inner: cn(styles.modalOverrides, classNames?.inner),
        ...classNames,
      }}
      styles={{
        content: { padding: 0, margin: 0, borderRadius: "16px", boxShadow: "none", maxWidth: "none" },
        body: { padding: 0, margin: 0, borderRadius: "16px" },
      }}>
      <div className={cn(styles.modalBase, sizeClass[size])}>
        <Loading visible={isLoading!} />
        <Stack className="flex flex-col w-full h-full justify-between" gap={0}>
          <div className={cn(styles.headerBase, headerClass[size])}>
            <h1 className={styles.header}>{header}</h1>
            <div className="flex flex-row gap-3">
              {onLoading && (
                <Tooltip label="Refresh">
                  <ActionIcon variant="subtle" onClick={onLoading} disabled={isLoading}>
                    <IconRefresh />
                  </ActionIcon>
                </Tooltip>
              )}
              {onExport && (
                <Tooltip label="Export">
                  <ActionIcon variant="subtle" onClick={onExport} disabled={isLoading}>
                    <Upload />
                  </ActionIcon>
                </Tooltip>
              )}
              <Tooltip label="Close">
                <ActionIcon className={styles.iconBtn} onClick={onClose}>
                  <X />
                </ActionIcon>
              </Tooltip>
            </div>
          </div>

          <div className="w-full h-full overflow-hidden">
            <form {...formProps} className={cn("flex flex-col h-full py-[20px]")}>
              <Stack className={cn(styles.bodyBase, bodyClass[size])}>{children}</Stack>
            </form>
          </div>

          {footer && <div className={cn(styles.footerBase, footerClass[size])}>{footer}</div>}
        </Stack>
      </div>
    </Modal>
  );
}
