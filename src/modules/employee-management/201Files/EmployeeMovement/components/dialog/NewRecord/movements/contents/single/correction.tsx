import { EmployeeMovementProps } from "@/modules/employee-management/201Files/EmployeeMovement/components/constants/types";
import { cn } from "@/lib/utils";
import { Checkbox, Flex, Grid, Radio, Stack, Text } from "@mantine/core";
import { DataTable, DatePickerInput, Select, TextInput } from "@shared/components";
import { upperCaseToCapitalize } from "@shared/hooks/useFormatText";
import { IconDatabaseOff, IconTrash } from "@tabler/icons-react";
import { useEffect, useState } from "react";
import { GLOBAL_MOVEMENT_STEPS } from "@/modules/employee-management/201Files/EmployeeMovement/components/constants/movementEnums";
import { useEmployeeMovementStore } from "@/modules/employee-management/201Files/EmployeeMovement/store";
import { usePaymentFrequency, usePayrollParameter } from "@shared/api/lookups";
import { buildOldValues, CreateUpdateMovement, mapProfileToOldValue } from "../../../../../constants/values";
import { movementTypesWithId } from "../../../../../constants/movementTypes";
import { useEmployeeMovementContext } from "@/modules/employee-management/201Files/EmployeeMovement/context";
import { DateTimeUtils } from "@shared/utils/DateTimeUtils";

const correctionTypes = [
  { id: 1, name: "Employment Status" },
  { id: 2, name: "Start Date" },
  { id: 3, name: "Payment Scheme" },
  { id: 4, name: "Payment Frequency" },
  { id: 5, name: "Tax Exemption" },
  { id: 6, name: "Payroll Parameter" },
];

