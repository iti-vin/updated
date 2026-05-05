/**
 * @version    HRDotNet(v.2.0.0)
 * @author     Hersvin Fred De La Cruz Labastida
 */

import { Flex } from "@mantine/core";
import { FilingStatus, Panel, PanelNavList } from "@shared/assets/types/Global";
import { Button } from "@shared/components";
import { useAuthGlobalStore } from "@shared/store/auth";
import { useCurrentCutoff } from "@shared/api/lookups";

interface ButtonBuilderProps {
  panel: Panel;
  filingStatus: string;
  filingDate?: string | null;
  onHandleSingleCancel: () => void;
  onHandleEditRequest: () => void;
  onHandleSingleEndorse?: () => void;
  onHandleSingleApprove?: () => void;
  hide?: {
    approve: boolean;
    endorse: boolean;
    edit: boolean;
    cancel: boolean;
  };
}

/**
 * @const       ESSButton
 * @description render button based on the panel and filing status
 * @return      {Button} dynamically return button
 */
const ESSButton: React.FC<ButtonBuilderProps> = ({
  panel,
  filingStatus,
  filingDate,
  onHandleSingleCancel,
  onHandleEditRequest,
  onHandleSingleEndorse,
  onHandleSingleApprove,
  hide,
}) => {
  const { jwt } = useAuthGlobalStore();

  const { data } = useCurrentCutoff();
  const cutoffFrom = data?.dateRange.dateFrom;
  const cutoffTo = data?.dateRange.dateTo;

  // Convert all to Date objects safely
  const dateFiled = new Date(filingDate!);
  const rangeFrom = cutoffFrom ? new Date(cutoffFrom) : null;
  const rangeTo = cutoffTo ? new Date(cutoffTo) : null;

  const isWithinRange = rangeFrom && rangeTo && dateFiled >= rangeFrom && dateFiled <= rangeTo;

  switch (panel) {
    case PanelNavList.Request:
      switch (filingStatus) {
        case FilingStatus.Filed:
          return (
            <Flex gap={16}>
              {!hide?.cancel && (
                <Button variant="outlineBlue" size="sm" onClick={onHandleSingleCancel} children="Cancel Request" />
              )}
              {!hide?.edit &&
                (filingStatus === FilingStatus.Filed || filingStatus === FilingStatus.Reviewed) &&
                (filingDate != null ? isWithinRange : true) && (
                  <Button variant="gradient" size="sm" onClick={onHandleEditRequest} children="Edit Request" />
                )}
            </Flex>
          );
        case FilingStatus.Reviewed:
          return (
            !hide?.cancel && (
              <Button variant="outlineBlue" size="sm" onClick={onHandleSingleCancel} children="Cancel Request" />
            )
          );
        case FilingStatus.Approved:
          return (
            !hide?.cancel && (
              <Button variant="outlineBlue" size="sm" onClick={onHandleSingleCancel} children="Cancel Request" />
            )
          );
        case FilingStatus.Cancelled:
      }
      break;

    case PanelNavList.Reviewal:
      return (
        <Flex gap={16}>
          {!hide?.cancel && filingStatus === FilingStatus.Filed && (
            <Button variant="outlineBlue" size="sm" onClick={onHandleSingleCancel} children="Cancel Request" />
          )}
          {!hide?.endorse && filingStatus === FilingStatus.Filed && (filingDate != null ? isWithinRange : true) && (
            <Button variant="gradient" size="sm" onClick={onHandleSingleEndorse} children="Endorse Request" />
          )}
        </Flex>
      );

    case PanelNavList.Approval:
      return (
        <Flex gap={16}>
          {!hide?.cancel && filingStatus != FilingStatus.Cancelled && (
            <Button variant="outlineBlue" size="sm" onClick={onHandleSingleCancel} children="Cancel Request" />
          )}
          {!hide?.approve &&
            (filingStatus === FilingStatus.Filed || filingStatus === FilingStatus.Reviewed) &&
            (filingDate != null ? isWithinRange : true) && (
              <Button variant="gradient" size="sm" onClick={onHandleSingleApprove} children="Approve Request" />
            )}
        </Flex>
      );

    case PanelNavList.Filings:
      return (
        <Flex gap={16}>
          {!hide?.cancel && filingStatus != FilingStatus.Cancelled && (
            <Button variant="outlineBlue" size="sm" onClick={onHandleSingleCancel} children="Cancel Request" />
          )}
          {!hide?.approve &&
            (filingStatus === FilingStatus.Filed || filingStatus === FilingStatus.Reviewed) &&
            (filingDate != null ? isWithinRange : true) &&
            jwt?.CanApprove && (
              <Button variant="gradient" size="sm" onClick={onHandleSingleApprove} children="Approve Request" />
            )}
        </Flex>
      );

    default:
      return null;
  }
};

export default ESSButton;
