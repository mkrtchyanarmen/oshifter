import { useContext, useState } from "react";
import { UserContext, UserContextType } from "./context";

export const useUserContext = () => {
  const context = useContext(UserContext);
  if (!context) {
    throw new Error("useUserContext must be used within a UserContextProvider");
  }
  return context;
};

export const useUserContextData = () => {
  const [user, setUser] = useState<UserContextType["user"]>({
    name: "Admin",
    email: "admin@omnishift.ai",
    role: "admin",
    avatar: undefined,
  });

  return {
    user: user,
    changeUser: setUser,
  };
};
