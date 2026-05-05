import { SimpleGrid, Stack } from "@mantine/core";
import { HeaderLabelWithButton, InfoLabelValue } from "../../../ui";

export default function PreviousEmployerInformation() {
  return (
    <Stack className="w-full h-auto p-4 border-2 rounded-lg">
      <HeaderLabelWithButton label="Previous Employer Information" btnLabel="Edit" onClick={() => {}} />
      <Stack gap="lg" justify="space-evenly" className="h-full">
        <SimpleGrid cols={{ sm: 2, md: 4 }} spacing="lg">
          <InfoLabelValue label="Employment Period" value="Jan 1 - Dec 31, 2030" />
          <InfoLabelValue label="Statutory Minimum Wage Rate Per Day" value="0.00" />
          <InfoLabelValue label="Statutory Minimum Wage Rate Per Month" value="0.00" />
          <InfoLabelValue label="Previous Employer Name" value="Intellismart Technology Inc." />
        </SimpleGrid>

        <SimpleGrid cols={{ sm: 2, md: 4 }} spacing="lg">
          <InfoLabelValue label="Tin" value="1234" />
          <InfoLabelValue label="Registered Address" value="12 Catanduanes St., Brgy Paltok, Quezon City" />
          <InfoLabelValue label="Zip Code" value="1440" />
          <InfoLabelValue label="Type of Employer" value="Main Employer" />
        </SimpleGrid>

        <SimpleGrid cols={1} spacing="lg">
          <InfoLabelValue
            label="Reason of Separation"
            value="Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua."
          />
        </SimpleGrid>
      </Stack>
    </Stack>
  );
}
