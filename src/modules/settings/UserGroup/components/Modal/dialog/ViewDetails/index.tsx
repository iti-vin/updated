import { Flex, ScrollArea, Stack, Tabs } from "@mantine/core";
import { ModalProps } from "@shared/assets/types/Modal";
// import { useLVViewDetailsById } from "../../../hooks/useFilings";
import { Modal, Select, TextArea, TextInput } from "@shared/components";
import { useUserGroupStore } from "../../../../store/store";
import { useMediaQuery } from "@mantine/hooks";
import { useEditUserGroupForm } from "@shared/hooks/useForm/UserGroup";
import ModuleTab from "./tabs/ModuleTab";
import UserTab from "./tabs/UserTab";
import { useEffect } from "react";
import ModalFooterButton from "@shared/ui/modals/footer";
import { UserGroupValues } from "@/modules/settings/UserGroup/assets/Values";
import { appendFormData } from "@shared/hooks/useAppendForm";
import { ModalNames } from "@shared/assets/enums/Modal";

type EditFormValues = ReturnType<typeof useEditUserGroupForm>;

interface ViewEditProps extends ModalProps {
  editForm: EditFormValues;
}

export default function ViewDetails({ opened, onClose, editForm }: ViewEditProps) {
  const { viewItems, setViewItems, setUserGroupData, setOpenDialog, setOpenConfirmation } = useUserGroupStore();
  const small = useMediaQuery("(max-width: 40em)");

  const hasReferenceGroup = viewItems.referenceGroup !== "";

  //   const { data: viewDetailsItem, isFetching, refetch } = useLVViewDetailsById(viewItems.filing.id, panel!);

  //   useEffect(() => {
  //     if (viewDetailsItem) {
  //       setSingleItem(viewDetailsItem);
  //     }
  //   }, [isFetching]);

  const onHandleClose = () => {
    // queryClient.invalidateQueries({ queryKey: ["leave", "details"] });
    onClose();
    setViewItems(UserGroupValues);
  };

  useEffect(() => {
    editForm.setValues({
      userGroupName: viewItems.userGroupName,
      referenceGroup: viewItems.referenceGroup,
      description: viewItems.description,
    });
  }, [viewItems]);

  const handleUpdate = (values: typeof editForm.values) => {
    let formData = new FormData();
    setUserGroupData({
      ...values,
    });

    appendFormData(formData, {
      ...values,
    });
    setOpenDialog(ModalNames.Empty);
    setOpenConfirmation(ModalNames.DetailsConfirmation);
  };

  return (
    <Modal
      header={`User Group - ${viewItems.userGroupName}`}
      size="lg"
      opened={opened}
      onClose={onHandleClose}
      //   isLoading={isFetching}
      //   onLoading={refetch}
      formProps={{ onSubmit: editForm.onSubmit(handleUpdate), id: "edit-user-group" }}
      footer={
        hasReferenceGroup ? (
          <>
            <ModalFooterButton handleClose={onHandleClose} formId="edit-user-group" labelSubmit="Save" />{" "}
          </>
        ) : null
      }>
      <ScrollArea
        className="flex flex-col gap-5 mt-3 w-full text-[#6d6d6d] relative"
        h="100vh"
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
              {...editForm.getInputProps("userGroupName")}
              max={14}
              classNames={{ input: "poppins" }}
              // error={String(editForm.errors.code === undefined ? "" : editForm.errors.code)}
              styles={{ label: { color: "#6d6d6d", fontSize: "15px" } }}
              disabled={!hasReferenceGroup}
            />

            {hasReferenceGroup && (
              <>
                <Select
                  classNames={{ input: "poppins" }}
                  size={small ? "xs" : "md"}
                  className="w-full"
                  styles={{ label: { color: "#6d6d6d", fontSize: "16px" } }}
                  code="frequency"
                  label="Reference Group"
                  {...editForm.getInputProps("referenceGroup")}
                  placeholder="Select reference group"
                  error={String(editForm.errors.group === undefined ? "" : editForm.errors.group)}
                  data={[]}
                  // onChange={(selectedValue) => {
                  //   const selected = payrollGroupData.find((option) => option.value === selectedValue);
                  //   editForm.setFieldValue("group", selected?.value || "");
                  // }}
                />
              </>
            )}
          </Flex>

          <TextArea
            label="Description"
            rows={3}
            value={editForm.getValues().description || ""}
            onChange={(event) => {
              editForm.setFieldValue("description", event.target.value);
              editForm.clearFieldError("description");
            }}
            className="w-full"
            name="description"
            placeholder="Enter description"
            classNames={{ input: "poppins" }}
            error={editForm.errors.description}
            size={"md"}
            styles={{ label: { color: "#6d6d6d", fontSize: "16px" } }}
            disabled={!hasReferenceGroup}
          />

          <Tabs variant="pills" defaultValue="modules" className="h-full">
            <Tabs.List className={"items-center h-[5%] sticky top-0 z-10 bg-white pb-1"}>
              <Tabs.List className="h-[5%]">
                <Tabs.Tab value="modules" className="btn-view" children="Modules" />
                <Tabs.Tab value="users" className="btn-view" children="Users" />
              </Tabs.List>
            </Tabs.List>

            <Tabs.Panel value="modules" className={`h-auto py-4 md:h-full`}>
              <ModuleTab />
            </Tabs.Panel>
            <Tabs.Panel value="users" className="h-auto md:h-[95%] py-4">
              <UserTab />
            </Tabs.Panel>
          </Tabs>
        </Stack>
      </ScrollArea>
    </Modal>
  );
}
