"use client";

import { Provider as UserContextProvider } from "@/context/UserContext";

const Providers = ({ children }: { children: React.ReactNode }) => {
  return <UserContextProvider>{children}</UserContextProvider>;
};

export default Providers;
