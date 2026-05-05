/**
 * @version    HRDotNet(v.2.0.0)
 * @author     Hersvin Fred De La Cruz Labastida
 */

export interface ModalProps {
  opened: boolean;
  onClose: () => void;
  buttonClose?: () => void;
}

export interface ApplicationModalProps<
  T extends {
    editForm?: unknown;
    onBehalfForm?: unknown;
    newForm?: unknown;
  } = {},
> {
  panel?: "FILINGS" | "REQUEST" | "REVIEWAL" | "APPROVAL";
  opened: boolean;
  onClose?: () => void;
  onEndorse?: () => void;
  onApprove?: () => void;
  onCancel?: () => void;

  editForm?: T["editForm"];
  onBehalfForm?: T["onBehalfForm"];
  newForm?: T["newForm"];
}
