import { Flex, Stack, Text, TextInput } from "@mantine/core";
import { Select } from "@shared/components";
import { IconRefresh, IconSearch } from "@tabler/icons-react";
import { useState } from "react";

export interface MaintenanceSearchFilter {
  refresh?: () => void;
  filterType: string;
  searchValue: string;
  setFilterType: (value: string) => void;
  setSearchValue: (value: string) => void;
}

export function MaintenanceSearchFilter({
  refresh,
  filterType,
  searchValue,
  setFilterType,
  setSearchValue,
}: MaintenanceSearchFilter) {
  const [loading, setLoading] = useState(false);

  const handleClick = () => {
    setLoading(true);
    refresh!();

    setTimeout(() => {
      setLoading(false);
    }, 1000);
  };

  return (
    <Flex direction={{ base: "column", sm: "row" }} align="center" gap={10} className="h-11">
      <Flex align="center" px="md" gap="xs" className="border rounded-md h-full" style={{ borderColor: "var(--gray)" }}>
        <Text className="w-auto whitespace-nowrap text-[var(--dark-gray)] font-normal text-sm" children="Search By:" />{" "}
        <Select
          variant="outline"
          size="sm"
          radius={8}
          value={filterType}
          onChange={(val) => {
            if (!val) return;
            setFilterType(val as any);
          }}
          data={["Code", "Name"]}
          styles={{ input: { fontWeight: 400, border: "none", color: "#6d6d6d" }, dropdown: { color: "#6d6d6d" } }}
          classNames={{ options: "text-[var(--dark-gray)]" }}
        />
      </Flex>
      <Stack
        className="border-[var(--gray)] flex flex-row items-center justify-start pl-4 w-[50%] h-full"
        style={{ border: "1px solid var(--gray)", borderRadius: 7 }}>
        <IconSearch color="var(--dark-gray)" size={22} />
        <TextInput
          variant="outline"
          placeholder="Search"
          size="md"
          value={searchValue}
          onChange={(e) => setSearchValue(e.currentTarget.value)}
          onBlur={(e) => setSearchValue(e.currentTarget.value.trim())}
          radius={8}
          styles={{
            input: {
              border: "none",
              fontWeight: 500,
              height: "fit-content",
              color: "var(--dark-gray)",
              fontSize: "14px",
              "::placeholder": {
                fontSize: "14px",
              },
            },
          }}
          className="text-xs"
        />
      </Stack>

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
    </Flex>
  );
}
