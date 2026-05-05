import { Flex, PasswordInput, ScrollArea, Skeleton, Stack, Text } from "@mantine/core";
import { useMediaQuery } from "@mantine/hooks";
import { Button } from "@shared/components";
import { IconEdit } from "@tabler/icons-react";
import changePassword from "../assets/account.module.css";
import { useState } from "react";
import { useMutation, useQuery } from "@tanstack/react-query";
import { useForm } from "@mantine/form";
import { AccountSettingServices } from "../service/api";
import { useAccountSettingStore } from "../store/indes";
import { MODAL_TYPE_KEY } from "../constant";
import { IChangePassword } from "../models/request/ChangePassword.types";
import Modal from "../components/modal";

export default function ChangePassword() {
  const matches = useMediaQuery("(min-width: 480px)");
  const [editMode, setEditMode] = useState(false);

  const { setOpenAlert } = useAccountSettingStore();

  const { data } = useQuery({
    queryKey: ["employee_profile"],
    queryFn: () => AccountSettingServices.getEmployeeProfile(),
  });

  const form = useForm({
    initialValues: {
      password: "",
      confirmPassword: "",
    },
    validate: {
      password: (value) => (value.trim().length < 6 ? "Password must be at least 6 characters" : null),
      confirmPassword: (value, values) => (value !== values.password ? "Passwords do not match" : null),
    },
  });

  const mutation = useMutation({
    mutationFn: (payload: IChangePassword) => AccountSettingServices.useChangePassword(payload),
    onSuccess: () => {
      setEditMode(false);
      form.reset();
      setOpenAlert(MODAL_TYPE_KEY.SUCCESS);
    },
  });

  const handleSubmit = form.onSubmit((values) => {
    if (!data) return;
    mutation.mutate({
      employeeId: data.id,
      username: data.address.home ?? "",
      password: values.password,
      confirmPassword: values.confirmPassword,
    });
  });

  return (
    <Stack className="h-full overflow-hidden w-full bg-white">
      <ScrollArea className="h-full w-full" type="hover">
        <Skeleton visible={false} className="w-full h-full">
          <form onSubmit={handleSubmit}>
            <Stack className="w-full h-full gap-4">
              <Stack className="p-4 rounded-md gap-7" style={{ border: "1px solid #cdcdcd" }}>
                <Flex className={changePassword.header}>
                  <Flex className="flex flex-col">
                    <Text fw={600} fz={matches ? 16 : 14}>
                      Password
                    </Text>
                    <Text fz={matches ? 12 : 14}>Modify your current password</Text>
                  </Flex>
                  {!editMode && (
                    <Button
                      variant="outline"
                      onClick={() => setEditMode(true)}
                      leftSection={<IconEdit size={matches ? 25 : 18} className="cursor-pointer" />}
                      className="w-24 max-h-9 border-[#559cda] text-[#559cda]">
                      Edit
                    </Button>
                  )}
                </Flex>

                <Flex className="flex flex-col md:flex-row gap-8">
                  <PasswordInput label="Current Password" className="w-full" disabled={!editMode} styles={{ label: { color: "#6D6D6D" } }} />
                  <PasswordInput label="New Password" className="w-full" disabled={!editMode} styles={{ label: { color: "#6D6D6D" } }} {...form.getInputProps("password")} />
                  <PasswordInput
                    label="Confirm Password"
                    className="w-full"
                    disabled={!editMode}
                    styles={{ label: { color: "#6D6D6D" } }}
                    {...form.getInputProps("confirmPassword")}
                  />
                </Flex>

                {/* Actions */}
                {editMode && (
                  <Flex className="flex flex-row w-full justify-end gap-5">
                    <Button
                      variant="outline"
                      onClick={() => {
                        setEditMode(false);
                        form.reset();
                      }}
                      className="w-32 max-h-9 border-[#559cda] text-[#559cda]">
                      Cancel
                    </Button>
                    <Button type="submit" variant="blue" disabled={mutation.isPending} className="w-32 max-h-9 border-[#559cda] text-[#559cda]">
                      {mutation.isPending ? "Saving..." : "Save Changes"}
                    </Button>
                  </Flex>
                )}
              </Stack>
            </Stack>
          </form>
        </Skeleton>
      </ScrollArea>
      <Modal />
    </Stack>
  );
}
