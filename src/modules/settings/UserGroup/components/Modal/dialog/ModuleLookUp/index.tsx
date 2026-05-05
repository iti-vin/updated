import { Checkbox, Flex, Select, Stack, Text, TextInput } from "@mantine/core";
import { DataTable, Modal } from "@shared/components";
import { IconCaretRightFilled, IconChevronDown, IconRefresh, IconSearch } from "@tabler/icons-react";
import { useState } from "react";
import Container from "@/layout/main/container";
import ModalFooterButton from "@shared/ui/modals/footer";
import { cn } from "@/lib/utils";
import { useUserGroupStore } from "@/modules/settings/UserGroup/store/store";
import { groupData } from "@/modules/settings/UserGroup/assets/Values";
import { ModuleList } from "@/modules/settings/UserGroup/models/response/userGroup";

export default function ModuleLookUp() {
  const { openModuleLookUp, setOpenModuleLookUp, selectedModules, setSelectedModules } = useUserGroupStore();
  const [expandedModules, setExpandedModules] = useState<number[]>([]);

  const handleSelectModule = (selectedModule: {
    id: number;
    moduleName: string;
    groupId: number;
    access: string[];
  }) => {
    // find group info
    const group = groupData.find((g) => g.id === selectedModule.groupId);
    if (!group) return;

    let updated = [...selectedModules];
    const existingGroup = updated.find((g) => g.id === group.id);

    if (existingGroup) {
      const moduleExists = existingGroup.modules.some((m) => m.id === selectedModule.id);

      if (moduleExists) {
        // fir toggle off
        const filteredModules = existingGroup.modules.filter((m) => m.id !== selectedModule.id);

        updated = filteredModules.length
          ? updated.map((g) => (g.id === group.id ? { ...g, modules: filteredModules } : g))
          : updated.filter((g) => g.id !== group.id); // remove group if no modules inside
      } else {
        // add new module to existing group
        updated = updated.map((g) =>
          g.id === group.id
            ? {
                ...g,
                modules: [
                  ...g.modules,
                  {
                    ...selectedModule,
                    canCreate: false,
                    canEdit: false,
                    canCancel: false,
                    canPrint: false,
                    canBehalf: false,
                  },
                ],
              }
            : g
        );
      }
    } else {
      //For new group
      updated.push({
        id: group.id,
        groupName: group.groupName,
        modules: [
          {
            ...selectedModule,
            canCreate: false,
            canEdit: false,
            canCancel: false,
            canPrint: false,
            canBehalf: false,
          },
        ],
      });
    }
    setSelectedModules(updated);
  };

  const handleGroupCheck = (group: ModuleList, checked: boolean) => {
    let updated = [...selectedModules];

    if (checked) {
      const exists = updated.find((g) => g.id === group.id);
      if (!exists) updated.push(group);
    } else {
      updated = updated.filter((g) => g.id !== group.id);
    }

    setSelectedModules(updated);
  };

  return (
    <Modal
      opened={openModuleLookUp}
      onClose={() => setOpenModuleLookUp(false)}
      header={`Module List`}
      size="md"
      footer={
        <ModalFooterButton
          labelClose="Close"
          labelSubmit="Select"
          handleClose={() => setOpenModuleLookUp(false)}
          handleSubmit={() => setOpenModuleLookUp(false)}
        />
      }>
      <Container>
        <Flex direction={{ base: "column", sm: "row" }} align="start" gap={10} className="h-14">
          <Stack
            className="border-[#A8A8A8] flex flex-row items-center justify-between pl-4"
            style={{ border: "1px solid #A8A8A8", borderRadius: 10 }}>
            <Text size="sm" className="w-2/5" fw={200} c={"#6d6d6d"}>
              Search By:
            </Text>
            <Select
              variant="outline"
              size="md"
              radius={8}
              //   value={filterType}
              //   onChange={(val) => setFilterType(val!)}
              data={["Code", "Name"]}
              rightSection={<IconChevronDown color="#6d6d6d" size={18} />}
              className="w-full"
              styles={{ input: { fontWeight: 500, fontFamily: "Poppins", border: "none" } }}
            />
          </Stack>
          <TextInput
            variant="outline"
            size="md"
            placeholder="Search"
            // value={searchValue}
            // onChange={(e) => setSearchValue(e.currentTarget.value)}
            radius={8}
            className="w-1/2"
            leftSection={<IconSearch color="#6d6d6d" size={18} stroke={2} />}
            styles={{ input: { border: "1px solid #A8A8A8", fontWeight: 500, fontFamily: "Poppins" } }}
          />
          <IconRefresh
            className="cursor-pointer rounded-md p-1"
            style={{ background: "transparent", border: "1px solid #a8a8a8" }}
            size={40}
            color="#6d6d6d"
            // onClick={() => refetch()}
          />
        </Flex>
        <DataTable
          records={groupData}
          idAccessor="id"
          withTableBorder
          rootClassName="rounded-md border-2 z-10"
          headerClassName="bg-gray-100"
          borderRadius="md"
          highlightOnHover
          columns={[
            {
              accessor: "groupName",
              title: "Group",
              render: (record) => {
                const isExpanded = expandedModules.includes(record.id);

                return (
                  <div
                    className="flex items-center gap-2 cursor-pointer select-none"
                    onClick={() => {
                      setExpandedModules((prev) =>
                        isExpanded ? prev.filter((id) => id !== record.id) : [...prev, record.id]
                      );
                    }}>
                    <div className="flex items-center gap-2 pl-4">
                      <Checkbox
                        size="xs"
                        checked={selectedModules?.some((g) => g.id === record.id)}
                        onClick={(e) => e.stopPropagation()}
                        onChange={(e) => {
                          handleGroupCheck(record, e.currentTarget.checked);
                        }}
                      />
                    </div>
                    <IconCaretRightFilled
                      size={16}
                      className={cn("transition-transform duration-200", {
                        "rotate-90": isExpanded,
                      })}
                    />
                    <span className="font-medium">{record.groupName}</span>
                  </div>
                );
              },
            },
          ]}
          rowExpansion={{
            allowMultiple: true,
            expanded: { recordIds: expandedModules, onRecordIdsChange: setExpandedModules },
            content: ({ record }) => (
              <DataTable
                records={record.modules}
                rootClassName="rounded-md border-2 z-0"
                headerClassName="bg-gray-100"
                withTableBorder={false}
                borderRadius="sm"
                columns={[
                  {
                    accessor: "moduleName",
                    title: "Modules",
                    render: ({ id, moduleName, groupId, access }) => {
                      const checked = !!selectedModules.find((g) => g.id === groupId)?.modules.some((m) => m.id === id);
                      return (
                        <div className="flex items-center gap-2 pl-4">
                          <Checkbox
                            size="xs"
                            checked={checked}
                            onChange={() => handleSelectModule({ id, moduleName, groupId, access })}
                          />
                          <span>{moduleName}</span>
                        </div>
                      );
                    },
                  },
                ]}
              />
            ),
          }}
        />
      </Container>
    </Modal>
  );
}
