/**
 * @version    HRDotNet(v.2.0.0)
 * @author     Hersvin Fred De La Cruz Labastida
 */

import { checkTokenValidity } from "@shared/hooks/useTokenValidity";
import { useAuthGlobalStore } from "@shared/store/auth";
import { jwtDecode, JwtPayload } from "jwt-decode";
import { Navigate, Outlet } from "react-router-dom";

const isAuthenticated = () => {
  const authToken = useAuthGlobalStore((state) => state.token);

  if (!authToken) return false;

  // const jwt = jwtDecode<JwtPayload>(authToken);
  // const isTokenExpired = (exp: number) => {
  //   if (!exp) return true; // no exp = invalid token
  //   const now = Math.floor(Date.now() / 1000); // current time in seconds
  //   return exp < now;
  // };

  // if (isTokenExpired(jwt.exp!)) {
  //   useAuthGlobalStore.getState().clear();
  //   console.log("Token expired and cleared");
  // }

  // if (jwt === null) return false;

  // return true;

  try {
    const jwt = jwtDecode<JwtPayload>(authToken);

    const now = Math.floor(Date.now() / 1000);
    const isExpired = !jwt.exp || jwt.exp < now;

    if (isExpired) {
      useAuthGlobalStore.getState().clear();
      sessionStorage.removeItem("accessToken");
      console.log("Token expired and cleared");
      return false;
    }

    return true;
  } catch {
    useAuthGlobalStore.getState().clear();
    sessionStorage.removeItem("accessToken");
    console.log("Invalid token cleared");
    return false;
  }
};

/**
 * @function ProtectedModule
 * @description restricting user to access the modules if not authenticated
 * @returns {JSX.Element} if not authenticate direct to auth else direct to module
 */
export const ProtectedModule = () => {
  return isAuthenticated() ? <Outlet /> : <Navigate to="/auth/login" replace />;
};

/**
 * @function ProtectedModule
 * @description restricting user to access the modules if not authenticated
 * @returns {JSX.Element} if not authenticate direct to auth else direct to module
 */
export const Authentication = () => {
  const isAuth = checkTokenValidity();
  return isAuth ? <Navigate to="/dashboard" replace /> : <Outlet />;
};
