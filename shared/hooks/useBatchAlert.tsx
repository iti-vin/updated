import { useCallback } from "react";

interface UseBatchAlertProps {
  setSuccess: (msg: string) => void;
  setWarning: (msg: string) => void;
}

interface TriggerBatchAlertProps {
  successfulFilings: number;
  failedFilings: number;
  action?: string;
  onSuccess?: () => void;
}

/**
 * @hook useBatchAlert
 * @description Displays batch approval alert messages and runs optional success callback.
 */
export const useBatchAlert = ({ setSuccess, setWarning }: UseBatchAlertProps) => {
  const triggerAlert = useCallback(
    ({ successfulFilings, failedFilings, action = "approved", onSuccess }: TriggerBatchAlertProps) => {
      setSuccess("");
      setWarning("");

      const added = () => {
        let text = "";
        if (failedFilings !== 0) {
          text = `and ${failedFilings} filings doesn't`;
        }
        return text;
      };

      if (successfulFilings >= 1) {
        setSuccess(`The selected ${successfulFilings} request \n filings has been ${action}! ${added()}`);
      }

      if (failedFilings >= 1) {
        setWarning(`The selected ${failedFilings} filings failed to ${action}!`);
      }
      if (onSuccess) onSuccess();
    },
    [setSuccess, setWarning]
  );

  return { triggerAlert };
};
