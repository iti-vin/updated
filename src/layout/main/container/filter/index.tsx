import { ActionIcon, Flex, ScrollArea, Text } from "@mantine/core";
import { IconCirclePlus, IconRefresh, IconTrash } from "@tabler/icons-react";
import { ListFilter } from "lucide-react";
import { PropsWithChildren, ReactNode, useState } from "react";

interface FilterProps extends PropsWithChildren {
  onRefetch?(): void;
  onClear?(): void;
  openDrawer?(): void;
  drawerContent?: ReactNode;
}

export default function Filter({ children, onRefetch, onClear, openDrawer, drawerContent }: FilterProps) {
  const [loading, setLoading] = useState(false);

  const handleClick = () => {
    setLoading(true);
    onRefetch!();

    setTimeout(() => {
      setLoading(false);
    }, 1000);
  };

  return (
    <Flex className="items-center w-full filter-container-height flex-row-gap">
      <Flex className="flex-1 border border-[var(--gray)] h-full rounded-lg overflow-hidden items-center">
        <Flex className="gap-2 px-4 bg-[var(--light-gray)] h-full items-center border-r border-[var(--gray)]">
          <ListFilter color="var(--dark-gray)" />
          <Text
            children="Filters Applied"
            className="hidden md:flex text-[var(--dark-gray)] font-semibold text-sm uppercase"
          />
        </Flex>
        <Flex className="flex-1 filter-container-height w-full overflow-hidden items-center justify-center">
          <ScrollArea
            type="never"
            scrollHideDelay={0}
            className="w-full filter-container-height flex flex-row items-center">
            {children}
          </ScrollArea>
        </Flex>
        <Flex className="items-center px-4">
          <ActionIcon variant="transparent" size="md" aria-label="Drawer" onClick={openDrawer}>
            <IconCirclePlus style={{ width: "90%", height: "90%" }} color="var(--dark-gray)" />
          </ActionIcon>
          <ActionIcon variant="transparent" size="md" aria-label="Delete" onClick={onClear}>
            <IconTrash style={{ width: "90%", height: "90%", color: "var(--dark-gray)" }} />
          </ActionIcon>
        </Flex>
      </Flex>
      <Flex
        className="w-[110px] h-full items-center gap-2 border border-[var(--gray)] px-4 py-[13.5px] rounded-lg hover:cursor-pointer"
        onClick={handleClick}>
        <IconRefresh
          color="var(--dark-gray)"
          className={` ${loading ? "animate-spin" : ""}`}
          style={{ animationDuration: "1s", animationDirection: "reverse" }}
        />
        <Text children="Refresh" className="text-[var(--dark-gray)] font-semibold text-sm" />
      </Flex>
      {drawerContent}
    </Flex>
  );
}
