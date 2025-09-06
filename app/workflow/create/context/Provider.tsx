import { WorkflowContext } from "./WorkflowContext";
import { useWorkflowContextData } from "./hooks";

const Provider = ({ children }: { children: React.ReactNode }) => {
  const classificationContextValue = useWorkflowContextData();
  return (
    <WorkflowContext.Provider value={classificationContextValue}>
      {children}
    </WorkflowContext.Provider>
  );
};

export default Provider;
