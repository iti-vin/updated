import { Avatar, Flex, Text } from "@mantine/core";
import { getPhotoUrl, handleNameSuffixEmployee, parsePhotoData } from "@shared/utils/sharedUtils";
import { useMemo } from "react";
import ProfileImage from "@public/images/new_logoicon.png";
import { EmploymentRecordEmployeeListItem } from "../models/response/employeeList";

export function EmployeeCell({ row }: { row: EmploymentRecordEmployeeListItem }) {
  const photo = row.photo;

  const { photoUrl } = useMemo(() => {
    if (!photo || photo.trim() === "") {
      return { photoUrl: null, photoData: null };
    }

    const parsedPhotoData = parsePhotoData(photo);
    const url = getPhotoUrl(parsedPhotoData);

    return { photoUrl: url, photoData: parsedPhotoData };
  }, [photo]);

  return (
    <Flex align="center" gap="sm">
      <Avatar src={photoUrl || ProfileImage} alt="Employee Profile" />
      <Text>{handleNameSuffixEmployee(row.name)}</Text>
    </Flex>
  );
}
