import "mantine-datatable/styles.layer.css";
import { Checkbox, ModalProps, Stack, Text } from "@mantine/core";
import "@mantine/dates/styles.css";
import "@mantine/core/styles.css";
import "@mantine/carousel/styles.css";
import { ScrollArea, Flex } from "@mantine/core";
import { Button, DataTable, Modal, Select, TextArea, TextInput } from "@shared/components";
import { useUserGroupStore } from "../../../store/store";
import { ModalNames } from "@shared/assets/enums/Modal";
import ModalFooterButton from "@shared/ui/modals/footer";
import { useNewUserGroupForm } from "@shared/hooks/useForm/UserGroup";
import { useMediaQuery } from "@mantine/hooks";
import BottomPopover from "@shared/ui/display/BottomPopover";
import {
  IconCaretRightFilled,
  IconCircleCaretDownFilled,
  IconSearch,
  IconSquarePlus,
  IconTrash,
} from "@tabler/icons-react";
import { cn } from "@/lib/utils";
import ModuleLookUp from "./ModuleLookUp";
import { appendFormData } from "@shared/hooks/useAppendForm";
import { useEffect, useState } from "react";
import { ModuleItem, ModuleList } from "../../../models/response/userGroup";
import { Action } from "../../../assets/Values";

type NewFormValues = ReturnType<typeof useNewUserGroupForm>;

interface NewApprovalSetupProps extends ModalProps {
  newForm: NewFormValues;
}

