/**
 * @version    HRDotNet(v.2.0.0)
 * @author     Hersvin Fred De La Cruz Labastida
 */

import Confirmation from "@shared/ui/modals/confirmation";
import { Stack } from "@mantine/core";
import { useOfficialBusinessStore } from "../../../store";
import Details from "@shared/ui/display/Details";
import { queryClient } from "@/services/client";
import { filingRequestOBValues } from "@shared/hooks/useForm/OB";
import { useGlobalStore } from "@shared/store";
import { DateTimeUtils } from "@shared/utils/DateTimeUtils";
import { useEmployeeListStore } from "@shared/modules/store/EmployeeListStore";
import { EmployeeValues } from "@shared/api/lookups/employee";
import { ModalNames } from "@shared/assets/enums/Modal";
import { useOnBehalfOfficialBusiness } from "../../../api/mutation";
import { placeholder } from "shared/assets/data/placeholder.json";
import { useLocationListStore } from "@shared/modules/store/LocationStore";
import { OnBehalfRequestProps } from "../../../models/form.types";
import { FileName } from "../../../constant";

export default function SummaryOnBehalf({ form }: OnBehalfRequestProps) {
  const { setOpenConfirmation, setOpenAlert, setOpenDialog, setRequestData, ...props } = useOfficialBusinessStore();
  const { requestData, formData } = useOfficialBusinessStore();
  const { setTwoDate } = useGlobalStore();
  const { employee, setSelectedRecords } = useEmployeeListStore();
  const { setSelectedRecords: setSelectedLocations } = useLocationListStore();

  const onHandleSubmit = () => {
    setOpenConfirmation(ModalNames.Empty);
    setOpenAlert(ModalNames.SubmitSuccessOnBehalf);
    setOpenDialog(ModalNames.Empty);

    queryClient.invalidateQueries({ queryKey: ["officialBusiness", "request"] });
    queryClient.invalidateQueries({ queryKey: ["officialBusiness", "filings"] });
    setRequestData(filingRequestOBValues);
    form.reset();
    setTwoDate([null, null]);

    setSelectedLocations([]);
    setSelectedRecords([EmployeeValues]);

    props.setOBPeriod([null, null]);
    props.clearFiles(FileName.OnBehalf);

    props.setError("");
    props.setBranches([]);
    props.setBranchId("");
    props.clearFiles(FileName.OnBehalf);
  };

  const onHandleBack = () => {
    setOpenConfirmation(ModalNames.Empty);
    setOpenDialog(ModalNames.OnBehalf);
  };

  const { mutate: createOfficialBusiness, isPending } = useOnBehalfOfficialBusiness({
    onSuccess: onHandleSubmit,
    formData: formData,
  });

  return (
    <Confirmation
      opened={props.openConfirmation === ModalNames.OnBehalfConfirmation}
      onClose={onHandleBack}
      variant="warning"
      title="Submit Request?"
      isLoading={isPending}
      yes={{ onClick: () => createOfficialBusiness(), title: "Confirm" }}
      no={{ onClick: () => onHandleBack(), title: "Back" }}
      children={
        <Stack className="w-full h-full gap-1">
          <Details direction="row" label={placeholder.employeeName.label} value={employee.name} />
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
