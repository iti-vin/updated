import { Text } from "@mantine/core";
import "@mantine/dates/styles.css";
import "@mantine/core/styles.css";
import "@mantine/carousel/styles.css";
import { Flex } from "@mantine/core";
import { DataTable, Select, TextInput } from "@shared/components";
import { useUserGroupStore } from "../../../../../store/store";
import { IconCircleCaretDownFilled, IconDatabaseOff, IconSearch } from "@tabler/icons-react";

const UserTab = () => {
  const { viewItems } = useUserGroupStore();
  return (
    <>
      {" "}
      <Text
        style={{ color: "#6d6d6d" }}
        fz={{ base: 15, sm: 16, md: 17 }}
        className="font-bold text-center md:text-start"
        children="Users"
      />
      <Flex justify={"space-between"} align={"center"}>
        <Flex align="center" gap="sm" mb="sm">
          <Flex align="center" gap="xs" className="rounded-lg border px-2 h-[38px] max-w-[25rem] w-[20rem]">
            <Text className="text-[#969696] text-sm min-w-fit">Search By:</Text>
            <Select
              size="xs"
              data={["FirstName", "LastName"]}
              //   value={searchField}
              // onChange={(val) => setSearchField(val as "Code" | "Name")}
              rightSection={<IconCircleCaretDownFilled color="#6d6d6d" size={14} />}
              classNames={{
                input: "border-none text-sm font-medium shadow-none p-0 h-[38px]",
              }}
              variant="unstyled"
              allowDeselect={false}
            />
          </Flex>

          <TextInput
            // placeholder={`Search by ${searchField.toLowerCase()}...`}
            leftSection={<IconSearch size={16} />}
            // value={searchQuery}
            // onChange={(e) => {
            //   setSearchQuery(e.target.value);
            //   setPage(1);
            // }}
            className="flex-1"
            classNames={{
              input: "rounded-lg border font-medium text-sm h-[38px] flex items-center",
            }}
          />
        </Flex>
      </Flex>
      <div className={`border rounded-md ${viewItems.users.length === 0 ? "h-[200px]" : ""} flex flex-col`}>
        <DataTable
          records={viewItems.users}
          idAccessor="id"
          withTableBorder
          rootClassName="rounded-md border-2"
          headerClassName="bg-gray-100"
          noRecordsText="No users assigned to this group yet"
          noRecordsIcon={<IconDatabaseOff />}
          borderRadius="md"
          rowClassName="text-red-500"
          highlightOnHover
          columns={[
            {
              accessor: "userName",
              title: "Username",
            },
            {
              accessor: "lastName",
              title: "Last Name",
            },
            {
              accessor: "firstName",
              title: "First Name",
            },

            {
              accessor: "middlrName",
              title: "Middle Name",
            },
            {
              accessor: "Description",
              title: "Description",
            },
          ]}
        />
      </div>
    </>
  );
};

export default UserTab;
