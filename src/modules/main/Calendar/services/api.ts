import apiService from "@/services/http";
import { filtersToParamsQuery } from "@shared/utils/Params";

export const CalendarServices = {
  getTeamCalendarMembersFiling: async (teamId: number, requestData: Record<string, any>) => {
    const params = filtersToParamsQuery(requestData);
    const response = await apiService.post(`/calendar/my-team/members/${teamId}`, params);
    return response;
  },

  getTeamCalendarMembersCalendar: async (teamId: number, requestData: Record<string, any>) => {
    // const params = filtersToParamsQuery(requestData);
    const response = await apiService.post(`/calendar/my-team/members/${teamId}/calendar`, requestData);
    return response;
  },
};
0;
