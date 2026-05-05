import Confirmation from "@shared/ui/modals/confirmation";
import { Stack } from "@mantine/core";
import Details from "@shared/ui/display/Details";

export default function UpdateAddressInformation() {
  const handleSubmit = () => {};

  const handleBack = () => {};

  return (
    <>
      <Confirmation
        opened={false}
        onClose={handleBack}
        variant="warning"
        title="Submit Request?"
        yes={{ onClick: handleSubmit, title: "Update" }}
        no={{ onClick: handleBack, title: "Back" }}>
        <Stack className="w-full h-full p-4">
          <Details direction="row" label="Gender" value="" />
          <Details direction="row" label="Date of Birth" value="" />
          <Details direction="row" label="Place of Birth" value="" />
          <Details direction="row" label="Civil Status" value="" />
          <Details direction="row" label="Citizenship" value="" />
        </Stack>
      </Confirmation>
    </>
  );
}
