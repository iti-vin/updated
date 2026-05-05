export type HistoryItem = {
  id?: number;
  guid?: string;
  deviceName: string;
  reason: string;
  date: string;
  time: string;
  processedBy: {
    id: number;
    name: string;
  };
  status?: {
    id?: number;
    name?: string;
  };
  dateFiled?: string;
  onBehalfName?: string;
};

/**
 * Parsing a HistoryItem for the history log
 * @param oldHistoryLog - old history log contains a string that is the old items of History Item
 * @param newHistoryLog - new history log contains a string that will added to History Item
 */
export const appendHistoryItem = (oldHistoryLog: string | null, newHistoryLog: HistoryItem): string => {
  try {
    const parsed = oldHistoryLog ? JSON.parse(oldHistoryLog) : { items: [] };

    if (!Array.isArray(parsed.items)) parsed.items = [];

    const generateGuid = (length = 10) => {
      const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
      let result = "";
      for (let i = 0; i < length; i++) {
        result += chars.charAt(Math.floor(Math.random() * chars.length));
      }
      return result;
    };

    // Determine next ID (start from 1, or increment from the last one)
    const nextId = parsed.items.length > 0 ? Math.max(...parsed.items.map((i: HistoryItem) => i.id ?? 0)) + 1 : 1;

    const itemWithId: HistoryItem = { ...newHistoryLog, id: nextId, guid: generateGuid() };

    parsed.items.push(itemWithId);

    return JSON.stringify(parsed);
  } catch (error) {
    console.error("Error parsing existing edit log:", error);
    return JSON.stringify({ items: [newHistoryLog] });
  }
};

/**
 * Parsing a HistoryItem for the history log
 * @param historyLog - history log contains a string that will return as array of History Item
 */
export const parseHistoryItem = (historyLog: string | null): HistoryItem[] => {
  if (!historyLog) return [];

  try {
    const parsed = JSON.parse(historyLog);

    if (Array.isArray(parsed.items)) {
      return parsed.items as HistoryItem[];
    }

    return [];
  } catch (error) {
    console.error("Error parsing edit log:", error);
    return [];
  }
};

/**
 * Generates a new HistoryItem for the history log
 * @param reason - Reason for the log entry
 * @param processedName - Name of the person processing (optional)
 * @param status - Status of the entry (default: "Filed")
 */
export const generateHistoryItem = (
  reason: string,
  processedName = "",
  status = "New",
  dateFiled?: string,
  onBehalfName?: string
): Omit<HistoryItem, "id"> => {
  const now = new Date();
  const date = now.toISOString().split("T")[0];
  const time = now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: false });

  return {
    deviceName: "Web Portal",
    reason: reason.trim(),
    date,
    time,
    processedBy: {
      name: processedName,
      id: 0,
    },
    status: {
      name: status,
    },
    dateFiled,
    onBehalfName,
  };
};
