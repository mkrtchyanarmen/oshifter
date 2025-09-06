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
    description: "Connect to structured data from Classification Project A.",
    value: "step_1",
  },
  {
    title: "Step 2",
    description:
      "On Legal Hold? → “Items under active litigation/regulatory holds are preserved and excluded from disposition.”",
    value: "step_2",
  },
  {
    title: "Step 3",
    description:
      "PII/PHI Detected? → “Detected personal/health information. Review to redact or quarantine.”Actions: Review in HITL, Auto-redact, Quarantine",
    value: "step_3",
  },
  {
    title: "Step 4",
    description:
      "Client-Matter Valid? → “Items without valid matter mapping require IG review.”Actions: File to iManage, Quarantine as Orphan, Assign to Attorney",
    value: "step_4",
  },
  {
    title: "Step 5",
    description:
      "Filed or Not Required? → “Delete only after successful filing or when filing is not required with HITL approve.” Action: Propose Filing, Approve Delete",
    value: "step_5",
  },
  {
    title: "Step 6",
    description:
      "Deduplicate / Cold Tier → “Consolidate duplicates and move inactive data to Cool/Archive tiers.” Action: Run Now, Adjust Thresholds",
    value: "step_6",
  },
];

type WorkflowDialogProps = {
  order: number;
  addedWorkflowSteps: { title: string; description: string; value: string }[];
  setAddedWorkflowSteps: Dispatch<
    SetStateAction<{ title: string; description: string; value: string }[]>
  >;
};
const WorkflowDialog = ({
  order,
  addedWorkflowSteps,
  setAddedWorkflowSteps,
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
                "addedWorkflowSteps",
                JSON.stringify([
                  ...addedWorkflowSteps,
                  {
                    title: `Step ${order}`,
                    value: `step_${order}`,
                    description: prompt,
                  },
                ])
              );
              setAddedWorkflowSteps((prev) => [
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
  const [addedWorkflowSteps, setAddedWorkflowSteps] = useState<
    { title: string; description: string; value: string }[]
  >(
    typeof window !== "undefined" && localStorage.getItem("addedWorkflowSteps")
      ? JSON.parse(
          (typeof window !== "undefined" &&
            localStorage.getItem("addedWorkflowSteps")) ||
            "[]"
        )
      : []
  );
  return (
    <div className="w-full h-full">
      <div className="sticky top-0 left-0 bg-white pb-5">
        <h2 className="text-[32px] font-normal mb-4">AI Workflow Plan</h2>
        <p>
          Here is your plan based on your selected policies. You can approve or
          edit any step below.
        </p>
      </div>
      <div className="w-full flex flex-col gap-4">
        {[...steps, ...addedWorkflowSteps].map((step, idx) => (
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
          order={steps.length + 1 + addedWorkflowSteps.length}
          addedWorkflowSteps={addedWorkflowSteps}
          setAddedWorkflowSteps={setAddedWorkflowSteps}
        />
      </div>
    </div>
  );
};

export default WorkflowSteps;
