import { Flex, ScrollArea, Text } from "@mantine/core";
import { Panel } from "@shared/assets/types/Global";
import { ModalProps } from "@shared/assets/types/Modal";
import { ModalNames } from "@shared/assets/enums/Modal";
// import { useLVViewDetailsById } from "../../../hooks/useFilings";
import { Modal, TextArea, TextInput } from "@shared/components";
import { AbbreviatedMonthDateRange, DateTimeUtils } from "@shared/utils/DateTimeUtils";
import { useCutoffStore } from "../../../store/store";
import { Tooltip } from "@mantine/core";
import { IconInfoCircle } from "@tabler/icons-react";
import { Button } from "@shared/components";
import ErrorNotification from "@shared/components/error-toast";
import { noteText } from "../../../assets/Values";

interface ViewDetailsProps extends ModalProps {
  panel?: Panel;

  //   onHandleSingleEndorse?: () => void;
  //   onHandleSingleApprove?: () => void;
}

export default function ViewDetails({ opened, onClose }: ViewDetailsProps) {
  const { setOpenDialog, viewItems, setOpenConfirmation } = useCutoffStore();

  //   const { data: viewDetailsItem, isFetching, refetch } = useLVViewDetailsById(viewItems.filing.id, panel!);

  const onHandleEditRequest = () => setOpenDialog(ModalNames.Edit);

  const onHandleOpenRecord = () => {
    setOpenDialog(ModalNames.Empty);
    setOpenConfirmation(ModalNames.OpenRecordCutoffConfirmation);
  };

  //   useEffect(() => {
  //     if (viewDetailsItem) {
  //       setSingleItem(viewDetailsItem);
  //     }
  //   }, [isFetching]);

  const onHandleClose = () => {
    // queryClient.invalidateQueries({ queryKey: ["leave", "details"] });
    onClose();
  };

  return (
    <Modal
      header={`Cutoff Period : ${AbbreviatedMonthDateRange(
        viewItems.coverageDate.DateFrom,
        viewItems.coverageDate.DateTo
      )} `}
      opened={opened}
      onClose={onHandleClose}
      //   isLoading={isFetching}
      //   onLoading={refetch}
      footer={
        <Flex gap={16}>
          <Button onClick={viewItems.status == "Open" ? onHandleEditRequest : onHandleOpenRecord} variant="gradient">
            {viewItems.status == "Open" ? "Edit Record" : "Open Record"}
          </Button>
        </Flex>
      }>
      <div className="flex flex-col  text-[#6d6d6d] h-[65vh]" style={{ color: "#6D6D6D" }}>
        <ScrollArea className="h-full w-full" h="65vh" type="hover">
          {viewItems.status == "Closed" && (
            <div className="py-3 mb-3 w-full">
              <ErrorNotification
                errors={"Error"}
                status={"warning"}
                message={`${noteText} ${DateTimeUtils.getIsoDateWord(viewItems.payDate)}`}
              />
            </div>
          )}

          <div className="flex flex-col md:flex-row gap-6">
            <div className="w-full md:w-1/2 flex flex-col gap-2  border-solid border-0.5 border-gray-500 p-4 rounded-lg">
              <Text style={{ color: "#559CDA" }} className="font-bold">
                General Information
              </Text>

              <div>
                <TextInput
                  label="Cutoff Period Code"
                  size="lg"
                  radius="md"
                  placeholder="Period Code"
                  className="w-full"
                  value={viewItems.code}
                  disabled
                />
              </div>
              <div>
                <TextInput
                  label="Cutoff Period Name"
                  size="lg"
                  radius="md"
                  placeholder="Period Name"
                  className="w-full"
                  value={viewItems.name}
                  disabled
                />
              </div>

              <div className="flex flex-col gap-8  sm:gap-8">
                <div className="flex flex-col md:flex-row gap-2">
                  <div className="w-full">
                    <TextInput
                      label="Coverage Date"
                      radius="md"
                      size="md"
                      placeholder="Start Date"
                      value={AbbreviatedMonthDateRange(viewItems.coverageDate.DateFrom, viewItems.coverageDate.DateTo)}
                      disabled
                    />
                  </div>
                </div>

                <div className="flex flex-col md:flex-row justify-between gap-4">
                  <div className="flex flex-col w-full md:w-1/2">
                    <TextInput
                      label="Payment Frequency"
                      radius="md"
                      size="lg"
                      placeholder="00000000"
                      value={viewItems.paymentFrequency}
                      disabled
                    />
                  </div>

                  <div className="flex flex-col w-full md:w-1/2">
                    <TextInput
                      label="Period"
                      radius="md"
                      size="lg"
                      placeholder="00000000"
                      value={viewItems.period}
                      disabled
                    />
                  </div>
                </div>

                <div className="flex flex-col md:flex-row justify-between gap-4">
                  <div className="flex flex-col w-full md:w-1/2">
                    <TextInput
                      label="Pay Group"
                      radius="md"
                      size="lg"
                      placeholder="00000000"
                      value={viewItems.payrollGroup}
                      disabled
                    />
                  </div>

                  <div className="flex flex-col w-full md:w-1/2">
                    <TextInput
                      label="Pay Date"
                      radius="md"
                      size="lg"
                      placeholder="mm/dd/yyyy"
                      value={DateTimeUtils.getIsoDateWord(viewItems.payDate)}
                      disabled
                    />
                  </div>
                </div>

                <div className="w-full">
                  <TextArea
                    label="Remarks"
                    radius="md"
                    size="lg"
                    placeholder="00-0000-0000-0000"
                    value={viewItems.remarks}
                    disabled
                  />
                </div>
              </div>
            </div>

            <div className="w-full md:w-1/2 flex flex-col gap-2 border-solid border-0.5 border-gray-500 p-4 rounded-lg">
              <Text style={{ color: "#559CDA" }} className="font-bold">
                Detailed Information
              </Text>
              <div>
                <TextInput
                  size="lg"
                  label="Status"
                  styles={{
                    input: {
                      backgroundColor: viewItems.status === "Open" ? "#1E8449" : "gray",
                      color: "white",
                    },
                  }}
                  //   children={viewItems.filing.filingStatus.name}
                  value={viewItems.status}
                  readOnly
                />
              </div>

              <div>
                <TextInput
                  label="Date Created"
                  size="lg"
                  radius="md"
                  placeholder="Period Code"
                  className="w-full"
                  value={DateTimeUtils.getIsoDateWord(viewItems.dateCreated)}
                  disabled
                />
              </div>
              <div>
                <TextInput
                  label="Created By"
                  size="lg"
                  radius="md"
                  placeholder="Period Code"
                  className="w-full"
                  value={viewItems.createdBy}
                  disabled
                />
              </div>
              <div>
                <TextInput
                  label={
                    <div className="flex items-center gap-1">
                      Modification Deadline
                      <Tooltip
                        label="This deadline is based on the 
                      filing deadline of application as
                       defined by system policy."
                        withArrow
                        position="right"
                        styles={{
                          tooltip: {
                            maxWidth: 220,
                            whiteSpace: "normal",
                          },
                        }}>
                        <IconInfoCircle size={16} className="bg-gray-500 cursor-pointer text-white rounded-full" />
                      </Tooltip>
                    </div>
                  }
                  size="lg"
                  radius="md"
                  placeholder="Period Code"
                  className="w-full"
                  value={DateTimeUtils.getIsoDateWord(viewItems.payDate)}
                  disabled
                />
              </div>
            </div>
          </div>
        </ScrollArea>
      </div>
    </Modal>
  );
}
