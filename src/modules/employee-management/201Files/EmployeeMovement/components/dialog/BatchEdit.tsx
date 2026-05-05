import { DatePickerInput, Modal, Select, TextArea } from "@shared/components";

export interface BatchEditProps {
  opened: boolean;
  onClose?: () => {};
  movement:
    | "regularization"
    | "promotion"
    | "transfer"
    | "salaryAdjustment"
    | "resignation"
    | "termination"
    | "endOfContract"
    | "correction";
  totalRecords?: number;
}

export default function BatchEdit(props: BatchEditProps) {
  const rndrContentEdit = (movement: BatchEditProps["movement"]) => {
    switch (movement) {
      case "regularization":
        return (
          <>
            <DatePickerInput
              size="md"
              labelClassName="font-semibold"
              label="Reference Date"
              value={new Date().toString()}
              setValue={() => {}}
            />
            <TextArea size="md" classNames={{ label: "font-semibold" }} label="Remarks" placeholder="Enter remarks" />
          </>
        );

      case "promotion":
        return (
          <>
            <Select
              size="md"
              radius="md"
              label="Designation"
              placeholder="Select designation"
              value={""}
              data={[]}
              className="w-full"
            />
            <DatePickerInput size="md" label="Reference Date" value={new Date().toString()} setValue={() => {}} />
            <TextArea size="md" classNames={{ label: "font-semibold" }} label="Remarks" placeholder="Enter remarks" />
          </>
        );

      case "transfer":
        return (
          <>
            <DatePickerInput size="md" label="Reference Date" value={new Date().toString()} setValue={() => {}} />
            <TextArea size="md" classNames={{ label: "font-semibold" }} label="Remarks" placeholder="Enter remarks" />
          </>
        );

      default:
        return null;
    }
  };

  const title = (
    <div className="flex flex-row gap-2">
      Batch Edit
      <div className="font-normal">
        | {props.totalRecords!} item{props.totalRecords! > 1 ? "s" : ""}
      </div>
    </div>
  );

  return (
    <Modal size="sm" header={title} opened={props.opened} onClose={props.onClose!}>
      {rndrContentEdit(props.movement)}
    </Modal>
  );
}
