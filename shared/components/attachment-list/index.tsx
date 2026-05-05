import { Panel } from "@shared/assets/types/Global";
import { Container } from "@shared/components/container";
import FileField from "@shared/components/file-field";
import { parseFileAttachment } from "@shared/utils/sharedUtils";

interface ParsedFile {
  path: string;
  name?: string;
}

interface AttachmentListProps {
  fileAttachment: string | ParsedFile[];
  onClick?: (filePath: string) => void;
  label?: string;
  panel: Panel;
  fileStatus: string;
  getFileUrl?: (filePath: string) => string;
}

const isDownloadOnly = (filePath: string) => /\.(doc|docx)$/i.test(filePath);

export default function AttachmentList({
  fileAttachment,
  onClick,
  label = "Attachment",
  panel,
  fileStatus,
  getFileUrl,
}: AttachmentListProps) {
  const files: ParsedFile[] = typeof fileAttachment === "string" ? parseFileAttachment(fileAttachment) : fileAttachment;

  const handleClick = (filePath: string) => {
    if (isDownloadOnly(filePath) && getFileUrl) {
      const fileUrl = getFileUrl(filePath);
      const fileName = filePath.split("/").pop() || "document";
      const link = document.createElement("a");
      link.href = fileUrl;
      link.download = fileName;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      return;
    }
    onClick?.(filePath);
  };

  return (
    <Container label={label}>
      {files.length > 0 ? (
        files.map((file, index) => (
          <FileField
            key={index}
            value={file.name}
            onClick={() => handleClick(file.path)}
            panel={panel}
            filingStatus={fileStatus}
          />
        ))
      ) : (
        <FileField
          value={typeof fileAttachment === "string" ? fileAttachment : ""}
          onClick={() => handleClick(typeof fileAttachment === "string" ? fileAttachment : "")}
          panel={panel}
          filingStatus={fileStatus}
        />
      )}
    </Container>
  );
}
