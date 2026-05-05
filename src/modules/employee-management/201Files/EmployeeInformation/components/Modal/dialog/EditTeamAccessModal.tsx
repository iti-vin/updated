import { Modal } from "@shared/components";
import { useFiles201Store } from "../../../store";
import { useEditERTeamsForm } from "@shared/hooks/useForm/ERTeams";
import { ActionIcon, Flex, Stack, Switch, Text } from "@mantine/core";
import { ReactNode, useState } from "react";
import { ModalName } from "../../../constant";
import { IconDots, IconTrash } from "@tabler/icons-react";
import FilterChip from "@shared/ui/drawer/chip";
import { useBranchByIdQuery } from "@shared/api/lookups/branch";
import { useCompanyByIdQuery } from "@shared/api/lookups/companyList";
import { useDepartmentByIdQuery } from "@shared/api/lookups/department";
import { convertNegativeToZero, toTitleCase } from "@shared/utils/sharedUtils";
import { MaintenanceDataTable } from "@shared/modules/maintenance/components/DataTable";
import { EMTeamItems } from "../../../models/response/teams.types";
import { useFetchingTime } from "@shared/modules/maintenance/hooks/useFetchingTime";
import { useDebouncedValue } from "@shared/modules/maintenance/hooks/useSearchDebounce";
import { MaintenanceSearchFilter } from "@shared/modules/maintenance/components/SearchFilter";
import ModalFooterButton from "@shared/ui/modals/footer";
import { placeholder } from "shared/assets/data/placeholder.json";
import { appendFormData } from "@shared/hooks/useAppendForm";
import ErrorNotification from "@shared/components/error-toast";
import { useEMTeamListQuery } from "../../../queries";
import LookUpPagination from "@shared/modules/maintenance/components/LookUpPagination";
import { DiscardConfirmation, DiscardName } from "../confirmation";

type FormProps = ReturnType<typeof useEditERTeamsForm>;

interface Props {
  form: FormProps;
}

interface SectionProps {
  label: string;
  children: ReactNode;
  bodyClass?: string;
}

function Section({ label, children, bodyClass }: SectionProps) {
  return (
    <Stack>
      <Text children={label} className="text-[var(--dark-gray)] font-semibold text-base" />
      <Stack className={bodyClass} children={children} />
    </Stack>
  );
}

