import { Container } from "@shared/components/container";
import { InputFieldType, TextField } from "@shared/components/text-field";
import { useProcessTkStore } from "@/modules/timekeeping/ProcessTimeKeeping/store";
import { Flex } from "@mantine/core";
import { CompanyItems } from "@shared/api/lookups/companyList";
import { CutoffPeriodItems } from "@shared/api/lookups/cutoffPeriodList";
import { TextArea } from "@shared/components";
import ErrorNotification from "@shared/components/error-toast";
import { CompanyListModal } from "@shared/modules/CompanyListModal";
import { CutoffPeridListModal } from "@shared/modules/CutoffPeriodListModal";
import { useCompanyListStore } from "@shared/modules/store/CompanyListStore";
import { useCutoffPeriodListStore } from "@shared/modules/store/CutoffPeriodListStore";
import { useGlobalStore } from "@shared/store";
import { DateTimeUtils } from "@shared/utils/DateTimeUtils";
import { toTitleCase } from "@shared/utils/sharedUtils";
import { IconDots } from "@tabler/icons-react";
import { useEffect, useState } from "react";
import { useCompanyByIdQuery } from "@shared/api/lookups/company";

export function OverviewTab() {
  const { viewItems, requestData, setRequestData, error } = useProcessTkStore();
  const [remarks, setRemarks] = useState(viewItems.remarks || "");

  const { company, setCompany, selectedCompanyRecords, setSelectedCompanyRecords } = useCompanyListStore();
  const { cutoffPeriod, selectedRecords, setSelectedRecords } = useCutoffPeriodListStore();
  const { setOpenCutoffPeriodList, setOpenCompanyList } = useGlobalStore();

  const { data: companyId } = useCompanyByIdQuery(viewItems.companyId);

  const isVerified = viewItems.isPosted === true;
  const editableProps = { isDisabled: isVerified };

  useEffect(() => {
    const cutOff = viewItems.cutOff;
    setRequestData({
      ...requestData,
      companyId: viewItems.companyId,
      cutOff: {
        id: cutOff.id,
        name: cutOff.name,
        dateFrom: DateTimeUtils.getIsoDateFull(cutOff.dateFrom),
        dateTo: DateTimeUtils.getIsoDateFull(cutOff.dateTo),
        datePayoutSchedule: DateTimeUtils.getIsoDateFull(cutOff.datePayoutSchedule),
        paymentFrequency: {
          id: cutOff.paymentFrequency.id,
          name: cutOff.paymentFrequency.name,
        },
        period: {
          id: cutOff.period.id,
          name: cutOff.period.name,
        },
      },
      payrollGroup: {
        id: 1,
        name: "Confi",
      },
    });
  }, [viewItems]);

  const handleSelectCompany = (values: CompanyItems[]) => {
    const selected = values[0];
    if (!selected) return;
    const company = {
      id: selected.id,
      name: selected.name.businessName,
      code: selected.code.generalCode,
    };
    setCompany(company);
    setOpenCompanyList(false);
    setRequestData({ ...requestData, companyId: company.id });
  };

  const handleSelectCutoff = (values: CutoffPeriodItems[]) => {
    const selected = values[0];
    if (!selected) return;

    const mappedCutoff = {
      id: selected.id,
      name: toTitleCase(selected.name),
      dateFrom: DateTimeUtils.getIsoDateFull(selected.dateRange?.dateFrom ?? ""),
      dateTo: DateTimeUtils.getIsoDateFull(selected.dateRange?.dateTo ?? ""),
      datePayoutSchedule: DateTimeUtils.getIsoDateFull(selected.datePayoutSchedule ?? ""),
      paymentFrequency: {
        id: selected.paymentFrequency.id,
        name: selected.paymentFrequency.name,
      },
      period: {
        id: selected.period.id,
        name: selected.period.name,
      },
      payrollGroup: {
        id: 1,
        name: "Confi",
      },
    };

    setOpenCutoffPeriodList(false);

    setRequestData({
      ...requestData,
      cutOff: mappedCutoff,
    });
  };

  return (
    <Flex className="gap-6 flex-col 2xl:flex-row h-full">
      <ErrorNotification errors={error} />
      <Container label="General Information">
        <TextField
          type={InputFieldType.TextInput}
          label="Company"
          value={company?.name || companyId?.name.businessName}
          rightSection={!isVerified && <IconDots onClick={() => setOpenCompanyList(true)} />}
          onClick={() => setOpenCompanyList(true)}
          {...editableProps}
        />
        <TextField
          type={InputFieldType.TextInput}
          label="Cutoff Period Name"
          value={viewItems.cutOff.period.name || cutoffPeriod.periodName}
          rightSection={!isVerified && <IconDots onClick={() => setOpenCutoffPeriodList(true)} />}
          onClick={() => setOpenCutoffPeriodList(true)}
          {...editableProps}
        />
        <TextField
          type={InputFieldType.TextInput}
          label="Coverage Dates"
          value={toTitleCase(viewItems.cutOff.name || cutoffPeriod.name)}
        />
        <TextField
          type={InputFieldType.TextInput}
          label="Payroll Group"
          value={viewItems.payrollGroup.name || cutoffPeriod.payrollGroupName}
        />
        <TextField
          type={InputFieldType.TextInput}
          label="Payment Frequency"
          value={viewItems.cutOff.paymentFrequency.name || cutoffPeriod.paymentFrequencyName}
        />
        {!isVerified ? (
          <TextArea rows={2} label="Remarks" value={remarks} onChange={(e) => setRemarks(e.currentTarget.value)} />
        ) : (
          <TextField type={InputFieldType.TextArea} label="Remarks" value={viewItems.remarks} />
        )}
      </Container>
      <Container label="Detailed Information">
        <TextField type={InputFieldType.StatusField} label="Status" value={viewItems.filingStatus.name} />
        <TextField
          type={InputFieldType.FieldGroup}
          leftLabel="Document No."
          rightLabel="Transaction Date"
          leftValue={viewItems.documentNo}
          rightValue={DateTimeUtils.getIsoDateWord(viewItems.dateTransaction)}
        />
        <TextField
          type={InputFieldType.TextInput}
          label="Date Posted"
          value={DateTimeUtils.getIsoDateWord(viewItems.datePosted)}
        />
      </Container>
      {/* Modals */}
      <CutoffPeridListModal
        onSelect={handleSelectCutoff}
        selectedCutoffRecords={selectedRecords}
        setSelectedCutoffRecords={setSelectedRecords!}
      />
      <CompanyListModal
        opened={false}
        onClose={() => {}}
        onSelect={handleSelectCompany}
        selectedCompanyRecords={selectedCompanyRecords}
        setSelectedCompanyRecords={setSelectedCompanyRecords!}
      />
    </Flex>
  );
}
