import { useProcessTkStore } from "../store";

export function apiConfig() {
  // const {companyData}= useProcessTkFormQuery()
  const { viewItems } = useProcessTkStore();
  // const companyName = companyData?.items.find((id) => id.)
  // return companyName
  const isPosted = viewItems.isPosted === true;
  const isNotPosted = viewItems.isPosted === true;
  const isCompletedStatus = viewItems.filingStatus.name === "Completed";
  const isNotCompletedStatus = viewItems.filingStatus.name === "Cancelled";

  return { isPosted, isNotPosted, isCompletedStatus, isNotCompletedStatus };
}
