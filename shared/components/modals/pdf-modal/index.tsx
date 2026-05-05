import { Flex, Text } from "@mantine/core";
import { Modal } from "@shared/components";

interface PdfModalProps {
  header: string;
  opened: boolean;
  onClose: () => void;
  filePath: string;
  getFileUrl: (filePath: string) => string;
}

export function PdfModal({ header = "File Attachment", opened, onClose, filePath = "", getFileUrl }: PdfModalProps) {
  const fileUrl = filePath && getFileUrl ? getFileUrl(filePath) : "";
  const isImage = fileUrl.match(/\.(jpeg|jpg|png)$/i);
  const isPdf = fileUrl.match(/\.pdf$/i);
  const isDoc = fileUrl.match(/\.(doc|docx)$/i);

  if (isDoc && opened) {
    const fileName = filePath.split("/").pop() || "document";
    const link = document.createElement("a");
    link.href = fileUrl;
    link.download = fileName;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    onClose();
    return null;
  }

  return (
    <Modal header={header} opened={opened} onClose={onClose} size="lg">
      <>
        {isPdf ? (
          <iframe
            src={fileUrl}
            title="PDF Viewer"
            width="100%"
            height="800px"
            style={{ border: "none" }}
            allow="fullscreen"
            allowFullScreen
          />
        ) : isImage ? (
          <Flex className="items-center justify-center w-full h-[80vh] bg-gray-100">
            <img src={fileUrl} alt="Attachment" className="max-w-full max-h-full object-contain rounded-lg shadow-md" />
          </Flex>
        ) : (
          <Text className="flex items-center justify-center h-[60vh] text-gray-500" children="Unsupported file type." />
        )}
      </>
    </Modal>
  );
}

export default PdfModal;
