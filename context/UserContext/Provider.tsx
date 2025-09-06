import { UserContext } from "./context";
import { useUserContextData } from "./hooks";

const Provider = ({ children }: { children: React.ReactNode }) => {
  const contextValue = useUserContextData();
  return (
    <UserContext.Provider value={contextValue}>{children}</UserContext.Provider>
  );
};

export default Provider;
