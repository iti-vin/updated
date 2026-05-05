import { Checkbox, Text } from "@mantine/core";
import "@mantine/dates/styles.css";
import "@mantine/core/styles.css";
import "@mantine/carousel/styles.css";
import { Flex } from "@mantine/core";
import { Button, DataTable, Select, TextInput } from "@shared/components";
import { useUserGroupStore } from "../../../../../store/store";
import { IconCaretRightFilled, IconCircleCaretDownFilled, IconSearch, IconSquarePlus } from "@tabler/icons-react";
import { cn } from "@/lib/utils";

import { Action } from "../../../../../assets/Values";
import { useState } from "react";
import { ModuleItem } from "@/modules/settings/UserGroup/models/response/userGroup";
import ModuleLookUp from "../../ModuleLookUp";

const ModuleTab = () => {
  const { viewItems, setOpenModuleLookUp } = useUserGroupStore();
  const [expandedModules, setExpandedModules] = useState<number[]>([]);
  const [specificModule, setSpecificModule] = useState<ModuleItem | null>(null);

  const hasReferenceGroup = viewItems.referenceGroup !== "";

  return (
    <>
      <Text
        style={{ color: "#6d6d6d" }}
        fz={{ base: 15, sm: 16, md: 17 }}
        className="font-bold text-center md:text-start"
        children="Modules"
      />

      <Flex justify={"space-between"} align={"center"}>
        <Flex align="center" gap="sm" mb="sm">
          <Flex align="center" gap="xs" className="rounded-lg border px-2 h-[38px] max-w-[12rem]">
            <Text className="text-[#969696] text-sm min-w-fit">Search By:</Text>
            <Select
              size="xs"
              data={["Module"]}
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

        {hasReferenceGroup && (
          <Button
            size="xs"
            variant="blue"
            leftSection={<IconSquarePlus size={18} />}
            children="Add Modules"
            className=""
            onClick={() => {
              setOpenModuleLookUp(true);
            }}
          />
        )}

        <ModuleLookUp />
      </Flex>

      <div className={`border rounded-md ${viewItems.moduleList.length == 0 ? "h-[150px]" : ""} flex flex-col`}>
        <DataTable
          records={viewItems.moduleList}
          idAccessor="id"
          withTableBorder
          rootClassName="rounded-md border-2"
          headerClassName="bg-gray-100"
          noRecordsText="No Selected Modules"
          borderRadius="md"
          rowClassName="text-red-500"
          highlightOnHover
          columns={[
            {
              accessor: "groupName",
              title: "Group",
              render: (record) => {
                const isExpanded = expandedModules.includes(record.id);

                return (
                  <div className="flex items-center gap-2 cursor-pointer select-none">
                    {hasReferenceGroup ? (
                      <div className="flex items-center gap-2 pl-4">
                        <Checkbox
                          size="xs"
                          disabled={!hasReferenceGroup}
                          //  checked={checked}
                          //  onChange={() => handleSelectModule({ id, moduleName, groupId })}
                        />
                      </div>
                    ) : null}

                    <IconCaretRightFilled
                      size={16}
                      className={cn("transition-transform duration-200", {
                        "rotate-90": isExpanded,
                      })}
                      onClick={() => {
                        setExpandedModules((prev) =>
                          isExpanded ? prev.filter((id) => id !== record.id) : [...prev, record.id]
                        );
                      }}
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
                highlightOnHover
                headerClassName="bg-gray-100"
                withTableBorder={false}
                borderRadius="sm"
                onRowClick={({ record: module }) => {
                  setSpecificModule(module);
                }}
                rowClassName={(module) =>
                  module.id === specificModule?.id && module.groupId === specificModule?.groupId ? "bg-blue-50" : ""
                }
                columns={[
                  {
                    accessor: "moduleName",
                    title: "Modules",
                    render: ({ moduleName }) => {
                      return (
                        <div className={`flex items-center gap-2 ${hasReferenceGroup ? "pl-10" : "pl-5"}`}>
                          {hasReferenceGroup && (
                            <>
                              <Checkbox
                                size="xs"
                                disabled={!hasReferenceGroup}
                                //  checked={checked}
                                onChange={(e) => e.stopPropagation()}
                              />
                            </>
                          )}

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
      </div>

      {/* Permissions */}

      <div className={`border rounded-md overflow-hidden mt-3 flex flex-col ${specificModule ? "" : "h-[150px]"}`}>
        <div className="bg-gray-100 text-sm font-semibold px-3 py-2 border-b ">
          Permissions {specificModule && <>- {specificModule.moduleName}</>}
        </div>

        {specificModule ? (
          <>
            <DataTable
              withTableBorder={false}
              records={[specificModule]}
              columns={[
                {
                  accessor: "CanCreate",
                  title: <span className="font-light">Create</span>,
                  textAlign: "center",
                  render: () =>
                    specificModule?.access?.includes(Action.Create) && (
                      <div className="flex justify-center">
                        <Checkbox
                          size="xs"
                          checked={!!specificModule.canCreate}
                          disabled={!hasReferenceGroup}
                          //   onChange={(e) =>
                          //     onToggle(specificModule.id, specificModule.groupId, "canCreate", e.currentTarget.checked)
                          //   }
                        />
                      </div>
                    ),
                },
                {
                  accessor: "CanEdit",
                  title: <span className="font-light">Edit</span>,
                  textAlign: "center",
                  render: () =>
                    specificModule?.access?.includes(Action.Edit) && (
                      <div className="flex justify-center">
                        <Checkbox
                          size="xs"
                          checked={!!specificModule.canEdit}
                          disabled={!hasReferenceGroup}
                          //   onChange={(e) =>
                          //     onToggle(specificModule.id, specificModule.groupId, "canEdit", e.currentTarget.checked)
                          //   }
                        />
                      </div>
                    ),
                },
                {
                  accessor: "CanCancel",
                  title: <span className="font-light">Cancel</span>,
                  textAlign: "center",
                  render: () =>
                    specificModule?.access?.includes(Action.Cancel) && (
                      <div className="flex justify-center">
                        <Checkbox
                          size="xs"
                          checked={!!specificModule.canCancel}
                          disabled={!hasReferenceGroup}
                          // onChange={(e) => onToggle(module.id, module.groupId, "CanCreate", e.currentTarget.checked)}
                        />
                      </div>
                    ),
                },
                {
                  accessor: "CanPrint",
                  title: <span className="font-light">Print</span>,
                  textAlign: "center",
                  render: () =>
                    specificModule?.access?.includes(Action.Print) && (
                      <div className="flex justify-center">
                        <Checkbox
                          size="xs"
                          checked={!!specificModule.canPrint}
                          disabled={!hasReferenceGroup}
                          // onChange={(e) => onToggle(module.id, module.groupId, "CanCreate", e.currentTarget.checked)}
                        />
                      </div>
                    ),
                },
              ]}
            />
          </>
        ) : (
          <div className="flex flex-1 items-center justify-center">
            <span className="text-gray-500 text-sm">Select a module to manage its permissions</span>
          </div>
        )}
      </div>
    </>
  );
};

export default ModuleTab;
