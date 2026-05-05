import "mantine-datatable/styles.layer.css";
import { Checkbox, Group, ModalProps, Pagination, Stack, Text } from "@mantine/core";
import "@mantine/dates/styles.css";
import "@mantine/core/styles.css";
import "@mantine/carousel/styles.css";
import { ScrollArea, Flex } from "@mantine/core";
import { Button, Modal, Select, TextArea, TextInput } from "@shared/components";
import { usePayrollParameterStore } from "../../../store/store";
import { ModalNames } from "@shared/assets/enums/Modal";
import { appendFormData } from "@shared/hooks/useAppendForm";
import { useEffect } from "react";
import { transformViewItems } from "../../../assets/Values";
import ModalFooterButton from "@shared/ui/modals/footer";
import { PayrollItems } from "../../../models/response/payrollParameterModel";
import { IconCircleCaretDownFilled, IconSearch, IconSquarePlus, IconTrash } from "@tabler/icons-react";
import PayrollItemsListModal from "./PayrollItemModal";
import { DataTable } from "mantine-datatable";
import { useEditPayrollParameterForm } from "@shared/hooks/useForm/PayrollParameter";

type EditPayrollParameterFormValues = ReturnType<typeof useEditPayrollParameterForm>;

interface EditPayrollParameterProps extends ModalProps {
  editForm: EditPayrollParameterFormValues;
}

