import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogTrigger,
  DialogContent,
  DialogTitle,
  DialogFooter,
  DialogClose,
} from "@/components/ui/dialog";
import { Textarea } from "@/components/ui/textarea";
import { PlusCircleIcon } from "lucide-react";
import { Dispatch, SetStateAction, useState } from "react";

const steps = [
  {
    title: "Step 1",
    description: "Scan selected Azure folders and inventory documents.",
    value: "step_1",
  },
  {
    title: "Step 2",
    description: "Apply OCR (if needed), Extract metadata.",
    value: "step_2",
  },
  {
    title: "Step 3",
    description:
      "Classify: Client, Matter, Doc Type, Sensitivity, Privilege, CopilotFlag. If Client and Matter are not detected classify by Owner-of-Origin.",
    value: "step_3",
  },
  {
    title: "Step 4",
    description:
      "If confidence < 99%, send to HITL for review the  Classification results",
    value: "step_4",
  },
];

type WorkflowDialogProps = {
  order: number;
  addedSteps: { title: string; description: string; value: string }[];
  setAddedSteps: Dispatch<
    SetStateAction<{ title: string; description: string; value: string }[]>
  >;
};
const WorkflowDialog = ({
  order,
  addedSteps,
  setAddedSteps,
}: WorkflowDialogProps) => {
  const [prompt, setPrompt] = useState("");
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button
          variant="ghost"
          className="text-[#4547CF] w-fit !px-0 hover:bg-transparent cursor-pointer"
        >
          <PlusCircleIcon className="size-4" />
          Add step
        </Button>
      </DialogTrigger>
      <DialogContent className="flex flex-col gap-4" showCloseButton={false}>
        <DialogTitle className="text-base font-semibold mb-3 text-[#4547CF]">{`Step ${order}`}</DialogTitle>

        <Textarea
          placeholder="Describe why document should have this label"
          label="Prompt"
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
        />
        <DialogFooter>
          <DialogClose asChild>
            <Button variant="outline" className="cursor-pointer min-w-[140px]">
              Cancel
            </Button>
          </DialogClose>
          <DialogClose
            asChild
            onClick={() => {
              localStorage.setItem(
                "addedSteps",
                JSON.stringify([
                  ...addedSteps,
                  {
                    title: `Step ${order}`,
                    value: `step_${order}`,
                    description: prompt,
                  },
                ])
              );
              setAddedSteps((prev) => [
                ...prev,
                {
                  title: `Step ${order}`,
                  value: `step_${order}`,
                  description: prompt,
                },
              ]);
              setPrompt("");
            }}
          >
            <Button className="bg-[#4547cf] hover:bg-[#3a3cb5] text-white font-bold text-base px-3 py-3 rounded-[8px] min-w-[140px] cursor-pointer">
              Add this step
            </Button>
          </DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};
const WorkflowSteps = () => {
  const [addedSteps, setAddedSteps] = useState<
    { title: string; description: string; value: string }[]
  >(
    typeof window !== "undefined" && localStorage.getItem("addedSteps")
      ? JSON.parse(
          (typeof window !== "undefined" &&
            localStorage.getItem("addedSteps")) ||
            "[]"
        )
      : []
  );
  return (
    <div className="w-full h-full">
      <div className="sticky top-0 left-0 bg-white pb-5">
        <h2 className="text-[32px] font-normal mb-4">
          AI Classification Plan{" "}
        </h2>
        <p>
          Here is an execution plan for your data classification. Review and
          approve to start.
        </p>
      </div>
      <div className="w-full flex flex-col gap-4">
        {[...steps, ...addedSteps].map((step, idx) => (
          <div key={idx} className="px-8 py-7 w-full border rounded-[20px]">
            <h3 className="text-base font-semibold text-[#4547CF] mb-1">
              {step.title}
            </h3>
            <p className="text-base font-normal max-w-3/4">
              {step.description}
            </p>
          </div>
        ))}
        <WorkflowDialog
          order={steps.length + 1 + addedSteps.length}
          addedSteps={addedSteps}
          setAddedSteps={setAddedSteps}
        />
      </div>
    </div>
  );
};

export default WorkflowSteps;
