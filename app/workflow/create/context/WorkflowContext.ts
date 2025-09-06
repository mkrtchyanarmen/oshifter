import { createContext } from "react";

export type WorkflowContextType = {
  step: "initial" | "metadata" | "policy" | "steps";
  props: {
    name: string;
    description: string;
    policies: string[];
    type: string;
    dataSource: string;
    steps: string[];
    toolSets: string;
  };
  changeStep: (step: WorkflowContextType["step"]) => void;
  changeProps: <T extends keyof WorkflowContextType["props"]>(
    key: T,
    value: WorkflowContextType["props"][T]
  ) => void;
};

export const WorkflowContext = createContext<WorkflowContextType>({
  props: {
    name: "",
    description: "",
    policies: [],
    type: "",
    dataSource: "",
    toolSets: "",
    steps: [],
  },
  step: "initial",
  changeStep: () => {},
  changeProps: () => {},
});
