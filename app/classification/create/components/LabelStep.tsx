import StepLayout from "@/components/StepLayout";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import React, { Dispatch, SetStateAction, useState } from "react";
import { useClassificationContext } from "../context";
import {
  Dialog,
  DialogTrigger,
  DialogContent,
  DialogTitle,
  DialogFooter,
  DialogClose,
} from "@/components/ui/dialog";
import { PlusCircleIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

export const labels = [
  {
    title: "Client Matter",
    description: "Prompt",
    value: "client_matter",
  },
  {
    title: "Doc Type",
    description: "Prompt",
    value: "doc_type",
  },
  {
    title: "Sensitivity",
    description: "Prompt",
    value: "sensitivity",
  },
  {
    title: "Privilege",
    description: "Prompt",
    value: "privilege",
  },
  {
    title: "Owner of Origin",
    description: "Prompt",
    value: "owner_of_origin",
  },
];

type CreateLabelDialogProps = {
  addedLabels: { title: string; description: string; value: string }[];
  setAddedLabels: Dispatch<
    SetStateAction<{ title: string; description: string; value: string }[]>
  >;
};
const CreateLabelDialog = ({
  addedLabels,
  setAddedLabels,
}: CreateLabelDialogProps) => {
  const [label, setLabel] = useState({
    title: "",
    description: "",
  });
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button
          variant="ghost"
          className="text-[#4547CF] w-fit !px-0 hover:bg-transparent cursor-pointer"
        >
          <PlusCircleIcon className="size-4" />
          Create Label
        </Button>
      </DialogTrigger>
      <DialogContent className="flex flex-col gap-4" showCloseButton={false}>
        <DialogTitle className="hidden">Create Label</DialogTitle>
        <Input
          placeholder="Label Name"
          label="Label Name"
          value={label.title}
          onChange={(e) => setLabel({ ...label, title: e.target.value })}
        />
        <Textarea
          placeholder="Label Description"
          label="Label Description"
          value={label.description}
          onChange={(e) => setLabel({ ...label, description: e.target.value })}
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
                "addedLabels",
                JSON.stringify([
                  ...addedLabels,
                  {
                    ...label,
                    value: label.title.toLowerCase().split(" ").join("_"),
                  },
                ])
              );
              setAddedLabels((prev) => [
                ...prev,
                {
                  ...label,
                  value: label.title.toLowerCase().split(" ").join("_"),
                },
              ]);
            }}
          >
            <Button className="bg-[#4547cf] hover:bg-[#3a3cb5] text-white font-bold text-base px-3 py-3 rounded-[8px] min-w-[140px] cursor-pointer">
              Create Label
            </Button>
          </DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

const LabelStep = () => {
  const { props, changeProps } = useClassificationContext();
  const [addedLabels, setAddedLabels] = useState<
    { title: string; description: string; value: string }[]
  >(
    typeof window !== "undefined" && localStorage.getItem("addedLabels")
      ? JSON.parse(
          (typeof window !== "undefined" &&
            localStorage.getItem("addedLabels")) ||
            "[]"
        )
      : []
  );
  return (
    <StepLayout
      title="Define labels"
      description="Select and define labels for Classification."
      activeStep={2}
    >
      <div className="p-6 rounded-[20px] border border-[#CFCFCF] flex flex-col gap-4 max-h-[400px] overflow-y-scroll">
        {[...labels, ...addedLabels].map((label, idx) => (
          <div className="flex items-start gap-3" key={idx}>
            <Checkbox
              id={label.value}
              defaultChecked={props.labels.includes(label.value)}
              onCheckedChange={(checked) =>
                changeProps(
                  "labels",
                  checked
                    ? [...props.labels, label.value]
                    : props.labels.filter((l) => l !== label.value)
                )
              }
              checked={props.labels.includes(label.value)}
            />
            <div className="grid gap-2">
              <Label htmlFor={label.value}>{label.title}</Label>
              <p className="text-muted-foreground text-sm">
                {label.description}
              </p>
            </div>
          </div>
        ))}
        <CreateLabelDialog
          addedLabels={addedLabels}
          setAddedLabels={setAddedLabels}
        />
      </div>
    </StepLayout>
  );
};

export default LabelStep;
