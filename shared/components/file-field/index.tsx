import { Flex, Stack, Text } from "@mantine/core";
import { StatusName } from "@shared/assets/enums/Modal";
import { Panel } from "@shared/assets/types/Global";
import { IconFileTextShield, IconTrash } from "@tabler/icons-react";

enum FileType {
  Form = "FormFile",
  View = "ViewFile",
}

interface FiledFieldProps {
  label?: string;
  value?: string;
  type?: FileType;
  onClick?: () => void;
  panel: Panel;
  filingStatus: string;
}

export default function FileField({
  label,
  value,
  type = FileType.View,
  onClick,
  panel,
  filingStatus,
}: FiledFieldProps) {
  const isView = type === FileType.View;
  const isForm = type === FileType.Form;
  const isNoFile = value === "" || value === "[]" || value == null;
  const labelText = "text-[var(--dark-gray)] font-semibold text-base";
  const base = "border border-[var(--gray)] rounded-lg shadow items-center justify-between px-4 py-3 cursor-pointer";
  const containerStyle = `${base} ${isView ? "bg-[var(--light-gray)]" : "bg-[var(--white)"}]`;
  const requestTabDisplay = panel === "REQUEST";

  const canEdit = filingStatus === StatusName.Filed;
  return (
    <>
      {!isNoFile ? (
        <Stack>
          {label && <Text children={label} className={labelText} />}

          <Flex className={containerStyle} onClick={onClick}>
            <Flex className="gap-4 items-center">
              <Stack>
                <IconFileTextShield color="var(--gray)" stroke={2} />
              </Stack>
              <Stack gap={0}>
                <Text children={`File:`} className="text-[var(--dark-gray)] font-medium text-sm" />
                <Text children={`${value}`} className="text-[var(--dark-gray)] font-medium text-sm break-all" />
              </Stack>
            </Flex>
            {isForm && <IconTrash color="var(--dark-gray)" stroke={2} />}
          </Flex>
        </Stack>
      ) : (
        <Stack className="justify-center items-center h-[40vh] gap-2">
          <IconFileTextShield color="var(--gray)" stroke={2} size={50} />
          <Text children="No files uploaded." className="text-[var(--dark-gray)] font-semibold text-sm"></Text>
          {requestTabDisplay && canEdit && (
            <Text
              children="To upload files, please click the “Edit Request” button below."
              className="text-[var(--dark-gray)] text-[14px]"
            />
          )}
        </Stack>
      )}
    </>
  );
}
