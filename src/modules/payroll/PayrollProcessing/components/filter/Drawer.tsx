/**
 * @version    HRDotNet(v.2.0.0)
 * @author     Hersvin Fred De La Cruz Labastida
 */

import { ModalProps } from "@mantine/core";
import { Drawer } from "@shared/components";
import DrawerFooterButtons from "@shared/ui/drawer/footer";

export default function PayrollProcessingDrawerFilter({ opened, onClose }: ModalProps) {
  return (
    <Drawer
      title="Filter By"
      opened={opened}
      onClose={onClose}
      position="right"
      withCloseButton={false}
      size="xs"
      overlayProps={{ backgroundOpacity: 0, blur: 0 }}
      styles={{ body: { height: "100%" } }}
      formProps={{ onSubmit: undefined }}
      footer={<DrawerFooterButtons handleClear={() => {}} />}></Drawer>
  );
}
