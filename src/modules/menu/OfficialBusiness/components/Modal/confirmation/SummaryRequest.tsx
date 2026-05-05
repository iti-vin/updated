/**
 * @version    HRDotNet(v.2.0.0)
 * @author     Hersvin Fred De La Cruz Labastida
 */

import Confirmation from "@shared/ui/modals/confirmation";
import { Stack } from "@mantine/core";
import { useOfficialBusinessStore } from "../../../store";
import { useGlobalStore } from "@shared/store";
import { queryClient } from "@/services/client";
import Details from "@shared/ui/display/Details";
import { DateTimeUtils } from "@shared/utils/DateTimeUtils";
import { filingRequestOBValues } from "@shared/hooks/useForm/OB";
import { ModalNames } from "@shared/assets/enums/Modal";
import { useCreateOfficialBusiness } from "../../../api/mutation";
import { placeholder } from "shared/assets/data/placeholder.json";
import { useLocationListStore } from "@shared/modules/store/LocationStore";
import { NewRequestProps } from "../../../models/form.types";
import { FileName } from "../../../constant";
import { actionBtn, title } from "@shared/assets/data/modal-name-action-label-btn.json";

export default function SummaryRequest({ form }: NewRequestProps) {
  const { setOpenConfirmation, setOpenAlert, setOpenDialog, setRequestData, requestData, formData, ...props } =
    useOfficialBusinessStore();
  const { setSelectedRecords: setSelectedLocations } = useLocationListStore();

  const { setTwoDate } = useGlobalStore();

  const onHandleSubmit = () => {
    setOpenConfirmation(ModalNames.Empty);
    setOpenAlert(ModalNames.SubmitSuccess);
    setOpenDialog(ModalNames.Empty);

    queryClient.invalidateQueries({ queryKey: ["officialBusiness", "filings"] });
    queryClient.invalidateQueries({ queryKey: ["officialBusiness", "request"] });
    setRequestData(filingRequestOBValues);
    form.reset();
    setSelectedLocations([]);
    setTwoDate([null, null]);

    props.setOBPeriod([null, null]);
    props.clearFiles(FileName.New);
    props.setError("");
    props.setBranches([]);
    props.setBranchId("");
    props.clearFiles(FileName.New);
  };

  const onHandleBack = () => {
    setOpenConfirmation(ModalNames.Empty);
    setOpenDialog(ModalNames.New);
  };
  const { mutate: createOfficialBusiness, isPending } = useCreateOfficialBusiness({
    onSuccess: onHandleSubmit,
    formData: formData,
  });

  return (
    <Confirmation
      opened={props.openConfirmation === ModalNames.RequestConfirmation}
      onClose={onHandleBack}
      variant="warning"
      title={title.submitRequest}
      isLoading={isPending}
      yes={{ onClick: () => createOfficialBusiness(), title: actionBtn.confirm }}
      no={{ onClick: () => onHandleBack(), title: actionBtn.back }}
      children={
        <Stack className="w-full h-full p-4 gap-1">
          <Details
            direction="row"
            label={placeholder.obPeriod.label}
            value={DateTimeUtils.toDateRangeHalftMonthWord(requestData.DateFrom!, requestData.DateTo!)}
          />
          <Details
            direction="row"
            label={placeholder.obTimeInOut.label}
            value={DateTimeUtils.twoTimeRangeFormat(requestData.TimeIn!, requestData.TimeOut!)}
          />
          <Details direction="row" label={placeholder.location.label} value={requestData.Location} />
          <Details
            direction="row"
            label={placeholder.branch.label}
            value={requestData.LocationBranch ? requestData.LocationBranch : ""}
          />
          <Details direction="row" label={placeholder.referenceNo.label} value={requestData.ReferenceNo} />
        </Stack>
      }
    />
  );
}
