import { ModalProps } from "@mantine/core";
import { BatchStatus } from "@shared/assets/types/Global";
import Alert from "@shared/ui/modals/alert";

interface AlertProps extends ModalProps {
  size?: string;
  radius?: string | number;
  headerTitle?: string;
  successFilings?: string;
  failedFilings?: string;
  count: number;
  type: string;
  status: BatchStatus;
}

export default function Batch({ opened, onClose, count, type, failedFilings, successFilings, status }: AlertProps) {
  if (!opened) return null;

  const requestLabel = count > 1 ? "requests" : "request";

  const variant = status === BatchStatus.Failed ? "danger" : status === BatchStatus.Partial ? "warning" : "success";

  const dynamicTitle = (() => {
    if (status === BatchStatus.Failed) return `${type} Failed`;
    if (status === BatchStatus.Partial) return `Successful ${type}`;
    return `Successfully ${type}`;
  })();

  return (
    <Alert
      opened={opened}
      onClose={onClose}
      variant={variant}
      title={dynamicTitle}
      description={
        <div className="text-center space-y-1">
          {status === BatchStatus.Partial ? (
            <>
              <div>
                The selected{" "}
                <span className="font-semibold">
                  {count} {requestLabel}
                </span>{" "}
                has been processed:
              </div>
              {successFilings && <div className="text-[var(--dark-gray)] font-medium">{successFilings}</div>}
              {failedFilings && <div className="text-[var(--dark-gray)] font-medium">{failedFilings}</div>}
            </>
          ) : (
            <div>
              The selected{" "}
              <span className="font-semibold">
                {count} {requestLabel}
              </span>{" "}
              {status === BatchStatus.Success
                ? `has been successfully ${type.toLowerCase()}.`
                : `has failed to be ${type.toLowerCase()}.`}
            </div>
          )}
        </div>
      }
      confirm={{ onClick: onClose, title: "Done" }}
    />
  );
}
