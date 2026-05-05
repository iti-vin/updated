import { Stack } from "@mantine/core";
import { filingRequestOBValues } from "@shared/hooks/useForm/OB";
import Details from "@shared/ui/display/Details";
import Confirmation from "@shared/ui/modals/confirmation";
import { DateTimeUtils } from "@shared/utils/DateTimeUtils";
import { useOfficialBusinessStore } from "../../../store";
import { queryClient } from "@/services/client";
import { ModalNames } from "@shared/assets/enums/Modal";
import { useEditOfficialBusiness } from "../../../api/mutation";
import { placeholder } from "shared/assets/data/placeholder.json";
import { useLocationListStore } from "@shared/modules/store/LocationStore";
import { FileName } from "../../../constant";
import { actionBtn, title } from "@shared/assets/data/modal-name-action-label-btn.json";

export default function SummaryDetails() {
  const { ...props } = useOfficialBusinessStore();

  const { setSelectedRecords } = useLocationListStore();

  const onHandleSubmit = () => {
    props.setIsEditSubmitted(true);
    props.setOpenConfirmation(ModalNames.Empty);
    props.setOpenAlert(ModalNames.UpdateSuccess);
    props.setRequestData(filingRequestOBValues);
    setSelectedRecords([]);
    queryClient.invalidateQueries({ queryKey: ["officialBusiness", "request"] });
    queryClient.invalidateQueries({ queryKey: ["officialBusiness", "filings"] });
    queryClient.invalidateQueries({ queryKey: ["officialBusiness", "details"] });
    props.setError("");
    props.setBranches([]);
    props.setBranchId("");
    props.clearFiles(FileName.Edit);
  };

  const onHandleBack = () => {
    props.setOpenConfirmation(ModalNames.Empty);
    props.setOpenDialog(ModalNames.Edit);
  };

  const { mutate: updateOfficialBusiness, isPending } = useEditOfficialBusiness({
    id: props.viewItems.filing.id,
    formData: props.formData,
    onSuccess: onHandleSubmit,
  });

  return (
    <Confirmation
      opened={props.openConfirmation === ModalNames.DetailsConfirmation}
      onClose={onHandleBack}
      variant="warning"
      title={title.updateRequest}
      isLoading={isPending}
      yes={{ onClick: updateOfficialBusiness, title: actionBtn.confirm }}
      no={{ onClick: onHandleBack, title: actionBtn.keepEditing }}
      children={
        <Stack className="w-full h-full p-4 gap-1">
          <Details
            direction="row"
            label={placeholder.obPeriod.label}
            value={DateTimeUtils.toDateRangeHalftMonthWord(props.requestData.DateFrom!, props.requestData.DateTo!)}
          />
          <Details
            direction="row"
            label={placeholder.obTimeInOut.label}
            value={DateTimeUtils.twoTimeRangeFormat(props.requestData.TimeIn!, props.requestData.TimeOut!)}
          />
          <Details direction="row" label={placeholder.location.label} value={props.requestData.Location} />
          <Details
            direction="row"
            label={placeholder.branch.label}
            value={props.requestData.LocationBranch ? props.requestData.LocationBranch : ""}
          />
          <Details direction="row" label={placeholder.referenceNo.label} value={props.requestData.ReferenceNo} />
        </Stack>
      }
    />
  );
}
