import { useEffect } from "react";
import { CosServices } from "../../ChangeSchedule/services/api";
import { useCTOStore } from "../store";

export const usePrefetchFiledCounts = () => {
  const { setFiledCount } = useCTOStore();
  useEffect(() => {
    const getCounts = async () => {
      try {
        const [review, approval] = await Promise.all([CosServices.getAllCosReviewal({ PageSize: 1000 }), CosServices.getAllCosApproval({ PageSize: 1000 })]);
        const filedOnly = (data: any) => {
          const items = Array.isArray(data?.items) ? data.items : [];
          return items.filter((i: any) => i.filing?.filingStatus?.name === "Filed").length;
        };

        setFiledCount(1, filedOnly(review));
        setFiledCount(2, filedOnly(approval));
      } catch (err) {
        console.error("Prefetch counts failes", err);
      }
    };
    getCounts();
  }, []);
};
