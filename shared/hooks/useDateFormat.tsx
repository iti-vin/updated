import { useMemo } from "react";
import dayjs from "dayjs";
import utc from "dayjs/plugin/utc";

/**
 * Converts a JWT Unix timestamp (seconds) into YYYYMMDD format using dayjs.
 * @param timestamp Unix timestamp in seconds
 * @returns Date string in YYYYMMDD
 */

dayjs.extend(utc);
function useJwtDateYYYYMMDD(timestamp?: number) {
  return useMemo(() => {
    if (!timestamp) return "";
    return dayjs.unix(timestamp).utc().format("YYYYMMDD");
  }, [timestamp]);
}

export default useJwtDateYYYYMMDD;
