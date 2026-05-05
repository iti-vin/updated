import { Checkbox, Flex, Grid, ModalProps, Stack, Table, Text } from "@mantine/core";
import { Button, Modal, TextArea, TextInput } from "@shared/components";
import { useUserStore } from "../../../store/store";
import { cn } from "@/lib/utils";
import { statusColor } from "../../../assets/Values";
import { DateTimeUtils } from "@shared/utils/DateTimeUtils";
import { ModalNames } from "@shared/assets/enums/Modal";
import { useProfileByIdQuery } from "@shared/api/lookups";
import { useEffect } from "react";
import { profileResponseValues } from "@shared/api/lookups/profile";
import { useGetUserById } from "../../../services/query";

const ViewDetails = ({ opened, onClose }: ModalProps) => {
  const { viewItems, setProfileData, setOpenConfirmation, setOpenDialog } = useUserStore();
  const onHandleClose = () => {
    // queryClient.invalidateQueries({ queryKey: ["leave", "details"] });
    onClose();
  };

  const handleResendInvite = () => {
    setOpenConfirmation(ModalNames.ResentConfirmation);
    setOpenDialog(ModalNames.Empty);
  };

  const handleEditRecord = () => {
    setOpenDialog(ModalNames.Edit);
  };

  const permissions = [
    { key: "mobile login", label: "Allow Mobile Login", value: viewItems.permission.allowMobileLogin },
    { key: "view salary", label: "Allow View Salary", value: viewItems.permission.allowViewSalary },
    {
      key: "timekeeping verification",
      label: "Allow Timekeeping Verification",
      value: viewItems.permission.allowTimekeepingVerification,
    },
    { key: "payroll posting", label: "Payroll Posting", value: viewItems.permission.allowPayrollPosting },
  ];

  const renderFooter = () => {
    if (DateTimeUtils.getIsoDateWord(viewItems.dateLastLogin) === "Invalid Date") {
      return (
        <Flex gap={12}>
          <Button variant="outlineBlue" onClick={handleResendInvite}>
            Resend Invite
          </Button>
          <Button variant="gradient" onClick={handleEditRecord}>
            Edit Record
          </Button>
        </Flex>
      );
    } else if (viewItems.isActive === true) {
      return (
        <Button variant="gradient" onClick={handleEditRecord}>
          Edit Record
        </Button>
      );
    } else {
      return null;
    }
  };

  const { data: profileData } = useProfileByIdQuery(viewItems.userInformation.id);
  const { data: userData } = useGetUserById(viewItems.userInformation.id);

  useEffect(() => {
    if (viewItems.userInformation.id != 0) {
      setProfileData(profileData!);
    } else {
      setProfileData(profileResponseValues);
    }
  }, [viewItems, profileData]);

  return (
    <Modal
      header={`User: ${viewItems.userInformation.name} `}
      opened={opened}
      onClose={onHandleClose}
      //   isLoading={isFetching}
      //   onLoading={refetch}
      footer={renderFooter()}>
      <Stack className="w-full flex flex-col gap-2 items-start justify-between border-solid border-0.5 border-[#6d6d6d] p-6 rounded-lg h-auto">
        <Text className="text-[#6D6D6D] font-semibold text-lg poppins mb-2">General Information</Text>
        <Flex className="w-full h-full" direction="row" gap={20}>
          <TextInput
            label="Employee Code"
            value={profileData?.code}
            size={"md"}
            onChange={() => {}}
            radius={8}
            className="w-full"
            disabled
          />
          <TextInput
            size="md"
            label="Status"
            styles={{
              input: {
                backgroundColor:
                  statusColor[
                    DateTimeUtils.getIsoDateWord(viewItems.dateLastLogin) === "Invalid Date"
                      ? "Pending"
                      : viewItems.isActive
                        ? "Active"
                        : "Inactive"
                  ],
                color: "white",
              },
            }}
            //   children={viewItems.filing.filingStatus.name}
            value={
              DateTimeUtils.getIsoDateWord(viewItems.dateLastLogin) === "Invalid Date"
                ? "Pending"
                : userData?.isActive!
                  ? "Active"
                  : "Inactive"
            }
            readOnly
          />
        </Flex>
        <Flex className="w-full h-full pt-1" direction="row" gap={20}>
          <TextInput
            label="Email Address"
            defaultValue={profileData?.personalInformation.emailAddress}
            size={"md"}
            radius={8}
            className="w-full"
            disabled
          />
          <TextInput
            label="Username"
            placeholder="Username"
            defaultValue={userData?.userInformation.username}
            size={"md"}
            radius={8}
            className="w-full"
            disabled
          />
        </Flex>
        <TextArea
          label="Description"
          rows={3}
          defaultValue={viewItems.description}
          className="w-full"
          name="Remarks"
          disabled
          classNames={{ input: "poppins" }}
          size={"md"}
          styles={{ label: { color: "#6d6d6d", fontSize: "16px" } }}
        />

        <Flex className="w-full h-full pt-1" direction="row" gap={20}>
          <TextInput
            label="User Group"
            placeholder="User group"
            value={viewItems.accessRight.userGroup.name}
            size={"md"}
            radius={8}
            className="w-full"
            disabled
          />
          <TextInput
            label="Payroll Processing Rights"
            placeholder="payroll typr"
            value={viewItems.accessRight.payrollGroup.name}
            size={"md"}
            radius={8}
            className="w-full"
            disabled
          />
        </Flex>

        <Text
          style={{ color: "#6d6d6d" }}
          className="font-normal text-center pt-2 md:text-start"
          children="Permissions"
        />

        <Grid columns={12} gutter="md" className="w-full">
          {permissions.map((p) => {
            return (
              <Grid.Col span={6} key={p.key}>
                <Stack
                  className={cn(
                    "w-full flex flex-row px-4 py-3 rounded-md items-center, border-[1.5px] border-[#A8A8A8] bg-gray-100"
                  )}>
                  <Checkbox
                    size="xs"
                    radius={0}
                    label={p.label}
                    disabled
                    checked={p.value}
                    styles={{ input: { border: "1.5px solid #a8a8a8" } }}
                    classNames={{ label: "font-normal text-[15px]", input: "border border-gray-500 bg-gray-100" }}
                  />
                </Stack>
              </Grid.Col>
            );
          })}
        </Grid>

        <Text style={{ color: "#6d6d6d" }} className="font-normal text-center pt-2 md:text-start" children="Company" />

        <Table withTableBorder className="rounded-lg">
          <Table.Thead>
            <Table.Tr>
              <Table.Td className="text-gray-600 bg-gray-100">Code</Table.Td>
              <Table.Td className="text-gray-600 bg-gray-100">Company</Table.Td>
            </Table.Tr>
          </Table.Thead>

          <Table.Tbody>
            {userData?.companies.map((company) => (
              <>
                <Table.Tr>
                  <Table.Td className="text-gray-500 bg-gray-100">{company.code}</Table.Td>
                  <Table.Td className="text-gray-500 bg-gray-100">{company.name}</Table.Td>
                </Table.Tr>
              </>
            ))}
          </Table.Tbody>
        </Table>
      </Stack>
      <Stack className="w-full flex flex-col gap-2 items-start justify-between border-solid border-0.5 border-[#6d6d6d] p-6 rounded-lg h-auto">
        <Text className="text-[#6D6D6D] font-semibold text-lg poppins mb-2">Detailed Information</Text>
        <TextInput
          label="Created By"
          value={""}
          size={"md"}
          onChange={() => {}}
          radius={8}
          className="w-full"
          disabled
        />
        <Flex className="w-full h-full" direction="row" gap={20}>
          <TextInput
            label="Date Created"
            placeholder="Date created"
            value={DateTimeUtils.getIsoDateWord(viewItems.dateLastLogin)}
            size={"md"}
            onChange={() => {}}
            radius={8}
            className="w-full"
            disabled
          />
          <TextInput
            label="Last Login"
            placeholder="Last login"
            value={DateTimeUtils.getIsoDateWord(viewItems.dateLastLogin)}
            size={"md"}
            onChange={() => {}}
            radius={8}
            className="w-full"
            disabled
          />
        </Flex>
      </Stack>
    </Modal>
  );
};

export default ViewDetails;
