import { ScrollArea, SimpleGrid, Stack } from "@mantine/core";
import UpdateAddress from "@shared/components/user-details/components/Modal/Address";
import { HeaderLabelWithButton, InfoLabelValue } from "../../../ui";

export default function PersonalInformation() {
  return (
    <ScrollArea type="never" className="h-full w-full overflow-hidden">
      <Stack p={0} className="w-full h-full overflow-hidden gap-5">
        <Stack className="w-full h-auto p-4 border-2 rounded-lg">
          <HeaderLabelWithButton label="Basic Information" btnLabel="Edit" onClick={() => {}} />

          <SimpleGrid cols={{ sm: 2, md: 4 }} spacing="lg">
            <InfoLabelValue label="Gender" value="Female" />
            <InfoLabelValue label="Date of Birth" value="April 8, 1977" />
            <InfoLabelValue label="Place of Birth" value="Valenzuela City" />
            <InfoLabelValue label="Civil Status" value="Single" />
          </SimpleGrid>
          <SimpleGrid cols={{ sm: 2, md: 4 }} spacing="lg">
            <InfoLabelValue label="Citizenship" value="Filipino" />
            <InfoLabelValue label="Religion" value="" />
            <InfoLabelValue label="Blood Type" value="" />
            <InfoLabelValue label="Weight" value="" />
          </SimpleGrid>
          <SimpleGrid cols={{ sm: 2, md: 4 }} spacing="lg">
            <InfoLabelValue label="Height" value="" />
            <InfoLabelValue label="Mobile Number" value="" />
            <InfoLabelValue label="Home Phone Number" value="" />
            <InfoLabelValue label="Email Address" value="" />
          </SimpleGrid>
        </Stack>

        <Stack className="w-full h-auto p-4 border-2 rounded-lg">
          <HeaderLabelWithButton btnLabel="Edit" label="Address Information" onClick={() => {}} />

          <SimpleGrid cols={{ sm: 2, md: 4 }} spacing="lg">
            <InfoLabelValue label="Present Address" value="" />
            <InfoLabelValue label="Zipcode" value="" />
            <InfoLabelValue label="Home Phone Number" value="" />
            <InfoLabelValue label="Mobile Number" value="" />
          </SimpleGrid>

          <SimpleGrid cols={{ sm: 2, md: 4 }} spacing="lg">
            <InfoLabelValue label="Permanent Address" value="" />
            <InfoLabelValue label="Zipcode" value="" />
            <InfoLabelValue label="Home Phone Number" value="" />
            <InfoLabelValue label="Mobile Number" value="" />
          </SimpleGrid>
        </Stack>
      </Stack>
      <UpdateAddress />
    </ScrollArea>
  );
}
