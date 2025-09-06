import { ClassificationContext } from "./ClassificationContext";
import { useClassificationContextData } from "./hooks";

const Provider = ({ children }: { children: React.ReactNode }) => {
  const classificationContextValue = useClassificationContextData();
  return (
    <ClassificationContext.Provider value={classificationContextValue}>
      {children}
    </ClassificationContext.Provider>
  );
};

export default Provider;
