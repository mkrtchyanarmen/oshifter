import { Button } from "@/components/ui/button";
import Link from "next/link";
import { WorkflowContextType } from "../context/WorkflowContext";
import { useWorkflowContext } from "../context";
import { toast } from "react-toastify";
import { useRouter } from "next/navigation";

const stepBasedButtonTitles: Record<
  WorkflowContextType["step"],
  {
    cancel: string;
    submit: string;
  }
> = {
  initial: {
    cancel: "Cancel",
    submit: "Start",
  },
  metadata: {
    cancel: "Discard",
    submit: "Next",
  },
  policy: {
    cancel: "Discard",
    submit: "Generate Workflow",
  },
  steps: {
    cancel: "Discard",
    submit: "Approve & Start Workflow",
  },
};
const stepOrder: WorkflowContextType["step"][] = [
  "initial",
  "metadata",
  "policy",
  "steps",
];

const Footer = () => {
  const { props, step, changeStep } = useWorkflowContext();
  const router = useRouter();
  const handleContinue = () => {
    const nextStep = stepOrder[stepOrder.indexOf(step) + 1];
    if (nextStep) {
      changeStep(nextStep);
    } else {
      const prevWorkflowJson =
        typeof window !== "undefined" && localStorage.getItem("workflow");
      const prevWorkflows = prevWorkflowJson
        ? JSON.parse(prevWorkflowJson)
        : [];

      const newWorkflow = [
        ...prevWorkflows,
        ...[
          {
            id: new Date().getTime(),
            ...props,
          },
        ],
      ];
      localStorage.setItem("workflow", JSON.stringify(newWorkflow));

      toast.success(`Workflow ${props.name} created successfully`, {
        position: "top-right",
        autoClose: 5000,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
      });

      router.push("/workflow");
    }
  };

  return (
    <div className="border-t border-[#CFCFCF] pt-6 flex justify-between">
      <Link href="/workflow">
        <Button variant="outline" className="cursor-pointer min-w-[140px]">
          {stepBasedButtonTitles[step].cancel}
        </Button>
      </Link>
      <Button
        className="bg-[#4547cf] hover:bg-[#3a3cb5] text-white font-bold text-base px-3 py-3 rounded-[8px] min-w-[140px] cursor-pointer"
        onClick={handleContinue}
      >
        {stepBasedButtonTitles[step].submit}
      </Button>
    </div>
  );
};

export default Footer;
