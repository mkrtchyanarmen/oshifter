import { useContext, useState } from "react";
import {
  ClassificationContext,
  ClassificationContextType,
} from "./ClassificationContext";

export const useClassificationContextData = () => {
  const [props, setProps] = useState<ClassificationContextType["props"]>({
    name: "",
    description: "",
    labels: [
      "client_matter",
      "doc_type",
      "sensitivity",
      "privilege",
      "owner_of_origin",
    ],
    category: "",
    source: "",
    folderPath: "",
    steps: [],
  });
  const [step, setStep] =
    useState<ClassificationContextType["step"]>("initial");

  const changeStep: ClassificationContextType["changeStep"] = (step) => {
    setStep(step);
  };
  const changeProps: ClassificationContextType["changeProps"] = (
    key,
    value
  ) => {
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

export const useClassificationContext = () => {
  const context = useContext(ClassificationContext);
  if (!context) {
    throw new Error(
      "useClassificationContext must be used within a ClassificationContextProvider"
    );
  }
  return context;
};
