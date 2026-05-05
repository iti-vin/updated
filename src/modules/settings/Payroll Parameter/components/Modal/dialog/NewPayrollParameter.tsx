import "mantine-datatable/styles.layer.css";
import { Checkbox, Group, ModalProps, Pagination, Stack } from "@mantine/core";
import "@mantine/dates/styles.css";
import "@mantine/core/styles.css";
import "@mantine/carousel/styles.css";
import { ScrollArea, Flex, Text } from "@mantine/core";
import { Modal, Select, Button, TextArea, TextInput } from "@shared/components";
import { usePayrollParameterStore } from "../../../store/store";
import { ModalNames } from "@shared/assets/enums/Modal";
import { appendFormData } from "@shared/hooks/useAppendForm";
import { IconChevronDown, IconSearch, IconSquarePlus } from "@tabler/icons-react";
import { PayrollItems } from "../../../models/response/payrollParameterModel";
import ModalFooterButton from "@shared/ui/modals/footer";
import { DataTable } from "mantine-datatable";
import BottomPopover from "@shared/ui/display/BottomPopover";
import PayrollItemsListModal from "./PayrollItemModal";
import { useNewPayrollParameterForm } from "@shared/hooks/useForm/PayrollParameter";
type NewFormValues = ReturnType<typeof useNewPayrollParameterForm>;

interface NewPayrollParameterProps extends ModalProps {
  newForm: NewFormValues;
}

export default function NewPayrollParameter({ opened, onClose, newForm }: NewPayrollParameterProps) {
  // const small = useMediaQuery("(max-width: 40em)");

  const {
    setOpenDialog,
    setOpenConfirmation,
    setPayrollParameterData,
    setOpenPayrollItems,
    selectedPayrollItems,
    setSelectedPayrollItems,
  } = usePayrollParameterStore();

  const handleSubmit = (values: typeof newForm.values) => {
    let formData = new FormData();
    setPayrollParameterData({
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
    else setOpenDialog(ModalNames.Empty);
  };

  const onHandleSelectPayrollItems = (values: PayrollItems[]) => {
    setSelectedPayrollItems(values);

    // const first = values;
    // newForm.setValues({
    //   location: first.name,
    // });
  };

  return (
    <Modal
      header="New Payroll Parameter"
      opened={opened}
      onClose={onClose}
      formProps={{ onSubmit: newForm.onSubmit(handleSubmit), id: "add-payroll-parameter" }}
      footer={<ModalFooterButton handleClose={handleClose} formId="add-payroll-parameter" labelSubmit="Save" />}>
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
              {...newForm.getInputProps("code")}
              max={14}
              classNames={{ input: "poppins" }}
              error={String(newForm.errors.code === undefined ? "" : newForm.errors.code)}
              styles={{ label: { color: "#6d6d6d", fontSize: "15px" } }}
            />

            <TextInput
              size="md"
              withAsterisk
              radius={8}
              label="Payroll Parameter Name"
              placeholder="Enter payroll parameter name"
              {...newForm.getInputProps("name")}
              className="w-full"
              max={14}
              classNames={{ input: "poppins" }}
              error={String(newForm.errors.name === undefined ? "" : newForm.errors.name)}
              styles={{ label: { color: "#6d6d6d", fontSize: "15px" } }}
            />
          </Flex>

          <TextArea
            label="Remarks"
            placeholder="Enter remarks"
            rows={3}
            value={newForm.getValues().remarks || ""}
            onChange={(event) => {
              newForm.setFieldValue("remarks", event.target.value);
              newForm.clearFieldError("remarks");
            }}
            className="w-full"
            name="Remarks"
            classNames={{ input: "poppins" }}
            error={newForm.errors.remarks}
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
                    rightSection={<IconChevronDown color="#6d6d6d" size={14} />}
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
                },
                {
                  accessor: "period2",
                  title: (
                    <Flex>
                      <Checkbox size="xs" className="me-2 mt-1" />
                      <span>P2</span>
                    </Flex>
                  ),
                  // render: (row) => (
                  //   <Checkbox
                  //     size="xs"
                  //     styles={{
                  //       input: { opacity: 1, visibility: "visible" },
                  //     }}
                  //   />
                  // ),
                },

                {
                  accessor: "id",
                  title: "Action",
                },
              ]}
              records={[]}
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
      <BottomPopover visible={true} selectedCount={22} onClose={() => {}} />
    </Modal>
  );
}
