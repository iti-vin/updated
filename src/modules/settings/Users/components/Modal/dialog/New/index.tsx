// import "mantine-datatable/styles.layer.css";
import { Checkbox, Flex, Grid, ModalProps, Stack, Table, Text, Textarea, Tooltip } from "@mantine/core";
import "@mantine/dates/styles.css";
import "@mantine/core/styles.css";
import "@mantine/carousel/styles.css";
import { ScrollArea } from "@mantine/core";
import { Button, Modal, Select, TextInput } from "@shared/components";
import { ModalNames, SelectionMode } from "@shared/assets/enums/Modal";
import ModalFooterButton from "@shared/ui/modals/footer";
import { useUserStore } from "@/modules/settings/Users/store/store";
import { useUserFormContext } from "@/modules/settings/Users/context";
import { useEmployeeListStore } from "@shared/modules/store/EmployeeListStore";
import { useMediaQuery } from "@mantine/hooks";
import { useGlobalStore } from "@shared/store";
import { Employee } from "@shared/api/lookups/employee";
import { FieldType } from "@shared/components/input-fields/text-input";
import { passwordExpirationData, permissionsConfig } from "@/modules/settings/Users/assets/Values";
import EmployeeList from "@shared/modules/EmployeeList";
import { usePayrollGroups, useProfileByIdQuery } from "@shared/api/lookups";
import { useGetAllUserGroup } from "@/modules/settings/Users/services/query";
import { IconInfoCircle, IconSquarePlus, IconTrash } from "@tabler/icons-react";
import { cn } from "@/lib/utils";
import { toTitleCase } from "@shared/utils/sharedUtils";
import { CompanyItems } from "@shared/api/lookups/companyList";
import { useCompanyListStore } from "@shared/modules/store/CompanyListStore";
import { CompanyListModal } from "@shared/modules/CompanyListModal";

