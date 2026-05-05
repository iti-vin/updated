import { Tooltip } from "@mantine/core";

export const getTitleWithTooltip = (title: string, tooltip?: string) => {
  return tooltip ? (
    <Tooltip label={tooltip}>
      <span>{title}</span>
    </Tooltip>
  ) : (
    title
  );
};