export default function NewUserGroup({ opened, onClose, newForm }: NewApprovalSetupProps) {
  const small = useMediaQuery("(max-width: 40em)");
  const {
    setOpenDialog,
    setOpenConfirmation,
    setOpenModuleLookUp,
    selectedModules,
    setUserGroupData,
    setSelectedModules,
    specificModule,
    setSpecificModule,
  } = useUserGroupStore();
  const [expandedModules, setExpandedModules] = useState<number[]>([]);
  const [batchSelectedModule, setBatchSelectedModule] = useState<ModuleList[] | null>(null); // For bottom pop over

  const showBottomPopOver =
    batchSelectedModule?.length !== 0 && batchSelectedModule !== undefined && batchSelectedModule !== null;

  const handleSubmit = (values: typeof newForm.values) => {
    let formData = new FormData();
    setUserGroupData({
      ...values,
    });

    appendFormData(formData, {
      ...values,
    });

    setOpenDialog(ModalNames.Empty);
    setOpenConfirmation(ModalNames.RequestConfirmation);
  };

  const handleClose = () => {
    if (newForm.isDirty()) setOpenConfirmation(ModalNames.DiscardConfirmation);
    else {
      setOpenDialog(ModalNames.Empty);
      setSpecificModule(null);
      setSelectedModules([]);
      setBatchSelectedModule([]);
    }
  };

  const handleDelete = (id: number, groupId: number, type: string) => {
    if (type === "Group") {
      const filtered = selectedModules.filter((group) => group.id !== groupId);
      setSelectedModules(filtered);
      setSpecificModule(null);
    } else if (type === "Module") {
      const group = selectedModules.find((g) => g.id === groupId);
      const filteredModules = group?.modules.filter((m) => m.id !== id);
      const updated = filteredModules?.length
        ? selectedModules.map((g) => (g.id === groupId ? { ...g, modules: filteredModules } : g))
        : selectedModules.filter((g) => g.id !== groupId);
      setSelectedModules(updated);

      if (id === specificModule?.id) {
        setSpecificModule(null);
      }
    }
  };

  const handlePermission = (moduleId: number, groupId: number, key: string, value: boolean) => {
    const updated = selectedModules.map((group) => {
      if (group.id !== groupId) return group;
      const updatedModules = group.modules.map((mod) => (mod.id === moduleId ? { ...mod, [key]: value } : mod));
      return { ...group, modules: updatedModules };
    });

    setSelectedModules(updated);

    if (moduleId == specificModule?.id && groupId == specificModule?.groupId) {
      setSpecificModule({
        ...specificModule,
        [key]: value,
      });
    }
  };

  const handleSelectAll = () => {
    const all = selectedModules.map((group) => ({
      id: group.id,
      groupName: group.groupName,
      modules: [...group.modules],
    }));
    setBatchSelectedModule(all);
  };

  const handleGroupCheck = (group: ModuleList, checked: boolean) => {
    let updated = batchSelectedModule ? [...batchSelectedModule] : [];

    if (checked) {
      const exists = updated.find((g) => g.id === group.id);
      if (!exists) updated.push(group);
    } else {
      updated = updated.filter((g) => g.id !== group.id);
    }

    setBatchSelectedModule(updated);
  };

  const handleModuleSelect = (group: ModuleList, module: ModuleItem, checked: boolean) => {
    let updated = batchSelectedModule ? [...batchSelectedModule] : [];

    const existingGroup = updated.find((g) => g.id === group.id);

    if (checked) {
      if (existingGroup) {
        const newGroup = {
          ...existingGroup,
          modules: existingGroup.modules.some((m) => m.id === module.id)
            ? existingGroup.modules
            : [...existingGroup.modules, module],
        };
        updated = updated.map((g) => (g.id === group.id ? newGroup : g));
      } else {
        updated = [
          ...updated,
          {
            id: group.id,
            groupName: group.groupName,
            modules: [module],
          },
        ];
      }
    } else {
      if (existingGroup) {
        const filteredModules = existingGroup.modules.filter((m) => m.id !== module.id);
        if (filteredModules.length === 0) {
          updated = updated.filter((g) => g.id !== group.id);
        } else {
          const newGroup = { ...existingGroup, modules: filteredModules };
          updated = updated.map((g) => (g.id === group.id ? newGroup : g));
        }
      }
    }

    setBatchSelectedModule(updated);
  };

  const handleBatchDelete = () => {
    const updated = selectedModules
      .map((group) => ({
        ...group,
        modules: group.modules.filter(
          (m) => !batchSelectedModule?.some((g) => g.id === group.id && g.modules.some((sm) => sm.id === m.id))
        ),
      }))
      .filter((group) => group.modules.length > 0); //For if no group

    setSelectedModules(updated);
    setBatchSelectedModule([]);
  };

  const totalModulesCount = batchSelectedModule?.reduce((count, group) => count + (group.modules?.length || 0), 0);

  useEffect(() => {
    if (selectedModules.length == 0) {
      setSpecificModule(null);
    }
  }, [selectedModules]);

  return (
    <Modal
      header="New User Group"
      opened={opened}
      onClose={() => {
        onClose();
      }}
      formProps={{ onSubmit: newForm.onSubmit(handleSubmit), id: "new-user-group" }}
      footer={<ModalFooterButton handleClose={handleClose} formId="new-user-group" labelSubmit="Save" />}>
      <ScrollArea
        className="flex flex-col gap-5 mt-3 w-full text-[#6d6d6d] relative"
        h="65vh"
        styles={{ scrollbar: { display: "none" } }}>
        <Stack className="w-full h-full gap-4">
          <Flex className="gap-4 flex-col md:flex-row">
            <TextInput
              size="md"
              radius={8}
              withAsterisk
              label="User Group Name"
              placeholder="Enter user group name"
              className="w-full"
              {...newForm.getInputProps("userGroupName")}
              max={14}
              classNames={{ input: "poppins" }}
              error={String(newForm.errors.userGroupName === undefined ? "" : newForm.errors.userGroupName)}
              styles={{ label: { color: "#6d6d6d", fontSize: "15px" } }}
            />
            <Select
              classNames={{ input: "poppins" }}
              size={small ? "xs" : "md"}
              className="w-full"
              styles={{ label: { color: "#6d6d6d", fontSize: "16px" } }}
              code="frequency"
              label="Reference Group"
              {...newForm.getInputProps("referenceGroup")}
              placeholder="Select reference group"
              error={String(newForm.errors.group === undefined ? "" : newForm.errors.group)}
              data={[]}
              // onChange={(selectedValue) => {
              //   const selected = payrollGroupData.find((option) => option.value === selectedValue);
              //   newForm.setFieldValue("group", selected?.value || "");
              // }}
            />
          </Flex>

          <TextArea
            label="Description"
            rows={3}
            value={newForm.getValues().description || ""}
            onChange={(event) => {
              newForm.setFieldValue("description", event.target.value);
              newForm.clearFieldError("description");
            }}
            className="w-full"
            name="description"
            placeholder="Enter description"
            classNames={{ input: "poppins" }}
            error={newForm.errors.description}
            size={"md"}
            styles={{ label: { color: "#6d6d6d", fontSize: "16px" } }}
          />

          <Text
            style={{ color: "#6d6d6d" }}
            fz={{ base: 15, sm: 16, md: 17 }}
            className="font-bold text-center md:text-start"
            children="Modules"
          />

          <Flex justify={"space-between"} align={"center"}>
            <Flex align="center" gap="sm" mb="sm">
              <Flex align="center" gap="xs" className="rounded-lg border px-2 h-[38px] max-w-[25rem] w-[20rem]">
                <Text className="text-[#969696] text-sm min-w-fit">Search By:</Text>
                <Select
                  size="xs"
                  data={["Module"]}
                  // value={searchField}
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

            <ModuleLookUp />
          </Flex>

          <div className={`border rounded-md ${selectedModules.length == 0 ? "h-[150px]" : ""} flex flex-col`}>
            <DataTable
              records={selectedModules}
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
                        <div className="flex items-center gap-2 pl-4">
                          <Checkbox
                            size="xs"
                            checked={batchSelectedModule?.some((g) => g.id === record.id)}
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
                {
                  accessor: "id",
                  title: "Action",
                  textAlign: "center",
                  render: ({ id }) => {
                    return (
                      <div className="items-center justify-center flex">
                        <IconTrash
                          color="#6d6d6d"
                          className="cursor-pointer"
                          size={18}
                          onClick={() => handleDelete(id, id, "Group")}
                        />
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
                        render: (module) => {
                          return (
                            <div className="flex items-center gap-2 pl-10">
                              <Checkbox
                                size="xs"
                                checked={batchSelectedModule?.some(
                                  (g) => g.id === record.id && g.modules.some((m) => m.id === module.id)
                                )}
                                onClick={(e) => e.stopPropagation()}
                                onChange={(e) => {
                                  handleModuleSelect(record, module, e.currentTarget.checked);
                                }}
                              />
                              <span>{module.moduleName}</span>
                            </div>
                          );
                        },
                      },
                      {
                        accessor: "id",
                        title: <div className="pr-5">Action</div>,
                        textAlign: "center",
                        render: ({ id, groupId }) => {
                          return (
                            <div className="items-center justify-center flex pr-4">
                              <IconTrash
                                color="#6d6d6d"
                                className="cursor-pointer"
                                size={18}
                                onClick={(e) => {
                                  e.stopPropagation();
                                  handleDelete(id, groupId, "Module");
                                }}
                              />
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

          <div className={`border rounded-md overflow-hidden flex flex-col ${specificModule ? "" : "h-[150px]"}`}>
            <div className="bg-gray-100 text-sm font-semibold px-3 py-2 border-b">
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
                              onChange={(e) =>
                                handlePermission(
                                  specificModule.id,
                                  specificModule.groupId,
                                  "canCreate",
                                  e.currentTarget.checked
                                )
                              }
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
                              onChange={(e) =>
                                handlePermission(
                                  specificModule.id,
                                  specificModule.groupId,
                                  "canEdit",
                                  e.currentTarget.checked
                                )
                              }
                            />
                          </div>
                        ),
                    },
                    ...(specificModule.groupId === 1
                      ? [
                          {
                            accessor: "CanBehalf",
                            title: <span className="font-light">File on Behalf</span>,
                            textAlign: "center" as const,
                            render: () =>
                              specificModule?.access?.includes(Action.FileOnBehalf) && (
                                <div className="flex justify-center">
                                  <Checkbox
                                    size="xs"
                                    checked={!!specificModule.canBehalf}
                                    onChange={(e) =>
                                      handlePermission(
                                        specificModule.id,
                                        specificModule.groupId,
                                        "canBehalf",
                                        e.currentTarget.checked
                                      )
                                    }
                                  />
                                </div>
                              ),
                          },
                        ]
                      : []),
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
                              onChange={(e) =>
                                handlePermission(
                                  specificModule.id,
                                  specificModule.groupId,
                                  "canCancel",
                                  e.currentTarget.checked
                                )
                              }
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
                              onChange={(e) =>
                                handlePermission(
                                  specificModule.id,
                                  specificModule.groupId,
                                  "canPrint",
                                  e.currentTarget.checked
                                )
                              }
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

          <BottomPopover
            visible={showBottomPopOver}
            selectedCount={totalModulesCount || 0}
            onClose={() => setBatchSelectedModule(null)}
            onSelectAll={handleSelectAll}
            onDelete={handleBatchDelete}
          />
        </Stack>
      </ScrollArea>
    </Modal>
  );
}
