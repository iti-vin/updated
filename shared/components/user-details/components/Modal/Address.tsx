import { Checkbox, Flex, Stack, Text } from "@mantine/core";
import { Modal, Select, TextInput } from "@shared/components";
import ModalFooterButton from "@shared/ui/modals/footer";
import { useState } from "react";
import DiscardConfirmation, { DiscardEdit } from "./confirmation/DiscardConfirmation";
import { useEmployeeProfileStore } from "../../store";

export default function UpdateAddress() {
  const [presentAddress, setPresentAddress] = useState({
    unit: "",
    subdivision: "",
    street: "",
    city: "",
    barangay: "",
    zipcode: "",
    landline: "",
    mobile: "",
  });

  const [permanentAddress, setPermanentAddress] = useState({
    unit: "",
    subdivision: "",
    street: "",
    city: "",
    barangay: "",
    zipcode: "",
    landline: "",
    mobile: "",
  });

  const [sameAsPresent, setSameAsPresent] = useState(false);

  const handleCheckboxChange = (checked: boolean) => {
    setSameAsPresent(checked);
    if (checked) {
      setPermanentAddress({ ...presentAddress });
    }
  };

  const handlePresentChange = (field: string, value: string) => {
    const updated = { ...presentAddress, [field]: value };
    setPresentAddress(updated);
    if (sameAsPresent) setPermanentAddress(updated);
  };

  const { openDiscardEditInformation, setDiscardEditInformation } = useEmployeeProfileStore();
  const onHandleDiscard = () => {
    setDiscardEditInformation("");
  };

  return (
    <Modal
      opened={false}
      onClose={() => {}}
      header="Update Address Information"
      footer={
        <ModalFooterButton
          handleClose={() => setDiscardEditInformation(DiscardEdit.AddressInfo)}
          handleSubmit={() => {}}
        />
      }>
      <Stack h="900vh">
        {/* Present Address */}
        <Text fz={18} fw={700} className="text-[#6D6D6D]">
          Present Address
        </Text>
        <Flex className="w-full flex flex-col lg:flex-row h-full gap-4 lg:gap-10">
          <Flex className="flex flex-col w-full gap-4">
            <TextInput
              label="Unit or House Number"
              value={presentAddress.unit}
              onChange={(e) => handlePresentChange("unit", e.target.value)}
            />
            <TextInput
              label="Subdivision"
              value={presentAddress.subdivision}
              onChange={(e) => handlePresentChange("subdivision", e.target.value)}
            />
            <Select
              label="City"
              value={presentAddress.city}
              onChange={(value) => handlePresentChange("city", value || "")}
              data={["City A", "City B"]}
            />
            <TextInput
              label="Landline"
              value={presentAddress.landline}
              onChange={(e) => handlePresentChange("landline", e.target.value)}
            />
            <TextInput
              label="Mobile Number"
              value={presentAddress.mobile}
              onChange={(e) => handlePresentChange("mobile", e.target.value)}
            />
          </Flex>

          <Flex className="flex flex-col w-full gap-4">
            <TextInput
              label="Street"
              value={presentAddress.street}
              onChange={(e) => handlePresentChange("street", e.target.value)}
            />
            <Select
              label="Barangay"
              value={presentAddress.barangay}
              onChange={(value) => handlePresentChange("barangay", value || "")}
              data={["Barangay 1", "Barangay 2"]}
            />
            <Select
              label="Zipcode"
              value={presentAddress.zipcode}
              onChange={(value) => handlePresentChange("zipcode", value || "")}
              data={["1000", "1001"]}
            />
          </Flex>
        </Flex>

        {/* Permanent Address */}
        <Flex className="items-center w-full mt-8 gap-4">
          <Text fz={18} fw={700} className="text-[#6D6D6D]">
            Permanent Address
          </Text>
          <Checkbox
            label="Same as above"
            checked={sameAsPresent}
            onChange={(e) => handleCheckboxChange(e.currentTarget.checked)}
          />
        </Flex>

        <Flex className="w-full flex flex-col lg:flex-row h-full gap-4 lg:gap-10">
          <Flex className="flex flex-col w-full gap-4">
            <TextInput
              label="Unit or House Number"
              value={permanentAddress.unit}
              onChange={(e) => setPermanentAddress({ ...permanentAddress, unit: e.target.value })}
              disabled={sameAsPresent}
            />
            <TextInput
              label="Subdivision"
              value={permanentAddress.subdivision}
              onChange={(e) => setPermanentAddress({ ...permanentAddress, subdivision: e.target.value })}
              disabled={sameAsPresent}
            />
            <Select
              label="City"
              value={permanentAddress.city}
              onChange={(value) => setPermanentAddress({ ...permanentAddress, city: value || "" })}
              data={["City A", "City B"]}
              disabled={sameAsPresent}
            />
            <TextInput
              label="Landline"
              value={permanentAddress.landline}
              onChange={(e) => setPermanentAddress({ ...permanentAddress, landline: e.target.value })}
              disabled={sameAsPresent}
            />
            <TextInput
              label="Mobile Number"
              value={permanentAddress.mobile}
              onChange={(e) => setPermanentAddress({ ...permanentAddress, mobile: e.target.value })}
              disabled={sameAsPresent}
            />
          </Flex>

          <Flex className="flex flex-col w-full gap-4">
            <TextInput
              label="Street"
              value={permanentAddress.street}
              onChange={(e) => setPermanentAddress({ ...permanentAddress, street: e.target.value })}
              disabled={sameAsPresent}
            />
            <Select
              label="Barangay"
              value={permanentAddress.barangay}
              onChange={(value) => setPermanentAddress({ ...permanentAddress, barangay: value || "" })}
              data={["Barangay 1", "Barangay 2"]}
              disabled={sameAsPresent}
            />
            <Select
              label="Zipcode"
              value={permanentAddress.zipcode}
              onChange={(value) => setPermanentAddress({ ...permanentAddress, zipcode: value || "" })}
              data={["1000", "1001"]}
              disabled={sameAsPresent}
            />
          </Flex>
        </Flex>
        <DiscardConfirmation
          opened={openDiscardEditInformation === DiscardEdit.AddressInfo}
          onClose={() => setDiscardEditInformation("")}
          onHandleDiscard={onHandleDiscard}
        />
      </Stack>
    </Modal>
  );
}
