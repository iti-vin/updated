import { toTitleCase } from "@shared/utils/sharedUtils";

interface Props {
  row: any;
}

export function ProcessedByCell({ row }: Props) {
  const status = row.filing.filingStatus?.name;
  let name = "";

  if (status === "Reviewed") {
    name = row.filing.reviewedBy?.name ?? row.filing.reviewed?.name;
    return <Cell name={name} />;
  }

  if (status === "Approved" || status === "Posted") {
    name = row.filing.approvedBy?.name ?? row.filing.approved?.name;
    return <Cell name={name} />;
  }

  if (status === "Cancelled") {
    name = row.filing.cancelledBy?.name ?? row.filing.cancelled?.name;
    return <Cell name={name} />;
  }

  return <Cell name={row.name} />;
}

function Cell({ name }: { name: string }) {
  return <p className="whitespace-nowrap">{toTitleCase(name ?? "")}</p>;
}