export default function Correction(props: EmployeeMovementProps) {
  // const [selectedCorrection, setSelectedMovements] = useState<string[]>([]);

  const { selectedCorrection, setSelectedCorrection } = useEmployeeMovementStore();
  const isMultiEmployee = props.employees.length > 1;
  const [title, setTitle] = useState("");

  const handleSelect = (key: string) => {
    if (isMultiEmployee) {
      // radio mode: allow only one
      setSelectedCorrection([key]);
      setTitle(key);
    } else {
      // checkbox mode: toggle
      setSelectedCorrection(
        selectedCorrection.includes(key)
          ? selectedCorrection.filter((item) => item !== key)
          : [...selectedCorrection, key]
      );
    }
  };

  const { data: paymentFrequency } = usePaymentFrequency();
  const { data: payrollParameter } = usePayrollParameter();
  const [frequencyByEmployee, setFrequencyByEmployee] = useState<Record<number, { id: number; name: string }>>({});
  const [parameterByEmployee, setParameterByEmployee] = useState<Record<number, { id: number; name: string }>>({});
  const [dateValues, setDateValues] = useState<Record<string, string>>({});
  const [remarks, setRemarks] = useState<Record<string, string>>({});

  const { setMovementData } = useEmployeeMovementStore();
  const { registerSubmit } = useEmployeeMovementContext();

  useEffect(() => {
    const onHandleSubmit = async () => {
      const dataMap = await buildOldValues(props.employees);
      const movementData: CreateUpdateMovement = {
        movements: props.employees.map((emp) => {
          const data = dataMap[emp.id!];

          const oldVal = data.oldValue;

          const newVal = mapProfileToOldValue(data.profile, {
            ID_PaymentFrequency: frequencyByEmployee[emp.id!]?.id ?? 0,
            Name_PaymentFrequency: frequencyByEmployee[emp.id!]?.name ?? "",

            ID_PayrollParameter: parameterByEmployee[emp.id!]?.id ?? 0,
            Name_PayrollParameter: parameterByEmployee[emp.id!]?.name ?? "",
          });

          return {
            employeeId: emp.id ?? 0,
            employeeCode: emp.code!,
            employeeName: emp.name!,
            movementType: [
              {
                movementTypeId: movementTypesWithId[props.movement!].id ?? 0,
                movementType: movementTypesWithId[props.movement!].name ?? "",
                dateEffectivity: dateValues[emp.id] || "",
                reason: remarks[emp.id] || "",

                oldValue: JSON.stringify(oldVal),
                newValue: JSON.stringify(newVal),
              },
            ],
          };
        }),
      };
      setMovementData(movementData);
    };

    const register = registerSubmit(onHandleSubmit);

    return register;
  }, [registerSubmit, frequencyByEmployee, parameterByEmployee]);

  const emp = props.employees[0];

  const handleReferenceDateChange = (id: number, value: string) => {
    setDateValues((prev) => ({
      ...prev,
      [id]: value,
    }));
  };

  const handleRemarksChange = (id: number, value: string) => {
    setRemarks((prev) => ({
      ...prev,
      [id]: value,
    }));
  };
  return (
    <Stack className="w-full h-full">
      {props.currentStep === GLOBAL_MOVEMENT_STEPS.FOURTH_STEP ? (
        <Stack className="w-full h-full">
          {isMultiEmployee ? (
            <Stack className="w-full h-[80%]">
              <DataTable
                key={"code"}
                idAccessor={"code"}
                highlightOnHover={true}
                rootClassName="rounded-xl border-2"
                headerClassName="bg-gray-100"
                noRecordsText="No employee Selected"
                noRecordsIcon={<IconDatabaseOff size={70} className="bg-gray-200 p-2 rounded-full" />}
                columns={[
                  {
                    accessor: "name",
                    title: "Employee Code-Name",
                    titleClassName: "text-sm",
                    cellsClassName: "px-2 py-0",
                    width: "350px",
                    render: (row) => upperCaseToCapitalize(row.name),
                  },

                  {
                    accessor: "current",
                    title: `Current ${title}`,
                    titleClassName: "text-sm",
                  },
                  {
                    accessor: "new",
                    titleClassName: "text-sm",
                    cellsClassName: "px-4 py-0 truncate",
                    title: `New ${title}`,
                    render: ({ id }) => {
                      const value = dateValues[id] || DateTimeUtils.getIsoDateWithMonthName(new Date().toDateString());

                      return (
                        <Stack
                          className={cn("h-full flex flex-row items-center justify-between p-0 w-[220px]")}
                          gap={0}>
                          {selectedCorrection.includes("Employment Status") && (
                            <Select
                              size="sm"
                              data={[]}
                              placeholder="Select Employment Status"
                              onSelect={() => {}}
                              disabled={props && props.currentStep === 5}
                            />
                          )}
                          {selectedCorrection.includes("Start Date") && (
                            <DatePickerInput
                              size="sm"
                              value={value}
                              setValue={(value) => {
                                handleReferenceDateChange(id, DateTimeUtils.getIsoDateToIso(value!));
                              }}
                              placeholder="Select Start Date"
                              disabled={props && props.currentStep === 5}
                            />
                          )}
                          {selectedCorrection.includes("Payment Frequency") && (
                            <Select
                              size="sm"
                              placeholder="Select Payment Frequency"
                              data={paymentFrequency?.items?.map((item) => ({
                                value: String(item.id),
                                label: item.name,
                              }))}
                              onChange={(value) => {
                                const selected = paymentFrequency?.items?.find((x) => String(x.id) === value);

                                if (!selected) return;

                                setFrequencyByEmployee((prev) => ({
                                  ...prev,
                                  [id]: {
                                    id: selected.id,
                                    name: selected.name,
                                  },
                                }));
                              }}
                              disabled={props && props.currentStep === 5}
                            />
                          )}
                          {selectedCorrection.includes("Payment Scheme") && (
                            <Select
                              size="sm"
                              placeholder="Select Payment Scheme"
                              data={paymentFrequency?.items?.map((item) => ({
                                value: String(item.id),
                                label: item.name,
                              }))}
                              onChange={(value) => {
                                const selected = paymentFrequency?.items?.find((x) => String(x.id) === value);

                                if (!selected) return;

                                setFrequencyByEmployee((prev) => ({
                                  ...prev,
                                  [id]: {
                                    id: selected.id,
                                    name: selected.name,
                                  },
                                }));
                              }}
                              disabled={props && props.currentStep === 5}
                            />
                          )}
                          {selectedCorrection.includes("Tax Exemption") && (
                            <Select
                              size="sm"
                              placeholder="Select Tax Exemption"
                              onChange={(value) => {
                                const selected = paymentFrequency?.items?.find((x) => String(x.id) === value);

                                if (!selected) return;

                                setFrequencyByEmployee((prev) => ({
                                  ...prev,
                                  [id]: {
                                    id: selected.id,
                                    name: selected.name,
                                  },
                                }));
                              }}
                              disabled={props && props.currentStep === 5}
                            />
                          )}
                          {selectedCorrection.includes("Payroll Parameter") && (
                            <Select
                              size="sm"
                              placeholder="Select Payroll Parameter"
                              data={payrollParameter?.items?.map((item) => ({
                                value: String(item.id),
                                label: item.name,
                              }))}
                              onChange={(value) => {
                                const selected = paymentFrequency?.items?.find((x) => String(x.id) === value);

                                if (!selected) return;

                                setParameterByEmployee((prev) => ({
                                  ...prev,
                                  [id]: {
                                    id: selected.id,
                                    name: selected.name,
                                  },
                                }));
                              }}
                              disabled={props && props.currentStep === 5}
                            />
                          )}
                        </Stack>
                      );
                    },
                  },
                  {
                    accessor: "current",
                    title: `Remarks`,
                    titleClassName: "text-sm",
                    cellsClassName: "px-4 py-0 truncate",
                    render: ({ id }) => {
                      const value = remarks[id] || "";
                      return (
                        <Stack
                          className={cn("w-full h-full flex flex-row items-center justify-between p-0")}
                          onClick={(e) => e.stopPropagation()}
                          gap={0}>
                          <TextInput
                            className="w-full"
                            value={remarks[id] || ""}
                            onChange={(e) => {
                              handleRemarksChange(id, e.currentTarget.value);
                            }}
                          />
                        </Stack>
                      );
                    },
                  },
                  {
                    accessor: "id",
                    title: "Action",
                    titleClassName: "text-sm",
                    textAlign: "center",
                    render: ({}) => {
                      return (
                        <div className="items-center justify-center flex">
                          <IconTrash
                            color="#6d6d6d"
                            className="cursor-pointer"
                            size={18}
                            // onClick={() => onHandleRemove(id)}
                          />
                        </div>
                      );
                    },
                  },
                ]}
                records={props.employees}
                page={1}
                onPageChange={() => {}}
                totalRecords={256}
                recordsPerPage={15}
                paginationText={({ totalRecords }) => `${totalRecords} items found in (0.225) seconds`}
              />
            </Stack>
          ) : (
            <Stack className="w-full h-full" gap={20}>
              <Flex className="w-full" gap={20}>
                <TextInput label="Employee Code" className="w-full" value={props.employees[0].code ?? 0} disabled />
                <TextInput
                  label="Employee Name"
                  className="w-full"
                  value={upperCaseToCapitalize(props.employees[0].name)}
                  disabled
                />
              </Flex>
              {selectedCorrection.includes("Employment Status") && (
                <Flex className="w-full" gap={20}>
                  <TextInput size="sm" label="Current Employment Status" className="w-1/2" disabled />
                  <Select
                    size="sm"
                    data={[]}
                    label="New Employment Status"
                    placeholder="Select New Employment Status"
                    onSelect={() => {}}
                    className="w-1/2"
                    disabled={props && props.currentStep === 5}
                  />
                </Flex>
              )}
              {selectedCorrection.includes("Start Date") && (
                <Flex className="w-full" gap={20}>
                  <TextInput size="sm" label="Current Start Date" className="w-full" disabled />
                  <DatePickerInput
                    size="sm"
                    value={dateValues[emp.id]}
                    setValue={(value) => {
                      handleReferenceDateChange(emp.id, DateTimeUtils.getIsoDateToIso(value!));
                    }}
                    label="Current Start Date"
                    placeholder="Select New Start Date"
                    className="w-1/2"
                    disabled={props && props.currentStep === 5}
                  />
                </Flex>
              )}
              {selectedCorrection.includes("Payment Scheme") && (
                <Flex className="w-full" gap={20}>
                  <TextInput size="sm" label="Current Payment Scheme" className="w-1/2" disabled />
                  <Select
                    size="sm"
                    label="New Payment Scheme"
                    placeholder="Select Payment Scheme"
                    data={paymentFrequency?.items?.map((item) => ({
                      value: String(item.id),
                      label: item.name,
                    }))}
                    onChange={(value) => {
                      const selected = paymentFrequency?.items?.find((x) => String(x.id) === value);

                      if (!selected) return;

                      setFrequencyByEmployee((prev) => ({
                        ...prev,
                        [emp.id]: {
                          id: selected.id,
                          name: selected.name,
                        },
                      }));
                    }}
                    className="w-1/2"
                    disabled={props && props.currentStep === 5}
                  />
                </Flex>
              )}
              {selectedCorrection.includes("Payment Frequency") && (
                <Flex className="w-full" gap={20}>
                  <TextInput size="sm" label="Current Payment Frequency" className="w-1/2" disabled />
                  <Select
                    size="sm"
                    label="New Payment Frequency"
                    placeholder="Select New Payment Frequency"
                    data={paymentFrequency?.items?.map((item) => ({
                      value: String(item.id),
                      label: item.name,
                    }))}
                    onChange={(value) => {
                      const selected = paymentFrequency?.items?.find((x) => String(x.id) === value);

                      if (!selected) return;

                      setFrequencyByEmployee((prev) => ({
                        ...prev,
                        [emp.id]: {
                          id: selected.id,
                          name: selected.name,
                        },
                      }));
                    }}
                    className="w-1/2"
                    disabled={props && props.currentStep === 5}
                  />
                </Flex>
              )}
              {selectedCorrection.includes("Tax Exemption") && (
                <Flex className="w-full" gap={20}>
                  <TextInput size="sm" label="Current Tax Exemption" className="w-1/2" disabled />
                  <Select
                    size="sm"
                    label="New Tax Exemption"
                    placeholder="Select Tax Exemption"
                    onChange={(value) => {
                      const selected = paymentFrequency?.items?.find((x) => String(x.id) === value);

                      if (!selected) return;

                      setFrequencyByEmployee((prev) => ({
                        ...prev,
                        [emp.id]: {
                          id: selected.id,
                          name: selected.name,
                        },
                      }));
                    }}
                    className="w-1/2"
                    disabled={props && props.currentStep === 5}
                  />
                </Flex>
              )}
              {selectedCorrection.includes("Payroll Parameter") && (
                <Flex className="w-full" gap={20}>
                  <TextInput size="sm" label="Current Payroll Parameter" className="w-1/2" disabled />
                  <Select
                    size="sm"
                    label="New Payroll Parameter"
                    placeholder="Select Payroll Parameter"
                    data={payrollParameter?.items?.map((item) => ({
                      value: String(item.id),
                      label: item.name,
                    }))}
                    onChange={(value) => {
                      const selected = paymentFrequency?.items?.find((x) => String(x.id) === value);

                      if (!selected) return;

                      setParameterByEmployee((prev) => ({
                        ...prev,
                        [emp.id]: {
                          id: selected.id,
                          name: selected.name,
                        },
                      }));
                    }}
                    disabled={props && props.currentStep === 5}
                  />
                </Flex>
              )}
            </Stack>
          )}
        </Stack>
      ) : props.currentStep === GLOBAL_MOVEMENT_STEPS.THIRD_STEP ? (
        <Flex direction="column" gap={10}>
          <Text fw={600} size="md">
            Correction Types
          </Text>
          <Grid columns={12} gutter="md">
            {correctionTypes.map((type) => {
              const isChecked = selectedCorrection.includes(type.name);
              // const isDisabled = disabledKeys.has(type.key) && !isChecked;

              return (
                <Grid.Col span={6} key={type.id}>
                  <Stack
                    onClick={() => handleSelect(type.name)}
                    className={cn(
                      "w-full flex flex-row px-4 py-3 rounded-md items-center cursor-pointer transition-all",
                      isChecked ? "border-[1.5px] border-[#559cda] bg-[#eef7ff]" : "border-[1.5px] border-[#A8A8A8]"
                    )}>
                    {isMultiEmployee ? (
                      <Radio
                        label={type.name}
                        checked={isChecked}
                        onChange={() => handleSelect(type.name)}
                        classNames={{
                          label: "font-semibold text-[15px]",
                        }}
                      />
                    ) : (
                      <Checkbox
                        label={type.name}
                        checked={isChecked}
                        onChange={() => handleSelect(type.name)}
                        classNames={{
                          label: "font-semibold text-[15px]",
                        }}
                      />
                    )}
                  </Stack>
                </Grid.Col>
              );
            })}
          </Grid>
        </Flex>
      ) : (
        <Stack className="w-full h-full">
          {isMultiEmployee ? (
            <Stack className="w-full h-[80%]">
              <DataTable
                key={"code"}
                idAccessor={"code"}
                highlightOnHover={true}
                rootClassName="rounded-xl border-2"
                headerClassName="bg-gray-100"
                noRecordsText="No employee Selected"
                noRecordsIcon={<IconDatabaseOff size={70} className="bg-gray-200 p-2 rounded-full" />}
                columns={[
                  {
                    accessor: "name",
                    title: "Employee Code-Name",
                    titleClassName: "text-sm",
                    cellsClassName: "px-2 py-0",
                    width: "350px",
                    render: (row) => upperCaseToCapitalize(row.name),
                  },

                  {
                    accessor: "current",
                    title: `Current ${title}`,
                    titleClassName: "text-sm",
                  },
                  {
                    accessor: "new",
                    titleClassName: "text-sm",
                    cellsClassName: "px-4 py-0 truncate",
                    title: `New ${title}`,
                    render: ({ id }) => {
                      const value = dateValues[id] || DateTimeUtils.getIsoDateWithMonthName(new Date().toDateString());

                      return (
                        <Stack
                          className={cn("h-full flex flex-row items-center justify-between p-0 w-[220px]")}
                          gap={0}>
                          {selectedCorrection.includes("Employment Status") && (
                            <Select
                              size="sm"
                              data={[]}
                              placeholder="Select Employment Status"
                              onSelect={() => {}}
                              disabled={props && props.currentStep === 5}
                            />
                          )}
                          {selectedCorrection.includes("Start Date") && (
                            <DatePickerInput
                              size="sm"
                              value={value}
                              setValue={(value) => {
                                handleReferenceDateChange(id, DateTimeUtils.getIsoDateToIso(value!));
                              }}
                              placeholder="Select Start Date"
                              disabled={props && props.currentStep === 5}
                            />
                          )}
                          {selectedCorrection.includes("Payment Frequency") && (
                            <Select
                              size="sm"
                              placeholder="Select Payment Frequency"
                              data={paymentFrequency?.items?.map((item) => ({
                                value: String(item.id),
                                label: item.name,
                              }))}
                              onChange={(value) => {
                                const selected = paymentFrequency?.items?.find((x) => String(x.id) === value);

                                if (!selected) return;

                                setFrequencyByEmployee((prev) => ({
                                  ...prev,
                                  [id]: {
                                    id: selected.id,
                                    name: selected.name,
                                  },
                                }));
                              }}
                              disabled={props && props.currentStep === 5}
                            />
                          )}
                          {selectedCorrection.includes("Payment Scheme") && (
                            <Select
                              size="sm"
                              placeholder="Select Payment Scheme"
                              data={paymentFrequency?.items?.map((item) => ({
                                value: String(item.id),
                                label: item.name,
                              }))}
                              onChange={(value) => {
                                const selected = paymentFrequency?.items?.find((x) => String(x.id) === value);

                                if (!selected) return;

                                setFrequencyByEmployee((prev) => ({
                                  ...prev,
                                  [id]: {
                                    id: selected.id,
                                    name: selected.name,
                                  },
                                }));
                              }}
                              disabled={props && props.currentStep === 5}
                            />
                          )}
                          {selectedCorrection.includes("Tax Exemption") && (
                            <Select
                              size="sm"
                              placeholder="Select Tax Exemption"
                              onChange={(value) => {
                                const selected = paymentFrequency?.items?.find((x) => String(x.id) === value);

                                if (!selected) return;

                                setFrequencyByEmployee((prev) => ({
                                  ...prev,
                                  [id]: {
                                    id: selected.id,
                                    name: selected.name,
                                  },
                                }));
                              }}
                              disabled={props && props.currentStep === 5}
                            />
                          )}
                          {selectedCorrection.includes("Payroll Parameter") && (
                            <Select
                              size="sm"
                              placeholder="Select Payroll Parameter"
                              data={payrollParameter?.items?.map((item) => ({
                                value: String(item.id),
                                label: item.name,
                              }))}
                              onChange={(value) => {
                                const selected = paymentFrequency?.items?.find((x) => String(x.id) === value);

                                if (!selected) return;

                                setParameterByEmployee((prev) => ({
                                  ...prev,
                                  [id]: {
                                    id: selected.id,
                                    name: selected.name,
                                  },
                                }));
                              }}
                              disabled={props && props.currentStep === 5}
                            />
                          )}
                        </Stack>
                      );
                    },
                  },
                  {
                    accessor: "current",
                    title: `Remarks`,
                    titleClassName: "text-sm",
                    cellsClassName: "px-4 py-0 truncate",
                    render: ({ id }) => {
                      const value = remarks[id] || "";
                      return (
                        <Stack
                          className={cn("w-full h-full flex flex-row items-center justify-between p-0")}
                          onClick={(e) => e.stopPropagation()}
                          gap={0}>
                          <TextInput
                            className="w-full"
                            value={remarks[id] || ""}
                            onChange={(e) => {
                              handleRemarksChange(id, e.currentTarget.value);
                            }}
                          />
                        </Stack>
                      );
                    },
                  },
                  {
                    accessor: "id",
                    title: "Action",
                    titleClassName: "text-sm",
                    textAlign: "center",
                    render: ({}) => {
                      return (
                        <div className="items-center justify-center flex">
                          <IconTrash
                            color="#6d6d6d"
                            className="cursor-pointer"
                            size={18}
                            // onClick={() => onHandleRemove(id)}
                          />
                        </div>
                      );
                    },
                  },
                ]}
                records={props.employees}
                page={1}
                onPageChange={() => {}}
                totalRecords={256}
                recordsPerPage={15}
                paginationText={({ totalRecords }) => `${totalRecords} items found in (0.225) seconds`}
              />
            </Stack>
          ) : (
            <Stack className="w-full h-full" gap={20}>
              <Flex className="w-full" gap={20}>
                <TextInput label="Employee Code" className="w-full" value={props.employees[0].code ?? 0} disabled />
                <TextInput
                  label="Employee Name"
                  className="w-full"
                  value={upperCaseToCapitalize(props.employees[0].name)}
                  disabled
                />
              </Flex>
              {selectedCorrection.includes("Employment Status") && (
                <Flex className="w-full" gap={20}>
                  <TextInput size="sm" label="Current Employment Status" className="w-1/2" disabled />
                  <Select
                    size="sm"
                    data={[]}
                    label="New Employment Status"
                    placeholder="Select New Employment Status"
                    onSelect={() => {}}
                    className="w-1/2"
                    disabled={props && props.currentStep === 5}
                  />
                </Flex>
              )}
              {selectedCorrection.includes("Start Date") && (
                <Flex className="w-full" gap={20}>
                  <TextInput size="sm" label="Current Start Date" className="w-full" disabled />
                  <DatePickerInput
                    size="sm"
                    value={dateValues[emp.id]}
                    setValue={(value) => {
                      handleReferenceDateChange(emp.id, DateTimeUtils.getIsoDateToIso(value!));
                    }}
                    label="Current Start Date"
                    placeholder="Select New Start Date"
                    className="w-1/2"
                    disabled={props && props.currentStep === 5}
                  />
                </Flex>
              )}
              {selectedCorrection.includes("Payment Scheme") && (
                <Flex className="w-full" gap={20}>
                  <TextInput size="sm" label="Current Payment Scheme" className="w-1/2" disabled />
                  <Select
                    size="sm"
                    label="New Payment Scheme"
                    placeholder="Select Payment Scheme"
                    data={paymentFrequency?.items?.map((item) => ({
                      value: String(item.id),
                      label: item.name,
                    }))}
                    onChange={(value) => {
                      const selected = paymentFrequency?.items?.find((x) => String(x.id) === value);

                      if (!selected) return;

                      setFrequencyByEmployee((prev) => ({
                        ...prev,
                        [emp.id]: {
                          id: selected.id,
                          name: selected.name,
                        },
                      }));
                    }}
                    className="w-1/2"
                    disabled={props && props.currentStep === 5}
                  />
                </Flex>
              )}
              {selectedCorrection.includes("Payment Frequency") && (
                <Flex className="w-full" gap={20}>
                  <TextInput size="sm" label="Current Payment Frequency" className="w-1/2" disabled />
                  <Select
                    size="sm"
                    label="New Payment Frequency"
                    placeholder="Select New Payment Frequency"
                    data={paymentFrequency?.items?.map((item) => ({
                      value: String(item.id),
                      label: item.name,
                    }))}
                    onChange={(value) => {
                      const selected = paymentFrequency?.items?.find((x) => String(x.id) === value);

                      if (!selected) return;

                      setFrequencyByEmployee((prev) => ({
                        ...prev,
                        [emp.id]: {
                          id: selected.id,
                          name: selected.name,
                        },
                      }));
                    }}
                    className="w-1/2"
                    disabled={props && props.currentStep === 5}
                  />
                </Flex>
              )}
              {selectedCorrection.includes("Tax Exemption") && (
                <Flex className="w-full" gap={20}>
                  <TextInput size="sm" label="Current Tax Exemption" className="w-1/2" disabled />
                  <Select
                    size="sm"
                    label="New Tax Exemption"
                    placeholder="Select Tax Exemption"
                    onChange={(value) => {
                      const selected = paymentFrequency?.items?.find((x) => String(x.id) === value);

                      if (!selected) return;

                      setFrequencyByEmployee((prev) => ({
                        ...prev,
                        [emp.id]: {
                          id: selected.id,
                          name: selected.name,
                        },
                      }));
                    }}
                    className="w-1/2"
                    disabled={props && props.currentStep === 5}
                  />
                </Flex>
              )}
              {selectedCorrection.includes("Payroll Parameter") && (
                <Flex className="w-full" gap={20}>
                  <TextInput size="sm" label="Current Payroll Parameter" className="w-1/2" disabled />
                  <Select
                    size="sm"
                    label="New Payroll Parameter"
                    placeholder="Select Payroll Parameter"
                    data={payrollParameter?.items?.map((item) => ({
                      value: String(item.id),
                      label: item.name,
                    }))}
                    onChange={(value) => {
                      const selected = paymentFrequency?.items?.find((x) => String(x.id) === value);

                      if (!selected) return;

                      setParameterByEmployee((prev) => ({
                        ...prev,
                        [emp.id]: {
                          id: selected.id,
                          name: selected.name,
                        },
                      }));
                    }}
                    disabled={props && props.currentStep === 5}
                  />
                </Flex>
              )}
            </Stack>
          )}
        </Stack>
      )}
    </Stack>
  );
}
