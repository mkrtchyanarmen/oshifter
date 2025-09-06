"use client";

import DescriptionStep from "./components/DescriptionStep";
import PolicyStep from "./components/PolicyStep";
import MetadataStep from "./components/MetadataStep";
import WorkflowSteps from "./components/WorkflowSteps";
import { useWorkflowContext } from "./context";
import { WorkflowContextType } from "./context/WorkflowContext";

const stepComponentsMap: Record<
  WorkflowContextType["step"],
  React.ComponentType
> = {
  initial: DescriptionStep,
  metadata: MetadataStep,
  policy: PolicyStep,
  steps: WorkflowSteps,
};

const CreateWorkflow = () => {
  const { step } = useWorkflowContext();
  const StepComponent = stepComponentsMap[step];
  return (
    <div className="min-h-full flex justify-center items-center">
      <StepComponent />
    </div>
  );
};

export default CreateWorkflow;
