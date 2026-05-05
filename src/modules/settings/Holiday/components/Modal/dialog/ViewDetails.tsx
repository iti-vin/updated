import { Flex, ScrollArea, Text } from "@mantine/core";
import { Panel } from "@shared/assets/types/Global";
import { ModalProps } from "@shared/assets/types/Modal";
import { ModalNames } from "@shared/assets/enums/Modal";
// import { useLVViewDetailsById } from "../../../hooks/useFilings";
import { Modal, TextArea, TextInput } from "@shared/components";
import { DateTimeUtils, MonthDateSameDay } from "@shared/utils/DateTimeUtils";
import { useHolidayStore } from "../../../store/store";

import { Button } from "@shared/components";

interface ViewDetailsProps extends ModalProps {
  panel?: Panel;

  //   onHandleSingleEndorse?: () => void;
  //   onHandleSingleApprove?: () => void;
}

export default function ViewDetails({ opened, onClose }: ViewDetailsProps) {
  const { setOpenDialog, viewItems } = useHolidayStore();

  //   const { data: viewDetailsItem, isFetching, refetch } = useLVViewDetailsById(viewItems.filing.id, panel!);

  const onHandleEditRequest = () => setOpenDialog(ModalNames.Edit);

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
      header={`Holiday `}
      opened={opened}
      onClose={onHandleClose}
      //   isLoading={isFetching}
      //   onLoading={refetch}
      footer={
        <Flex gap={16}>
          <Button onClick={onHandleEditRequest} variant="gradient">
            Edit Record
          </Button>
        </Flex>
      }>
      <div className="flex flex-col  text-[#6d6d6d] h-[65vh]" style={{ color: "#6D6D6D" }}>
        <ScrollArea className="h-full w-full" h="65vh" type="hover">
          <div className="flex flex-col md:flex-row gap-6">
            <div className="w-full md:w-1/2 flex flex-col gap-2  border-solid border-0.5 border-gray-500 p-4 rounded-lg">
              <Text style={{ color: "#559CDA" }} className="font-bold">
                General Information
              </Text>

              <div>
                <TextInput
                  label="Holiday Code"
                  size="lg"
                  radius="md"
                  placeholder="Holiday code"
                  className="w-full"
                  value={viewItems.code}
                  disabled
                />
              </div>
              <div>
                <TextInput
                  label="Holiday Name"
                  size="lg"
                  radius="md"
                  placeholder="Holiday name"
                  className="w-full"
                  value={viewItems.name}
                  disabled
                />
              </div>

              <div className="flex flex-col gap-8  sm:gap-8">
                <div className="flex flex-col md:flex-row gap-2">
                  <div className="w-full">
                    <TextInput
                      label="Holiday Date"
                      radius="md"
                      size="md"
                      placeholder="Holiday date"
                      value={MonthDateSameDay(viewItems.holidayDate.DateFrom, viewItems.holidayDate.DateTo)}
                      disabled
                    />
                  </div>
                </div>

                <div className="flex flex-col w-full">
                  <TextInput
                    label="Holiday Type"
                    radius="md"
                    size="lg"
                    placeholder="Holiday type"
                    value={viewItems.type}
                    disabled
                  />
                </div>

                <div className="flex flex-col w-full">
                  <TextInput
                    label="Location"
                    radius="md"
                    size="lg"
                    placeholder="Location"
                    value={viewItems.location}
                    disabled
                  />
                </div>

                <div className="flex flex-col w-full">
                  <TextInput
                    label="Repeat"
                    radius="md"
                    size="lg"
                    placeholder="Repeat"
                    value={viewItems.repeat}
                    disabled
                  />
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
                      backgroundColor: viewItems.status == "Active" ? "#1E8449" : "gray",
                      color: "white",
                    },
                  }}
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
            </div>
          </div>
        </ScrollArea>
      </div>
    </Modal>
  );
}
