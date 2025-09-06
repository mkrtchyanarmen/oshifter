import WorkFlowIcon from "@/assets/icons/workflow.svg";
import { ArrowUpIcon } from "lucide-react";
import { useWorkflowContext } from "../context";
const DescriptionStep = () => {
  const { props, changeProps } = useWorkflowContext();
  return (
    <div className="w-full flex flex-col items-center">
      <div className="flex flex-col items-center mb-12">
        <WorkFlowIcon className="w-14 h-14 text-[#4547CF] mb-6" />
        <h4 className="text-2xl font-bold whitespace-pre text-center">
          Describe what you want to do with data,{"\n"}so AI can built workflow
          plan.
        </h4>
      </div>
      <textarea
        placeholder="Describe classification"
        className="w-full h-40 p-4 border rounded-lg max-w-[612px] outline-8 outline-[#E6E6FF] border-[#676767] mb-12"
        value={props.description}
        onChange={(e) => changeProps("description", e.target.value)}
      />
      <button className="flex items-center justify-center gap-2 rounded-full bg-[#E6E6FF99] px-4 py-3 text-[#4547CF] text-[14px] text-sm font-medium cursor-pointer hover:bg-[#E6E6FF]">
        <ArrowUpIcon className="size-4" />
        Upload ontology
      </button>
    </div>
  );
};

export default DescriptionStep;