export default function NewUser({ opened, onClose }: ModalProps) {
  const { checkedPermissions } = useUserStore();
  const { setOpenEmployeeList, setOpenCompanyList, openCompanyList } = useGlobalStore();
  const { employee, setEmployee, selectedRecords, setSelectedRecords } = useEmployeeListStore();
  const { companies, setCompanies, selectedCompanyRecords, setSelectedCompanyRecords } = useCompanyListStore();
  const { setFormData, setOpenDialog, setOpenConfirmation, setCheckedPermissions, setUserData } = useUserStore();

  const { newForm } = useUserFormContext();
  const small = useMediaQuery("(max-width: 40em)");

  const handleSelectCompany = (values: CompanyItems[]) => {
    setCompanies(values.filter((val) => val.id !== 0));
    setOpenCompanyList(false);
  };

  const handleDeleteCompany = (id: number) => {
    const filteredCompanies = companies.filter((company) => company.id !== id);
    setCompanies(filteredCompanies);
    setSelectedCompanyRecords(filteredCompanies);
  };

  const handleCheckPermissions = (key: string) => {
    let updated = [...checkedPermissions];

    if (updated.includes(key)) {
      updated = updated.filter((k) => k !== key);
    } else {
      updated.push(key);
    }

    setCheckedPermissions(updated);
  };

  const { data: userData } = usePayrollGroups();
  const { data: userGroupData } = useGetAllUserGroup();
  const { data: profileData } = useProfileByIdQuery(employee.id);

  const onHandleSelectEmployee = (values: Employee[]) => {
    setOpenEmployeeList(false);
    setEmployee({ id: values[0].id, name: values[0].name });
    newForm.setValues({
      employee: {
        id: values[0].id,
        name: values[0].name,
        branchId: values[0].company?.branch.id!,
        company: { id: values[0].company?.id!, name: "", code: "", isActive: true },
        department: { id: values[0].company?.department.id!, name: "" },
        code: values[0].code!,
        firstName: "",
        lastName: "",
        middleName: "",
        emailAddress: "",
      },
    });
  };

  const handleSubmit = (values: typeof newForm.values) => {
    console.log("Trigger On");

    setUserData({
      employeeName: employee.name,
      employeeAddress: values.employee.emailAddress,
      username: values.username,
      passwordExpiration: values.passwordExpiration,
      userGroup: values.userGroup.name,
      payrollGroup: values.payrollGroup.name,
    });

    setFormData({
      username: values.username,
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
        emailAddress: values.employee.emailAddress,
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
    });
    setOpenDialog(ModalNames.Empty);
    setOpenConfirmation(ModalNames.RequestConfirmation);
  };

  const handleClose = () => {
    if (newForm.isDirty()) setOpenConfirmation(ModalNames.DiscardConfirmation);
    else {
      setOpenDialog(ModalNames.Empty);
      setCheckedPermissions([]);
      setSelectedRecords([]);
    }
  };

  return (
    <Modal
      header="New User"
      opened={opened}
      onClose={onClose}
      formProps={{ onSubmit: newForm.onSubmit(handleSubmit), id: "new-user" }}
      footer={<ModalFooterButton handleClose={handleClose} formId="new-user" labelSubmit="Save" />}>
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
                withAsterisk
                className="w-full"
                code="employee"
                label="Employee Name"
                defaultValue={toTitleCase(employee.name)}
                type={FieldType.LookUp}
                placeholder="Select employee"
                onClickLookUp={() => {
                  setOpenEmployeeList(true);
                  newForm.clearFieldError("employee.id");
                }}
                error={String(newForm.errors["employee.id"] === undefined ? "" : newForm.errors["employee.id"])}
              />

              <TextInput
                size={small ? "xs" : "md"}
                className="w-full"
                code="emailAddress"
                label="Email Address"
                placeholder="Enter email address "
                {...newForm.getInputProps("employee.emailAddress")}
                error={String(
                  newForm.errors["employee.emailAddress"] === undefined ? "" : newForm.errors["employee.emailAddress"]
                )}
                readOnly
                withAsterisk
              />
            </Flex>
            <Flex direction={{ base: "column", sm: "row" }} className="w-full" gap={20}>
              <TextInput
                size={small ? "xs" : "md"}
                className="w-full"
                code="userName"
                label="Username"
                placeholder="Enter username"
                {...newForm.getInputProps("username")}
                error={String(newForm.errors.username === undefined ? "" : newForm.errors.username)}
                withAsterisk
              />

              <Select
                classNames={{ input: "poppins" }}
                size={small ? "xs" : "md"}
                className="w-full"
                styles={{ label: { color: "#6d6d6d", fontSize: "16px" } }}
                code="passwordExpiration"
                label="Password Expiration"
                defaultValue={String(newForm.values.passwordExpiration)}
                data={passwordExpirationData}
                {...newForm.getInputProps("passwordExpiration")}
                placeholder="Select password expiration"
              />
            </Flex>
            <Textarea
              label="Description"
              placeholder="Enter Description"
              rows={3}
              value={newForm.getValues().description || ""}
              onChange={(event) => {
                newForm.setFieldValue("description", event.target.value);
                newForm.clearFieldError("description");
              }}
              className="w-full"
              name="Remarks"
              classNames={{ input: "poppins" }}
              size={"md"}
              styles={{ label: { color: "#6d6d6d", fontSize: "16px" } }}
            />

            <EmployeeList
              onSelect={onHandleSelectEmployee}
              selectedRecords={selectedRecords}
              setSelectedRecords={setSelectedRecords!}
              selectionMode={SelectionMode.Single}
            />
          </Stack>

          {/* Permissions Access */}
          <Stack>
            <Stack>
              <Text
                style={{ color: "#6d6d6d" }}
                fz={{ base: 15, sm: 16, md: 17 }}
                className="font-bold text-center md:text-start py-2"
                children="Permissions"
              />

              <Grid className="border-none" columns={12} gutter="md">
                {permissionsConfig.map((p) => {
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
                  defaultValue={String(newForm.values.userGroup.id)}
                  data={userGroupData?.items.map((item) => ({ value: item.id.toString(), label: item.name })) || []}
                  onChange={(selectedValue) => {
                    const selected = userGroupData?.items.find((option) => option.id.toString() === selectedValue);
                    newForm.setFieldValue("userGroup", { id: selected?.id!, name: selected?.name! });
                    newForm.clearFieldError("userGroup.id");
                  }}
                  placeholder="Select user group"
                  withAsterisk
                  error={String(newForm.errors["userGroup.id"] === undefined ? "" : newForm.errors["userGroup.id"])}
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
                  defaultValue={String(newForm.values.payrollGroup.id)}
                  data={userData?.items.map((item) => ({ value: item.id.toString(), label: item.name })) || []}
                  onChange={(selectedValue) => {
                    const selected = userData?.items.find((option) => option.id.toString() === selectedValue);
                    newForm.setFieldValue("payrollGroup", { id: selected?.id!, name: selected?.name! });
                    newForm.clearFieldError("payrollGroup.id");
                  }}
                  placeholder="Select payroll type"
                  error={String(
                    newForm.errors["payrollGroup.id"] === undefined ? "" : newForm.errors["payrollGroup.id"]
                  )}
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
                value={profileData?.recordInformation.workInformation.company.name}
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
