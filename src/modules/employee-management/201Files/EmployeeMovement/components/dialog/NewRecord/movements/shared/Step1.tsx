/**
 * @version    HRDotNet(v.2.0.0)
 * @author     Hersvin Fred De La Cruz Labastida
 */

import { Checkbox, Flex, Grid, Stack, Text } from "@mantine/core";

import { cn } from "@/lib/utils";

import { movementTypes } from "../../../../constants/movementTypes";
import { movementRules } from "../../../../constants/movementRules";

interface SelectMovementProps {
  selectedMovements: string[];
  setSelectedMovements: (movements: string[]) => void; // <-- same as Zustand
}

export default function SelectMovement(props: SelectMovementProps) {
  // select function for choosing movement type
  const handleSelect = (key: string) => {
    const current = props.selectedMovements; // read current Zustand state
    const updated = current.includes(key) ? current.filter((item) => item !== key) : [...current, key];

    // Always return alphabetically sorted array
    props.setSelectedMovements(updated.sort((a, b) => a.localeCompare(b)));
  };

  // initialize a set store for disabling a checkbox based on key
  const disabledKeys = new Set<string>();
  // add disabled rules to the selected movements checkbox
  props.selectedMovements.forEach((key) => {
    movementRules[key]?.forEach((item) => disabledKeys.add(item));
  });

  const activeCheckBox: string = "border-[1.5px] border-[#559cda]";
  const inacticeCheckBox: string = "border-[1.5px] border-[#A8A8A8]";
  const disabledCheckBox: string = "border-[1.5px] border-[#A8A8A8] bg-[#eeeeee] cursor-not-allowed";

  return (
    <Flex direction="column" gap={10} pt={60}>
      <Text fw={600} size="md" children="Movement Types" />
      <Grid columns={12} gutter="md">
        {movementTypes.map((type) => {
          const isChecked = props.selectedMovements.includes(type.key);
          const isDisabled = disabledKeys.has(type.key) && !isChecked;

          return (
            <Grid.Col span={6} key={type.key}>
              <Stack
                onClick={() => !isDisabled && handleSelect(type.key)}
                className={cn(
                  "w-full flex flex-row px-4 py-3 rounded-md items-center",
                  isChecked
                    ? isDisabled
                      ? disabledCheckBox
                      : activeCheckBox
                    : isDisabled
                    ? disabledCheckBox
                    : inacticeCheckBox
                )}>
                <Checkbox
                  size="xs"
                  radius={0}
                  label={type.label}
                  checked={isChecked}
                  disabled={isDisabled}
                  styles={{ input: { border: "1.5px solid #a8a8a8" } }}
                  onChange={() => !isDisabled && handleSelect(type.key)}
                  classNames={{ label: "font-semibold text-[15px]", input: "1px solid #6d6d6d" }}
                />
              </Stack>
            </Grid.Col>
          );
        })}
      </Grid>
    </Flex>
  );
}
