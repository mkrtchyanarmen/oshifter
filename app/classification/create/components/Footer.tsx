import { Button } from "@/components/ui/button";
import Link from "next/link";
import { ClassificationContextType } from "../context/ClassificationContext";
import { useClassificationContext } from "../context";
import { toast } from "react-toastify";
import { useRouter } from "next/navigation";

const stepBasedButtonTitles: Record<
  ClassificationContextType["step"],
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
    cancel: "Cancel",
    submit: "Next",
  },
  labels: {
    cancel: "Cancel",
    submit: "Generate Plan",
  },
  steps: {
    cancel: "Cancel",
    submit: "Approve & Start Workflow",
  },
};
const stepOrder: ClassificationContextType["step"][] = [
  "initial",
  "metadata",
  "labels",
  "steps",
];

const Footer = () => {
  const { props, step, changeStep } = useClassificationContext();
  const router = useRouter();
  const handleContinue = () => {
    const nextStep = stepOrder[stepOrder.indexOf(step) + 1];
    if (nextStep) {
      changeStep(nextStep);
    } else {
      console.log("Next");
      const prevClassificationJson =
        typeof window !== "undefined" &&
        localStorage.getItem("classifications");
      const prevClassifications = prevClassificationJson
        ? JSON.parse(prevClassificationJson)
        : [];

      const newClassification = [
        ...prevClassifications,
        ...[
          {
            id: new Date().getTime(),
            ...props,
          },
        ],
      ];
      localStorage.setItem(
        "classifications",
        JSON.stringify(newClassification)
      );

      toast.success(`Classification ${props.name} created successfully`, {
        position: "top-right",
        autoClose: 5000,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
      });

      router.push("/classification");
    }
  };

  return (
    <div className="border-t border-[#CFCFCF] pt-6 flex justify-between">
      <Link href="/classification">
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