export default function EditPayrollParameter({ opened, onClose, editForm }: EditPayrollParameterProps) {
  const {
    setOpenDialog,
    setOpenConfirmation,
    viewItems,
    setPayrollParameterData,
    triggerView,
    setTriggerView,
    setOpenPayrollItems,
    selectedPayrollItems,
    setSelectedPayrollItems,
  } = usePayrollParameterStore();

  const handleUpdate = (values: typeof editForm.values) => {
    let formData = new FormData();
    setPayrollParameterData({
      ...values,
    });

    appendFormData(formData, {
      ...values,
    });
    setOpenDialog(ModalNames.Empty);
    setOpenConfirmation(ModalNames.DetailsConfirmation);
  };

  const handleClose = () => {
    // Compare the editForm Vales and View Item. If the same it will trigger the Discard Confirmation
    const isDirty = JSON.stringify(editForm.values) !== JSON.stringify(transformViewItems(viewItems));

    if (isDirty) setOpenConfirmation(ModalNames.DiscardConfirmation);
    else {
      setOpenDialog(ModalNames.Empty);
      editForm.reset();
      setTriggerView(false);
    }
  };

  useEffect(() => {
    editForm.setValues({
      code: viewItems.code,
      name: viewItems.name,
      payrollItemList: viewItems.payrollItemList,
      remarks: viewItems.remarks,
    });
    setSelectedPayrollItems(viewItems.payrollItemList);
  }, [triggerView, viewItems]);

  const onHandleSelectPayrollItems = (values: PayrollItems[]) => {
    setSelectedPayrollItems(values);
    // const first = values;
    // editForm.setValues({
    //   location: first.name,
    // });
  };

  return (
    <Modal
      header="Edit Payroll Parameter"
      opened={opened}
      onClose={onClose}
      formProps={{ onSubmit: editForm.onSubmit(handleUpdate), id: "edit-payroll-parameter" }}
      footer={<ModalFooterButton handleClose={handleClose} formId="edit-payroll-parameter" labelSubmit="Update" />}>
      <ScrollArea
        className="flex flex-col gap-5 mt-3 w-full text-[#6d6d6d] relative"
        h="65vh"
        styles={{ scrollbar: { display: "none" } }}>
        <Stack className="w-full h-full gap-4">
          <Flex direction={{ base: "column", sm: "row" }} className="w-full" gap={20}>
            <TextInput
              size="md"
              radius={8}
              withAsterisk
              label="Payroll Parameter Code"
              placeholder="Enter payroll parameter code"
              className="w-full"
              {...editForm.getInputProps("code")}
              max={14}
              classNames={{ input: "poppins" }}
              error={String(editForm.errors.code === undefined ? "" : editForm.errors.code)}
              styles={{ label: { color: "#6d6d6d", fontSize: "15px" } }}
            />

            <TextInput
              size="md"
              withAsterisk
              radius={8}
              label="Payroll Parameter Name"
              placeholder="Enter payroll parameter name"
              {...editForm.getInputProps("name")}
              className="w-full"
              max={14}
              classNames={{ input: "poppins" }}
              error={String(editForm.errors.name === undefined ? "" : editForm.errors.name)}
              styles={{ label: { color: "#6d6d6d", fontSize: "15px" } }}
            />
          </Flex>

          <TextArea
            label="Remarks"
            rows={3}
            placeholder="Enter remarks"
            className="w-full"
            name="Remarks"
            value={editForm.getValues().remarks || ""}
            onChange={(event) => {
              editForm.setFieldValue("remarks", event.target.value);
              editForm.clearFieldError("remarks");
            }}
            error={editForm.errors.remarks}
            classNames={{ input: "poppins" }}
            size={"md"}
            styles={{ label: { color: "#6d6d6d", fontSize: "16px" } }}
          />

          <Flex justify="space-between" align="center" className="mt-[25px]">
            <Text fz={16} fw={600} c="#6d6d6d" children="Payroll Items" />
          </Flex>

          <Stack>
            <Flex justify={"space-between"} align={"center"}>
              <Flex align="center" gap="sm">
                <Flex align="center" gap="xs" className="rounded-lg border px-2 h-[38px] max-w-[12rem]">
                  <Text className="text-[#969696] text-sm min-w-fit">Search By:</Text>
                  <Select
                    size="xs"
                    data={["Code", "Name"]}
                    rightSection={<IconCircleCaretDownFilled color="#6d6d6d" size={14} />}
                    classNames={{
                      input: "border-none text-sm font-medium shadow-none p-0 h-[38px]",
                    }}
                    variant="unstyled"
                    allowDeselect={false}
                  />
                </Flex>

                <TextInput
                  placeholder="Search..."
                  leftSection={<IconSearch size={16} />}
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
                children="Add Payroll Items"
                className=""
                onClick={() => setOpenPayrollItems(true)}
              />
            </Flex>

            <PayrollItemsListModal
              onSelect={onHandleSelectPayrollItems}
              selectedPayrollItems={selectedPayrollItems}
              setSelectedPayrollItems={setSelectedPayrollItems!}
            />

            <DataTable
              key={"id"}
              idAccessor={() => "1"}
              height={300}
              columns={[
                {
                  accessor: "name",
                  title: "Payroll Item Name",
                },
                {
                  accessor: "rate",
                  title: "Rate",
                },
                {
                  accessor: "amount",
                  title: "Amount",
                },
                {
                  accessor: "period1",
                  title: (
                    <Flex>
                      <Checkbox size="xs" className="me-2 mt-1" />
                      <span>P1</span>
                    </Flex>
                  ),
                  render: (row) => <Checkbox checked={row.period1} />,
                },
                {
                  accessor: "period2",
                  title: (
                    <Flex>
                      <Checkbox size="xs" className="me-2 mt-1" />
                      <span>P2</span>
                    </Flex>
                  ),
                  render: (row) => <Checkbox checked={row.period2} />,
                },
                {
                  accessor: "id",
                  title: "Action",
                  render: () => <IconTrash />,
                },
              ]}
              records={viewItems.payrollItemList}
              classNames={{
                header: "bg-[#EEEEEE] text-[#6d6d6d]",
                table: "border-[1px]",
                root: "border-[2px] rounded-md",
                pagination: "text-[#6d6d6d]",
              }}
            />
          </Stack>

          <Group justify={"space-between"} align="center">
            <Flex>
              <Text size="sm" className="text-gray-500">
                Showing{" "}
                <select
                  className="w-[50px] h-[25px] text-xs border border-gray-300 rounded-md px-1"
                  value={10}
                  onChange={(e) => console.log(e)}>
                  <option value="10">10</option>
                  <option value="20">50</option>
                  <option value={100}>All</option>
                </select>{" "}
                data out of 10 entries found in 1.00 seconds
              </Text>
            </Flex>
            <Pagination onChange={() => {}} total={10} size="sm" value={1} />
          </Group>
        </Stack>
      </ScrollArea>
    </Modal>
  );
}
