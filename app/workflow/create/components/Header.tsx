import { cn } from "@/lib/utils";
import { ChevronLeft } from "lucide-react";
import { useWorkflowContext } from "../context";
import { WorkflowContextType } from "../context/WorkflowContext";

const stepOrder: WorkflowContextType["step"][] = [
  "initial",
  "metadata",
  "policy",
  "steps",
];

const Header = () => {
  const { step, changeStep } = useWorkflowContext();

  return (
    <div className="pb-4">
      <button
        className={cn(
          "flex items-center text-[15px] cursor-pointer hover:text-[#4547CF]",
          stepOrder.indexOf(step) < 1 && "invisible"
        )}
        onClick={() => changeStep(stepOrder[stepOrder.indexOf(step) - 1])}
      >
        <ChevronLeft className="size-6" /> Back
      </button>
    </div>
  );
};

export default Header;
