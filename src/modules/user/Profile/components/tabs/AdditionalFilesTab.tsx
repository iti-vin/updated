import { Stack } from "@mantine/core";
import { OtherInformation } from "../section";
import { useProfileStore } from "../../store";
import { useProfileQuery } from "@shared/api/lookups";

export function AdditionalFilesTab() {
  const { ...props } = useProfileStore();

  const { data } = useProfileQuery();
  if (!data) return undefined;

  const otherInfo = data.recordInformation.otherInformation;
  return (
    <Stack>
      <OtherInformation
        onClick={() => props.setEditOtherInfo(true)}
        records={otherInfo}
        columns={[
          { accessor: "title", title: "Title" },
          { accessor: "description", title: "Description" },
        ]}
      />
    </Stack>
  );
}
