/**
 * @version    HRDotNet(v.2.0.0)
 * @author     Hersvin Fred De La Cruz Labastida
 */

//--- React Modules
import { RouteObject } from "react-router-dom";

import AccountSettings from "./AccountSettings";
import { Profile } from "./Profile";

const userRoutes: RouteObject = {
  path: "user",
  children: [
    { path: "profile", element: <Profile /> },
    { path: "account-settings", element: <AccountSettings /> },
  ],
};

export default userRoutes;
