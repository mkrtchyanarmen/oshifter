import { createContext } from "react";

export type UserContextType = {
  user: {
    name: string;
    email: string;
    role: string;
    avatar: string | undefined;
  };
  changeUser: (user: UserContextType["user"]) => void;
};
export const UserContext = createContext<UserContextType>({
  user: {
    name: "",
    email: "",
    role: "",
    avatar: undefined,
  },
  changeUser: () => {},
});
