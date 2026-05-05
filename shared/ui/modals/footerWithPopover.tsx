import { ReactNode, useState } from "react";
import { Button, Flex, Popover, Stack } from "@mantine/core";
import { IconCaretDownFilled, IconCircleCheck, IconCircleX } from "@tabler/icons-react";

interface Props {
  cancel?: { onClick?: () => void; children?: ReactNode };
  approve?: { onClick?: () => void; children?: ReactNode };
  onClick?: () => void;
  label: string;
}

export default function ButtonWithPopoverArrow(props: Props) {
  const [opened, setOpened] = useState(false);
  return (
    <Stack className="flex flex-row justify-center md:justify-between gap-[1px]">
      <Button
        onClick={props.onClick}
        style={{ backgroundImage: "linear-gradient(to right, #559cda, #7badff, #ffb58d, #ed8028)" }}
        className="border-none text-white h-[45px] rounded-l-md"
        children={props.label}
        radius={0}
      />

      <Popover opened={opened} onChange={setOpened} position="top" offset={{ mainAxis: 4, crossAxis: -75 }}>
        <Popover.Target>
          <div className="border-none cursor-pointer text-white flex flex-row items-center px-3 bg-[#ed8028] h-[45px] rounded-r-md">
            <IconCaretDownFilled size={20} className="text-center" onClick={() => setOpened((o) => !o)} />
          </div>
        </Popover.Target>

        <Popover.Dropdown p={5}>
          <Flex direction={"column"} gap={5} p={0}>
            <Button
              leftSection={<IconCircleCheck size={20} />}
              className="border-none text-[#6d6d6d] bg-white hover:bg-gray-200 hover:text-[#6d6d6d] text-[15px] justify-start"
              children={props.approve?.children}
              onClick={props.approve?.onClick}
              styles={{ inner: { justifyContent: "flex-start", gap: "10px" } }}
              radius="md"
              fullWidth
            />
            <Button
              leftSection={<IconCircleX size={20} />}
              className="border-none text-[#6d6d6d] bg-white hover:bg-gray-200 hover:text-[#6d6d6d] text-[15px] justify-start"
              children={props.cancel?.children}
              onClick={props.cancel?.onClick}
              styles={{ inner: { justifyContent: "flex-start", gap: "10px" } }}
              radius="md"
              fullWidth
            />
          </Flex>
        </Popover.Dropdown>
      </Popover>
    </Stack>
  );
}
