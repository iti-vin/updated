import { ProfileSectionContainer } from "@/modules/user/Profile/components/ui/ProfileSectionContainer";
import { FileAttachmentField } from "../../../ui";
import { getFileNameType } from "@shared/utils/sharedUtils";

interface Props {
  onClick: () => void;
  fileAttachment?: string;
}
export function Files201({ fileAttachment, ...props }: Props) {
  const requirement = fileAttachment ? getFileNameType(fileAttachment) : [];

  return (
    <ProfileSectionContainer label="201 Files" onClick={props.onClick}>
      {requirement.length > 0 ? (
        requirement.map((item) => (
          <FileAttachmentField key={item.name} label={item.type} fileName={item.name} fileSize="" />
        ))
      ) : (
        <FileAttachmentField label="" fileName="" fileSize="" />
      )}
    </ProfileSectionContainer>
  );
}
