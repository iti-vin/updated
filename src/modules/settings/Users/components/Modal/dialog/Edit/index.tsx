import "mantine-datatable/styles.layer.css";
import { Checkbox, Flex, Grid, ModalProps, Stack, Table, Text, Tooltip } from "@mantine/core";
import "@mantine/dates/styles.css";
import "@mantine/core/styles.css";
import "@mantine/carousel/styles.css";
import { ScrollArea } from "@mantine/core";
import { Button, Modal, Select, TextArea, TextInput } from "@shared/components";
import { ModalNames, SelectionMode } from "@shared/assets/enums/Modal";
import ModalFooterButton from "@shared/ui/modals/footer";
import { useUserStore } from "@/modules/settings/Users/store/store";
import { useUserFormContext } from "@/modules/settings/Users/context";
// import { useEmployeeListStore } from "@shared/modules/store/EmployeeListStore";
import { useCompanyListStore } from "@shared/modules/store/CompanyListStore";
import { useMediaQuery } from "@mantine/hooks";
import { FieldType } from "@shared/components/input-fields/text-input";
import { passwordExpirationData, permissionKey, permissionsConfig } from "@/modules/settings/Users/assets/Values";
import { IconInfoCircle, IconSquarePlus, IconTrash } from "@tabler/icons-react";
import { cn } from "@/lib/utils";
import { useGlobalStore } from "@shared/store";
import { CompanyItems } from "@shared/api/lookups/companyList";
import { CompanyListModal } from "@shared/modules/CompanyListModal";
import { usePayrollGroups } from "@shared/api/lookups";
import { useGetAllUserGroup } from "@/modules/settings/Users/services/query";

