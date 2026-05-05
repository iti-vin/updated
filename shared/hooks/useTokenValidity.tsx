import { useAuthGlobalStore } from "@shared/store/auth";
import { jwtDecode } from "jwt-decode";

export const checkTokenValidity = () => {
  const authToken = useAuthGlobalStore.getState().token;
  if (!authToken) return false;

  try {
    const jwt = jwtDecode<{ exp?: number }>(authToken);
    const now = Math.floor(Date.now() / 1000);

    if (!jwt.exp || jwt.exp < now) {
      console.log("⏰ Token expired at:", jwt.exp ? new Date(jwt.exp * 1000).toLocaleString() : "no exp");

      useAuthGlobalStore.getState().clear();
      sessionStorage.removeItem("accessToken");
      return false;
    }

    return true;
  } catch {
    // invalid token format
    useAuthGlobalStore.getState().clear();
    sessionStorage.removeItem("accessToken");
    return false;
  }
};
