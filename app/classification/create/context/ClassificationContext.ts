import { createContext } from "react";

export type ClassificationContextType = {
  step: "initial" | "metadata" | "labels" | "steps";
  props: {
    name: string;
    description: string;
    labels: string[];
    category: string;
    source: string;
    folderPath: string;
    steps: string[];
  };
  changeStep: (step: ClassificationContextType["step"]) => void;
  changeProps: <T extends keyof ClassificationContextType["props"]>(
    key: T,
    value: ClassificationContextType["props"][T]
  ) => void;
};

export const ClassificationContext = createContext<ClassificationContextType>({
  props: {
    name: "",
    description: "",
    labels: [],
    category: "",
    source: "",
    folderPath: "",
    steps: [],
  },
  step: "initial",
  changeStep: () => {},
  changeProps: () => {},
});