export function EditTeamAccessModal({ form }: Props) {
  const store = useFiles201Store();

  const [filterType, setFilterType] = useState("Name");
  const [searchValue, setSearchValue] = useState("");
  const [page, setPage] = useState(1);
  const [_pageSize, setPageSize] = useState(15);

  const handlePageSizeChange = (value: number) => {
    setPageSize(value);
    setPage(1);
  };

  const handlePageChange = (value: number) => {
    setPage(value);
  };

  const debouncedSearch = useDebouncedValue(searchValue, 300);

  const { data, isFetching, refetch } = useEMTeamListQuery(
    page,
    15,
    filterType,
    debouncedSearch,
    store.selectedBranchRecord?.[0]?.id,
    store.selectedDivisionRecord?.[0]?.id,
    store.selectedDepartmentRecord?.[0]?.id,
    store.selectedSectionRecord?.[0]?.id,
    store.selectedPositionLevelRecord?.[0]?.id,
    store.selectedDesignationRecord?.[0]?.id
  );

  const elapsed = useFetchingTime({
    deps: [page, filterType, debouncedSearch],
    isFetching,
    data,
  });

  const removedIds = store.removedTeamIds;

  const handleClose = () => {
    if (form.isDirty()) {
      store.setDiscardConfirmation(ModalName.Teams);
      return;
    }
    store.setDialog("");
    store.setViewRecord(true);
    store.setRemovedTeamIds([]);
    store.setError("");
  };

  const handleMoveItem = (row: EMTeamItems) => {
    store.setRemovedTeamIds([...removedIds, row.id]);
  };

  const handleSubmit = () => {
    const removedItems = (data?.items ?? []).filter((item) => store.removedTeamIds.includes(item.id));
    if (!removedItems.length) return;

    const payload = removedItems.map((item) => ({
      member: {
        id: item.id,
        code: item.code || "",
        name: item.name,
      },
      company: {
        id: item.companyId,
        name: store.company?.name || "",
      },
      branch: {
        id: item.branchId,
        name: store.branch?.name || "",
      },
      department: {
        id: item.departmentId,
        name: store.department?.name || "",
      },
    }));
    store.setRequestedTeamsData(payload);

    const formData = new FormData();
    appendFormData(formData, { Team: payload });
    store.setFormData(formData);

    store.setDialog("");
    store.setConfirmation(ModalName.Teams);
  };

  const formId = "update-team-access";

  const handleRemoveFilter = (type: string) => {
    switch (type) {
      case "Branch":
        store.setSelectedBranchRecord([]);
        break;
      case "Division":
        store.setSelectedDivisionRecord([]);
        break;
      case "Department":
        store.setSelectedDepartmentRecord([]);
        break;
      case "Section":
        store.setSelectedSectionRecord([]);
        break;
      case "Position Group":
        store.setSelectedPositionLevelRecord([]);
        break;
      case "Designation":
        store.setSelectedDesignationRecord([]);
        break;
    }

    setPage(1);
  };

  return (
    <Modal
      opened={store.openDialog === ModalName.Teams}
      onClose={handleClose}
      header="Edit Team Access"
      formProps={{ id: formId, onSubmit: form.onSubmit(handleSubmit) }}
      footer={<ModalFooterButton formId={formId} labelSubmit="Update" handleClose={handleClose} />}>
      <Stack gap={24} className="h-full w-full overflow-hidden">
        <ErrorNotification errors={store.error} />
        <Section label="Team Access Settings">
          <Switch
            label={placeholder.teamAccess.label}
            value="true"
            classNames={{
              label: "text-[var(--dark-gray)]",
            }}
          />
          <Section label="Select Team Members">
            <Flex
              onClick={() => store.setDialog(ModalName.FilterBy)}
              className="border border-[var(--lightest-gray)] rounded-lg justify-between overflow-hidden items-center py-1">
              <Flex className="overflow-x-scroll items-center" style={{ scrollbarWidth: "none" }}>
                {store.selectedBranchRecord?.[0]?.name && (
                  <FilterChip
                    label={placeholder.branch.label}
                    value={store.selectedBranchRecord[0].name}
                    onRemove={() => handleRemoveFilter("Branch")}
                  />
                )}
                {store.selectedDivisionRecord?.[0]?.name && (
                  <FilterChip
                    label={placeholder.division.label}
                    value={store.selectedDivisionRecord[0].name}
                    onRemove={() => handleRemoveFilter("Division")}
                  />
                )}

                {store.selectedDepartmentRecord?.[0]?.name && (
                  <FilterChip
                    label={placeholder.department.label}
                    value={store.selectedDepartmentRecord[0].name}
                    onRemove={() => handleRemoveFilter("Department")}
                  />
                )}

                {store.selectedSectionRecord?.[0]?.name && (
                  <FilterChip
                    label={placeholder.section.label}
                    value={store.selectedSectionRecord[0].name}
                    onRemove={() => handleRemoveFilter("Section")}
                  />
                )}

                {store.selectedPositionLevelRecord?.[0]?.name && (
                  <FilterChip
                    label={placeholder.positionGroup.label}
                    value={store.selectedPositionLevelRecord[0].name}
                    onRemove={() => handleRemoveFilter("Position Group")}
                  />
                )}

                {store.selectedDesignationRecord?.[0]?.name && (
                  <FilterChip
                    label={placeholder.designation.label}
                    value={store.selectedDesignationRecord[0].name}
                    onRemove={() => handleRemoveFilter("Designation")}
                  />
                )}
              </Flex>

              <ActionIcon
                variant="transparent"
                color="gray"
                size="md"
                aria-label="Refresh"
                onClick={() => store.setDialog(ModalName.FilterBy)}>
                <IconDots style={{ width: "90%", height: "90%" }} color="var(--dark-gray)" />
              </ActionIcon>
            </Flex>
          </Section>
        </Section>

        <Section label="Member List" bodyClass="flex flex-col h-[45vh] overflow-auto">
          <MaintenanceSearchFilter
            refresh={refetch}
            filterType={filterType}
            searchValue={searchValue}
            setFilterType={setFilterType}
            setSearchValue={setSearchValue}
          />
          <div className="flex-1 overflow-auto h-full">
            <MaintenanceDataTable<EMTeamItems>
              isLoading={isFetching}
              records={data?.items.filter((item) => !removedIds.includes(item.id)) ?? []}
              columns={[
                { accessor: "name", title: placeholder.employeeName.label },
                { accessor: "code", title: placeholder.employeeCode.label },
                {
                  accessor: "companyId",
                  title: placeholder.company.label,
                  render: (row) => {
                    const { data: company } = useCompanyByIdQuery(row.companyId);
                    return company?.name.businessName ? toTitleCase(company?.name.businessName) : "";
                  },
                },
                {
                  accessor: "branchId",
                  title: placeholder.branch.label,
                  render: (row) => {
                    const { data: branch } = useBranchByIdQuery(row.branchId);
                    return branch?.name ? toTitleCase(branch?.name) : "";
                  },
                },
                {
                  accessor: "departmentId",
                  title: placeholder.department.label,
                  render: (row) => {
                    const { data: department } = useDepartmentByIdQuery(row.departmentId);
                    return department?.name ? toTitleCase(department?.name) : "";
                  },
                },
                {
                  accessor: "id",
                  title: placeholder.action.label,
                  textAlign: "center",
                  render: (row) => {
                    const { data: company } = useCompanyByIdQuery(row.companyId);
                    const { data: branch } = useBranchByIdQuery(row.branchId);
                    const { data: department } = useDepartmentByIdQuery(row.departmentId);

                    const resolvedCompanyName = company?.name?.businessName ?? "";
                    const resolvedBranchName = branch?.name ?? "";
                    const resolvedDepartmentName = department?.name ?? "";

                    return (
                      <ActionIcon
                        variant="transparent"
                        color="gray"
                        size="md"
                        aria-label="Remove team member"
                        onClick={() => {
                          handleMoveItem(row);

                          store.setCompany({ id: row.companyId, name: resolvedCompanyName });
                          store.setBranch({ id: row.branchId, name: resolvedBranchName });
                          store.setDepartment({ id: row.departmentId, name: resolvedDepartmentName });
                        }}>
                        <IconTrash style={{ width: "90%", height: "90%" }} color="var(--dark-gray)" />
                      </ActionIcon>
                    );
                  },
                },
              ]}
              idAccessor="id"
              key="date"
            />
          </div>
          <LookUpPagination
            recordsLength={data?.total ?? 0}
            pageSize={data?.items.filter((item) => !removedIds.includes(item.id)).length ?? 0}
            time={String(elapsed.toFixed(2))}
            currentPage={page}
            pageCount={Math.ceil((data?.total ?? 0) / (data?.pageSize ?? 1))}
            startNumber={convertNegativeToZero(
              (data?.items.length ?? 0) >= 1 ? (page - 1) * (data?.pageSize ?? 0) + 1 : 0
            )}
            lastNumber={Math.min(page * (data?.pageSize ?? 0), data?.total ?? 0)}
            onPageSizeChange={handlePageSizeChange}
            onPageNumberChange={handlePageChange}
          />
        </Section>
      </Stack>

      <DiscardConfirmation
        opened={store.isOpenDiscardConfirmation === DiscardName.Payroll}
        onHandleDiscard={() => {
          form.reset();
          store.setDiscardConfirmation("");
          store.setEditPayroll(false);
          store.setViewRecord(true);
        }}
      />
    </Modal>
  );
}
