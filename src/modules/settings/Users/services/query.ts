import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import { UserItems, UserResponses } from "../models/response/users";
import { UserServices } from "./api";
import { FilterProps } from "@shared/assets/types/Filter";
import { UserGroupResponse } from "../../UserGroup/models/response";

export const useGetAllUser = ({ searchFilters, sortFilters }: FilterProps) => {
  const [executionTime, setExecutionTime] = useState<string>("0");

  const allUser = useQuery<UserResponses>({
    queryKey: ["allUser", { searchFilters, sortFilters }],
    queryFn: async () => {
      const startTime = performance.now();
      const response = await UserServices.getUsers({ ...searchFilters, ...sortFilters });
      const endTime = performance.now();
      const timeInSeconds = (endTime - startTime) / 1000;
      setExecutionTime(timeInSeconds.toFixed(3));
      return response;
    },
  });

  return { ...allUser, executionTime };
};

export const useGetAllUserGroup = () => {
  const [executionTime, setExecutionTime] = useState<string>("0");

  const allUserGroup = useQuery<UserGroupResponse>({
    queryKey: ["allUserGroup"],
    queryFn: async () => {
      const startTime = performance.now();
      const response = await UserServices.getUserGroup();
      const endTime = performance.now();
      const timeInSeconds = (endTime - startTime) / 1000;
      setExecutionTime(timeInSeconds.toFixed(3));
      return response;
    },
  });

  return { ...allUserGroup, executionTime };
};

export const useGetUserById = (id: number) => {
  const [executionTime, setExecutionTime] = useState<string>("0");

  const allUser = useQuery<UserItems>({
    queryKey: ["user_by_id", id],
    queryFn: async () => {
      const startTime = performance.now();
      const response = await UserServices.getUserById(id);
      const endTime = performance.now();
      const timeInSeconds = (endTime - startTime) / 1000;
      setExecutionTime(timeInSeconds.toFixed(3));
      return response;
    },
    enabled: id != 0,
  });

  return { ...allUser, executionTime };
};