export default function NewUser({ opened, onClose }: ModalProps) {
  const {
    profileData,
    checkedPermissions,
    setFormData,
    setOpenDialog,
    setOpenConfirmation,
    viewItems,
    setCheckedPermissions,
    setUserData,
  } = useUserStore();
  const { editForm } = useUserFormContext();
  const small = useMediaQuery("(max-width: 40em)");

  const valueMap: Record<string, boolean> = {
    [permissionKey.MobileLogin]: viewItems.permission.allowMobileLogin,
    [permissionKey.ViewSalary]: viewItems.permission.allowViewSalary,
    [permissionKey.TimeKeeping]: viewItems.permission.allowTimekeepingVerification,
    [permissionKey.PayrollPosting]: viewItems.permission.allowPayrollPosting,
  };

  const permissions = permissionsConfig.map((p) => ({
    ...p,
    value: valueMap[p.key],
  }));

  const handleCheckPermissions = (key: string) => {
    let updated = [...checkedPermissions];

    if (updated.includes(key)) {
      updated = updated.filter((k) => k !== key);
    } else {
      updated.push(key);
    }

    setCheckedPermissions(updated);
  };

  const { setOpenCompanyList, openCompanyList } = useGlobalStore();
  const { companies, setCompanies, selectedCompanyRecords, setSelectedCompanyRecords } = useCompanyListStore();

  const handleSelectCompany = (values: CompanyItems[]) => {
    setCompanies(values.filter((val) => val.id !== 0));
    setOpenCompanyList(false);
  };

  const handleDeleteCompany = (id: number) => {
    const filteredCompanies = companies.filter((company) => company.id !== id);
    setCompanies(filteredCompanies);
    setSelectedCompanyRecords(filteredCompanies);
  };

  const { data: payrollGroupData } = usePayrollGroups();
  const { data: userGroupData } = useGetAllUserGroup();

  const handleSubmit = (values: typeof editForm.values) => {
    setUserData({
      employeeName: viewItems.userInformation.name,
      employeeAddress: profileData?.personalInformation.emailAddress!,
      username: viewItems.userInformation.username,
      passwordExpiration: values.passwordExpiration,
      userGroup: values.userGroup.name,
      payrollGroup: values.payrollGroup.name,
    });

    setFormData({
      username: viewItems.userInformation.username,
      employee: {
        branchId: profileData?.recordInformation.workInformation.company.branch.id!,
        department: {
          id: profileData?.recordInformation.workInformation.company.department.id!,
          name: profileData?.recordInformation.workInformation.company.department.name!,
        },
        company: {
          id: profileData?.recordInformation.workInformation.company.id!,
          name: profileData?.recordInformation.workInformation.company.name!,
          code: profileData?.recordInformation.workInformation.company.code!,
          isActive: true,
        },
        id: profileData?.id!,
        code: profileData?.code!,
        name: profileData?.personalInformation.name.formalName!,
        firstName: profileData?.personalInformation.name.firstName!,
        middleName: profileData?.personalInformation.name.middleName!,
        lastName: profileData?.personalInformation.name.lastName!,
        // emailAddress: profileData?.personalInformation.emailAddress!,
        emailAddress: "emailaddress@gmail.com",
      },
      description: values.description,
      userGroup: { id: values.userGroup.id, name: values.userGroup.name },
      payrollGroup: { id: values.payrollGroup.id, name: values.payrollGroup.name },
      passwordExpiration: values.passwordExpiration,
      allowToViewSalary: values.allowToViewSalary,
      allowMobileLogin: values.allowMobileLogin,
      allowTimekeepingVerification: values.allowTimekeepingVerification,
      allowPayrollPosting: values.allowPayrollPosting,
      isAdministrator: values.isAdministrator,
      isActive: values.isActive,

      companies: companies.map((comp) => ({
        id: comp.id,
        code: comp.code.generalCode,
        name: comp.name.businessName,
        isActive: true,
      })),

      id: profileData?.id!,
      guid: profileData?.guid!,
    });

    setOpenDialog(ModalNames.Empty);
    setOpenConfirmation(ModalNames.DetailsConfirmation);
  };

  const handleClose = () => {
    if (editForm.isDirty()) setOpenConfirmation(ModalNames.DiscardConfirmation);
    else {
      setOpenDialog(ModalNames.Empty);
      setCheckedPermissions([]);
      setCompanies([]);
    }
  };

  return (
    <Modal
      header="Edit User"
      opened={opened}
      onClose={() => {
        onClose();
      }}
      formProps={{ onSubmit: editForm.onSubmit(handleSubmit), id: "edit-user" }}
      footer={<ModalFooterButton handleClose={handleClose} formId="edit-user" labelSubmit="Save" />}>
      <ScrollArea
        className="flex flex-col gap-5 mt-3 w-full text-[#6d6d6d] relative"
        h="65vh"
        styles={{ scrollbar: { display: "none" } }}>
        <Stack>
          {/* Account Information */}
          <Stack className="w-full h-full gap-4">
            <Text
              style={{ color: "#6d6d6d" }}
              fz={{ base: 15, sm: 16, md: 17 }}
              className="font-bold text-center md:text-start"
              children="Account Information"
            />

            <Flex direction={{ base: "column", sm: "row" }} className="w-full" gap={20}>
              <TextInput
                size={small ? "xs" : "md"}
                disabled={viewItems.isActive}
                className="w-full"
                code="employee"
                label="Employee Name"
                type={FieldType.TextInput}
                placeholder="Select Employee"
                value={viewItems.userInformation.name}
              />

              <TextInput
                size={small ? "xs" : "md"}
                disabled={viewItems.isActive}
                className="w-full"
                code="emailAddress"
                label="Email Address"
                value={viewItems.userInformation.emailAddress}
              />
            </Flex>
            <Flex direction={{ base: "column", sm: "row" }} className="w-full" gap={20}>
              <TextInput
                size={small ? "xs" : "md"}
                disabled={viewItems.isActive}
                className="w-full"
                code="userName"
                label="Username"
                value={viewItems.userInformation.username}
              />

              <Select
                classNames={{ input: "poppins" }}
                size={small ? "xs" : "md"}
                className="w-full"
                styles={{ label: { color: "#6d6d6d", fontSize: "16px" } }}
                code="passwordExpiration"
                label="Select Password Expiration"
                data={passwordExpirationData}
                {...editForm.getInputProps("passwordExpiration")}
                placeholder="Select password expiration"
              />
            </Flex>
            <TextArea
              label="Description"
              placeholder="Enter Description"
              rows={3}
              value={editForm.getValues().description || ""}
              onChange={(event) => {
                editForm.setFieldValue("description", event.target.value);
                editForm.clearFieldError("description");
              }}
              className="w-full"
              name="Remarks"
              classNames={{ input: "poppins" }}
              size={"md"}
              styles={{ label: { color: "#6d6d6d", fontSize: "16px" } }}
            />
          </Stack>

          {/* Permission Access Right */}
          <Stack>
            <Stack>
              <Text
                style={{ color: "#6d6d6d" }}
                fz={{ base: 15, sm: 16, md: 17 }}
                className="font-bold text-center md:text-start py-2"
                children="Permissions"
              />

              <Grid columns={12} gutter="md">
                {permissions.map((p) => {
                  const isChecked = checkedPermissions.includes(p.key);
                  return (
                    <Grid.Col span={6} key={p.key}>
                      <Stack
                        className={cn(
                          "w-full flex flex-row px-4 py-3 rounded-md items-center border-[1.5px] transition-colors duration-150",
                          isChecked ? "border-blue-500" : "border-[#A8A8A8]"
                        )}
                        onClick={() => handleCheckPermissions(p.key)}>
                        <Checkbox
                          size="xs"
                          radius={0}
                          label={p.label}
                          checked={isChecked}
                          styles={{ input: { border: "1.5px solid #a8a8a8" } }}
                          classNames={{
                            label: "font-normal text-[15px]",
                            input: "border border-gray-500",
                          }}
                          onChange={() => handleCheckPermissions(p.key)}
                        />
                      </Stack>
                    </Grid.Col>
                  );
                })}
              </Grid>
            </Stack>
            <Stack>
              <Text
                style={{ color: "#6d6d6d" }}
                fz={{ base: 15, sm: 16, md: 17 }}
                className="font-bold text-center md:text-start py-2"
                children="Access Rights"
              />

              <Flex direction={{ base: "column", sm: "row" }} className="w-full" gap={20}>
                <Select
                  classNames={{ input: "poppins" }}
                  size={small ? "xs" : "md"}
                  className="w-full"
                  styles={{ label: { color: "#6d6d6d", fontSize: "16px" } }}
                  code="schedule"
                  label="User Group"
                  defaultValue={String(
                    editForm.values.userGroup.id === 0
                      ? viewItems.accessRight.userGroup.id
                      : editForm.values.userGroup.id
                  )}
                  data={userGroupData?.items.map((item) => ({ value: item.id.toString(), label: item.name })) || []}
                  onChange={(selectedValue) => {
                    const selected = userGroupData?.items.find((option) => option.id.toString() === selectedValue);
                    editForm.setFieldValue("userGroup", { id: selected?.id!, name: selected?.name! });
                    editForm.clearFieldError("userGroup.id");
                  }}
                  placeholder="Select user group"
                  withAsterisk
                  error={String(editForm.errors.userGroup === undefined ? "" : editForm.errors.userGroup)}
                />

                <Select
                  classNames={{ input: "poppins" }}
                  size={small ? "xs" : "md"}
                  className="w-full"
                  styles={{ label: { color: "#6d6d6d", fontSize: "16px" } }}
                  label={
                    <div className="flex items-center gap-1">
                      Payroll Processing Rights
                      <Tooltip
                        label="This determines which payroll types the user can process in the payroll processing module."
                        withArrow
                        position="right"
                        styles={{
                          tooltip: {
                            maxWidth: 220,
                            whiteSpace: "normal",
                          },
                        }}>
                        <IconInfoCircle size={16} className="bg-gray-500 cursor-pointer text-white rounded-full" />
                      </Tooltip>
                    </div>
                  }
                  data={payrollGroupData?.items.map((item) => ({ value: item.id.toString(), label: item.name })) || []}
                  onChange={(selectedValue) => {
                    const selected = payrollGroupData?.items.find((option) => option.id.toString() === selectedValue);
                    editForm.setFieldValue("payrollGroup", { id: selected?.id!, name: selected?.name! });
                  }}
                  placeholder="Select payroll type"
                  error={String(editForm.errors.userGroup === undefined ? "" : editForm.errors.userGroup)}
                />
              </Flex>
            </Stack>
          </Stack>

          {/* Company Access */}
          <Stack>
            <Stack>
              <Text
                style={{ color: "#6d6d6d" }}
                fz={{ base: 15, sm: 16, md: 17 }}
                className="font-bold text-center md:text-start py-2"
                children="Company Access"
              />

              <TextInput
                size={small ? "xs" : "md"}
                className="w-full"
                code="schedule"
                label="Default Company"
                placeholder="ABC Company Inc."
                disabled
              />
            </Stack>
            <Stack>
              <Text
                style={{ color: "#6d6d6d" }}
                fz={{ base: 15, sm: 16, md: 17 }}
                className="font-bold text-center md:text-start py-2"
                children="Other Companies"
              />

              <Table withTableBorder className="rounded">
                <Table.Tbody>
                  <Table.Tr>
                    <Table.Td className="font-semibold bg-gray-200">Code</Table.Td>
                    <Table.Td className="font-semibold bg-gray-200">Company</Table.Td>
                    <Table.Td className="font-semibold w-[10%] text-center bg-gray-200">Action</Table.Td>
                  </Table.Tr>

                  {companies.map((comp) => (
                    <Table.Tr>
                      <Table.Td>{comp.code.generalCode}</Table.Td>
                      <Table.Td>{comp.name.businessName}</Table.Td>
                      <Table.Td className="flex justify-center cursor-pointer">
                        <IconTrash className="" onClick={() => handleDeleteCompany(comp.id)} />
                      </Table.Td>
                    </Table.Tr>
                  ))}

                  <Table.Tr>
                    <Button
                      size="xs"
                      variant="outline"
                      leftSection={<IconSquarePlus size={16} />}
                      onClick={() => setOpenCompanyList(true)}
                      className="w-fit text-[#559cda]">
                      <Text fz={14} fw={500}>
                        Add Company
                      </Text>
                    </Button>

                    <CompanyListModal
                      opened={openCompanyList}
                      onClose={() => setOpenCompanyList(false)}
                      onSelect={handleSelectCompany}
                      selectedCompanyRecords={selectedCompanyRecords}
                      setSelectedCompanyRecords={setSelectedCompanyRecords!}
                      selectionMode={SelectionMode.Multiple}
                    />
                  </Table.Tr>
                </Table.Tbody>
              </Table>
            </Stack>
          </Stack>
        </Stack>
      </ScrollArea>
    </Modal>
  );
}
