/**
 * @version    HRDotNet(v.2.0.0)
 * @author     Hersvin Fred De La Cruz Labastida
 */

//--- Node Modules
import { Tabs } from "@mantine/core";
import { ModalProps } from "@shared/assets/types/Modal";
import { memo } from "react";
import GeneralInfo from "../components/GeneralInfo";
import { AttachmentList, Modal } from "@shared/components";
import { useCalendarStore } from "../store/store";
import HistoryItemComponent from "@shared/ui/display/HistoryItem";
import { useRequestViewDetailsById } from "../hooks/useViewApplication";
import { HistoryItem, parseHistoryItem } from "@shared/utils/useHistory";

interface RequestDetailsProps extends ModalProps {}

export default function RequestDetails({ opened }: RequestDetailsProps) {
  const { source, setDialog } = useCalendarStore();

  const GeneralInformation = memo(
    ({ filings, name, history }: { filings: any; name: string; history: HistoryItem[] }) => {
      return <GeneralInfo items={filings} name={name} source={source.name} history={history} />;
    }
  );
  const result = useRequestViewDetailsById(source?.id, source?.name);

  const historyItems = parseHistoryItem(result?.data?.editLog);

  return (
    <Modal
      opened={opened}
      onClose={() => setDialog("DateDetails")}
      centered
      size="xl"
      header={`${source.name}`}
      isLoading={result.isFetching}
      onLoading={() => result?.refetch()}
      formProps={{ onSubmit: () => {} }}>
      <Tabs variant="pills" defaultValue="overview" className="h-full gap-0 flex flex-col">
        <Tabs.List className="h-[5%]">
          <Tabs.Tab value="overview" className="btn-view" children="Overview" />
          <Tabs.Tab value="attachment" className="btn-view" children="Attachment" />
          <Tabs.Tab value="history" className="btn-view" children="History" />
        </Tabs.List>

        <Tabs.Panel value="overview" className="h-[95%] w-full py-4">
          <GeneralInformation filings={result?.data?.filing} name={result?.data?.name} history={historyItems} />
        </Tabs.Panel>

        <Tabs.Panel value="attachment" className="h-[95%] w-full py-4">
          <AttachmentList
            fileAttachment={result.data?.filing.fileAttachment ?? []}
            onClick={() => {}}
            label="Attachment"
            panel={"REQUEST"}
            fileStatus={result.data?.filing.filingStatus.name}
          />
        </Tabs.Panel>
        <Tabs.Panel value="history" className="h-[95%] w-full py-4">
          <HistoryItemComponent editLog={result.data?.editLog} applicationName={source.name} dateFiled="" />
        </Tabs.Panel>
      </Tabs>
    </Modal>
  );
}
