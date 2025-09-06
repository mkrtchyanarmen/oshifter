"use client";

import DescriptionStep from "./components/DescriptionStep";
import LabelStep from "./components/LabelStep";
import MetadataStep from "./components/MetadataStep";
import WorkflowSteps from "./components/WorkflowSteps";
import { useClassificationContext } from "./context";
import { ClassificationContextType } from "./context/ClassificationContext";

const stepComponentsMap: Record<
  ClassificationContextType["step"],
  React.ComponentType
> = {
  initial: DescriptionStep,
  metadata: MetadataStep,
  labels: LabelStep,
  steps: WorkflowSteps,
};

const CreateClassification = () => {
  const { step } = useClassificationContext();
  const StepComponent = stepComponentsMap[step];
  return (
    <div className="min-h-full flex justify-center items-center">
      <StepComponent />
    </div>
  );
};

export default CreateClassification;
