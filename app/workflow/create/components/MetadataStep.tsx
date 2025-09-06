import StepLayout from "@/components/StepLayout";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useWorkflowContext } from "../context";
import { useState } from "react";
import { ClassificationContextType } from "@/app/classification/create/context/ClassificationContext";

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
    label: "iManage / DB1",
    value: "imanage_db1",
  },
  {
    label: "iManage / DB2",
    value: "imanage_db2",
  },
  {
    label: "Azure",
    value: "azure",
  },
  {
    label: "Purview (MIP Labels / DLP)",
    value: "purview_mip_labels_dlp",
  },
  {
    label: "Intapp Walls (policy inputs)",
    value: "intapp_walls_policy_inputs",
  },
  {
    label: "SharePoint",
    value: "sharepoint",
  },
  {
    label: "OneDrive",
    value: "onedrive",
  },
];

const MetadataStep = () => {
  const { props, changeProps } = useWorkflowContext();
  const [classifications] = useState<
    (ClassificationContextType["props"] & { id: number })[]
  >(
    typeof window !== "undefined" && localStorage.getItem("classifications")
      ? JSON.parse(
          (typeof window !== "undefined" &&
            localStorage.getItem("classifications")) ||
            "[]"
        )
      : [
          {
            id: 1,
            name: "MS Copilot Enablement ",
          },
        ]
  );
  return (
    <StepLayout
      title="New Workflow"
      description="Let’s configure your Dark Data Clean Up Workflow."
      activeStep={1}
    >
      <div className="p-6 rounded-[20px] border border-[#CFCFCF] flex flex-col gap-4">
        <Select
          defaultValue={"dark_data_cleanup"}
          value={props.type || undefined}
          onValueChange={(value) => changeProps("type", value)}
        >
          <SelectTrigger className="w-full" label="Type">
            <SelectValue placeholder="Select a category" />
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
          placeholder="Name your workflow"
          label="Name"
          value={props.name}
          onChange={(e) => changeProps("name", e.target.value)}
        />
        <Select
          defaultValue={`${classifications[0].id}`}
          value={props.dataSource || undefined}
          onValueChange={(value) => changeProps("dataSource", value)}
        >
          <SelectTrigger className="w-full" label="Classified Data Source">
            <SelectValue placeholder="Select a Data Source" />
          </SelectTrigger>
          <SelectContent>
            {classifications.map((classification) => (
              <SelectItem
                key={classification.id}
                value={`${classification.id}`}
              >
                {classification.name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <Select
          defaultValue={"imanage_db1"}
          value={props.toolSets || undefined}
          onValueChange={(value) => changeProps("toolSets", value)}
        >
          <SelectTrigger className="w-full" label="Tools">
            <SelectValue placeholder="Select a tool" />
          </SelectTrigger>
          <SelectContent>
            {sources.map((source) => (
              <SelectItem key={source.value} value={source.value}>
                {source.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
    </StepLayout>
  );
};

export default MetadataStep;
