import { cn } from "@/lib/utils";
import { ChevronLeft } from "lucide-react";
import { useClassificationContext } from "../context";
import { ClassificationContextType } from "../context/ClassificationContext";

const stepOrder: ClassificationContextType["step"][] = [
  "metadata",
  "labels",
  "steps",
];

const Header = () => {
  const { step, changeStep } = useClassificationContext();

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
