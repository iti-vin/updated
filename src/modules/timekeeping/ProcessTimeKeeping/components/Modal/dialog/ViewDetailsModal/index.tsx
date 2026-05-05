import { useState } from "react";
import { Stack, Button as MantineButton, Popover, Flex } from "@mantine/core";
import { IconCaretDownFilled, IconCircleCheck, IconCircleX } from "@tabler/icons-react";
import { ModalNames, StatusName, TabNames } from "@shared/assets/enums/Modal";
import { Button, Modal, TabModal } from "@shared/components";
import { toTitleCase } from "@shared/utils/sharedUtils";
import { useProcessTkStore } from "@/modules/timekeeping/ProcessTimeKeeping/store";
import { useUpdateVerifyRecordProcessTkForm } from "@shared/hooks/useForm/ProcessTk";
import { appendFormData } from "@shared/hooks/useAppendForm";
import { useCompanyListStore, CompanyItemsValuesProps } from "@shared/modules/store/CompanyListStore";
import { useCutoffPeriodListStore, CutoffPeriodItemsValuesProps } from "@shared/modules/store/CutoffPeriodListStore";
import { OverviewTab } from "./components/OverviewTab";
import { ReportTab } from "./components/ReportTab";

type NewRequestFormValues = ReturnType<typeof useUpdateVerifyRecordProcessTkForm>;

interface ViewRecordProps {
  updateForm: NewRequestFormValues;
  opened: boolean;
}

export function ViewDetailsModal({ opened, updateForm }: ViewRecordProps) {
  const [openPopover, setOpenPopover] = useState(false);

  const { viewItems, setOpenDialog, requestData, setRequestData, setFormData, setOpenConfirmation } =
    useProcessTkStore();

  const status = viewItems.filingStatus.name;
  const isVerified = viewItems.isPosted === true;
  const isCancelled = status === StatusName.Cancelled;
  const isFailed = status === StatusName.Failed;
  const isCompleted = status === StatusName.Completed;
  const isRegenerate = status === StatusName.Regenerate;

  const showGenerateTk = !isVerified && isCompleted && !isCancelled && !isFailed && !isRegenerate;
  const showRegenerateBtn = isRegenerate;

  const { setCompany } = useCompanyListStore();
  const { setCutoffPeriod } = useCutoffPeriodListStore();

  const handleClose = () => {
    setOpenDialog(ModalNames.Empty);
    setCompany(CompanyItemsValuesProps);
    setCutoffPeriod(CutoffPeriodItemsValuesProps);
  };

  const enum ActionName {
    Generate = "generate",
    Verify = "verify",
    Cancel = "cancel",
  }
  const handleSubmit = (action: ActionName.Generate | ActionName.Verify | ActionName.Cancel) => {
    const payload = {
      ...requestData,
      documentNo: viewItems.documentNo,
      filingStatus: viewItems.filingStatus,
      guid: viewItems.guid,
      id: viewItems.id,
    };
    setRequestData(payload);
    const formData = new FormData();
    appendFormData(formData, payload);
    setFormData(formData);
    setOpenDialog(ModalNames.Empty);

    if (action === ActionName.Generate) {
      setOpenConfirmation(ModalNames.UpdateSummaryConfirmation);
    }
    if (action === ActionName.Verify) {
      setOpenConfirmation(ModalNames.VerifySummaryConfirmation);
    }
    if (action === ActionName.Cancel) {
      setOpenConfirmation(ModalNames.CancelSummaryConfirmation);
    }
    return null;
  };

  const tabItems = [
    {
      value: TabNames.Overview,
      label: "Overview",
      component: <OverviewTab />,
    },
    { value: TabNames.Report, label: "Report", component: <ReportTab /> },
  ];
  const [formAction, setFormAction] = useState<ActionName | null>(null);

  return (
    <Modal
      size="xl"
      opened={opened}
      onClose={handleClose}
      formProps={{
        id: "generate-tk-processing",
        onSubmit: updateForm.onSubmit(() => {
          if (!formAction) return;
          handleSubmit(formAction);
        }),
      }}
      header={`Timekeeping Processing: ${toTitleCase(viewItems.cutOff.name)}`}
      footer={
        showGenerateTk ? (
          <Stack className="flex flex-row justify-center md:justify-between gap-[1px]">
            <MantineButton
              className="border-none text-white custom-gradient h-[45px] rounded-l-md"
              children="Generate Tk"
              radius={0}
              type="submit"
              form="generate-tk-processing"
              onClick={() => setFormAction(ActionName.Generate)}
            />
            <Popover
              opened={openPopover}
              onChange={setOpenPopover}
              position="top"
              offset={{ mainAxis: 4, crossAxis: -75 }}>
              <Popover.Target>
                <div
                  className="border-none cursor-pointer text-white flex flex-row items-center px-3 bg-[#ed8028] h-[45px] rounded-r-md"
                  onClick={() => setOpenPopover((o) => !o)}>
                  <IconCaretDownFilled size={20} className="text-center" />
                </div>
              </Popover.Target>

              <Popover.Dropdown p={5}>
                <Flex direction={"column"} gap={5} p={0}>
                  <MantineButton
                    leftSection={<IconCircleCheck size={25} />}
                    className="border-none text-[#6d6d6d] bg-white hover:bg-gray-200 text-[15px]"
                    children="Verify Tk"
                    radius={0}
                    type="submit"
                    form="generate-tk-processing"
                    onClick={() => setFormAction(ActionName.Verify)}
                  />
                  <MantineButton
                    leftSection={<IconCircleX size={25} />}
                    className="border-none w-full text-[#6d6d6d] bg-white hover:bg-gray-200 text-[15px]"
                    children="Cancel TK"
                    radius={0}
                    type="submit"
                    form="generate-tk-processing"
                    onClick={() => setFormAction(ActionName.Cancel)}
                  />
                </Flex>
              </Popover.Dropdown>
            </Popover>
          </Stack>
        ) : showRegenerateBtn ? (
          <Button
            type="submit"
            variant="gradient"
            children="Regenerate Record"
            form="generate-tk-processing"
            onClick={() => setFormAction(ActionName.Generate)}
          />
        ) : null
      }>
      {!isCancelled ? <TabModal defaultValue={TabNames.Overview} tabs={tabItems} /> : <OverviewTab />}
    </Modal>
  );
}
