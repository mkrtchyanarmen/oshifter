import StepLayout from "@/components/StepLayout";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useClassificationContext } from "../context";

export const categories = [
  {
    label: "Dark Data Cleanup",
    value: "dark_data_cleanup",
  },
  {
    label: "Matter Closure Sweep",
    value: "matter_closure_sweep",
  },
  {
    label: "Copilot Enablement",
    value: "copilot_enablement",
  },
  {
    label: "PII/PHI & Privilege Classification",
    value: "pii_phi_privilege_classification",
  },
  {
    label: "⁠Email & PST Intake Classification",
    value: "email_pst_intake_classification",
  },
];
const sources = [
  {
    label: "Azure Files",
    value: "azure_files",
  },
  {
    label: "OneDrive for Business",
    value: "one_drive_for_business",
  },
  {
    label: "Exchange Online",
    value: "exchange_online",
  },
];

const MetadataStep = () => {
  const { props, changeProps } = useClassificationContext();
  return (
    <StepLayout
      title="Select sources and name your classification project."
      description="Follow the steps. The AI Planner will propose an execution plan for your approval."
      activeStep={1}
    >
      <div className="p-6 rounded-[20px] border border-[#CFCFCF] flex flex-col gap-4">
        <Select
          defaultValue={"dark_data_cleanup"}
          value={props.category || undefined}
          onValueChange={(value) => changeProps("category", value)}
        >
          <SelectTrigger className="w-full" label="Classification category">
            <SelectValue placeholder="Select a fruit" />
          </SelectTrigger>
          <SelectContent>
            {categories.map((category) => (
              <SelectItem key={category.value} value={category.value}>
                {category.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <Input
          placeholder="Name your project"
          label="Name"
          value={props.name}
          onChange={(e) => changeProps("name", e.target.value)}
        />
        <div className="flex gap-3">
          <Select
            defaultValue="azure_files"
            value={props.source || undefined}
            onValueChange={(value) => changeProps("source", value)}
          >
            <SelectTrigger
              wrapperClassName="w-1/4"
              className="w-full"
              label="Source"
            >
              <SelectValue placeholder="Select a source" />
            </SelectTrigger>
            <SelectContent>
              {sources.map((source) => (
                <SelectItem key={source.value} value={source.value}>
                  {source.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Input
            placeholder="Select shares/folders to classify"
            label="Folder Path"
            value={props.folderPath}
            onChange={(e) => changeProps("folderPath", e.target.value)}
          />
        </div>
      </div>
    </StepLayout>
  );
};

export default MetadataStep;
