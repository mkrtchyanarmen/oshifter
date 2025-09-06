import { useContext, useState } from "react";
import { WorkflowContext, WorkflowContextType } from "./WorkflowContext";

export const useWorkflowContextData = () => {
  const [props, setProps] = useState<WorkflowContextType["props"]>({
    name: "",
    description: "",
    policies: [
      "firm_etention_schedule_enforcement",
      "defensible_disposition",
      "active_litigation_holds",
    ],
    type: "",
    dataSource: "",
    toolSets: "",
    steps: [],
  });
  const [step, setStep] = useState<WorkflowContextType["step"]>("initial");

  const changeStep: WorkflowContextType["changeStep"] = (step) => {
    setStep(step);
  };
  const changeProps: WorkflowContextType["changeProps"] = (key, value) => {
    const newProps = {
      ...props,
      [key]: value,
    };

    setProps(newProps);
  };

  return {
    props: props,
    step: step,
    changeStep,
    changeProps,
  };
};

export const useWorkflowContext = () => {
  const context = useContext(WorkflowContext);
  if (!context) {
    throw new Error(
      "useWorkflowContext must be used within a WorkflowContextProvider"
    );
  }
  return context;
};
