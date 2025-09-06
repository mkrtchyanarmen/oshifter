"use client";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { useUserContext } from "@/context/UserContext";
import { Badge } from "@/components/ui/badge";
import LabelIcon from "@/assets/icons/label.svg";
import AzureIcon from "@/assets/icons/azure.svg";
import IManageIcon from "@/assets/icons/imanage.svg";

export type ClassificationCardProps = {
  id: string | number;
  name: string;
  type: string;
  description: string;
  labels: string[];
  progress: number;
  totalFiles: number;
  classifiedFiles: number;
  needsReview: number;
  scanProgress: number;
  extractProgress: number;
  classifyProgress: number;
  hitlProgress: number;
  toolSets: string[];
  className?: string;
};

const baseCardClasses =
  "border border-[#cfcfcf] rounded-[12px] flex flex-col justify-between overflow-hidden";

function CardBody({
  name,
  type,
  description,
  labels,
  progress,
  totalFiles,
  classifiedFiles,
  needsReview,
  scanProgress,
  extractProgress,
  classifyProgress,
  hitlProgress,
  toolSets,
}: Omit<ClassificationCardProps, "id" | "className">) {
  const progressBars = [
    {
      label: "Scan",
      progress: scanProgress,
    },
    {
      label: "Extract",
      progress: extractProgress,
    },
    {
      label: "Classify",
      progress: classifyProgress,
    },
    {
      label: "HITL",
      progress: hitlProgress,
    },
  ];
  const fileInfos = [
    {
      label: "Total Files",
      value: totalFiles,
    },
    {
      label: "Classified",
      value: classifiedFiles,
    },
    {
      label: "Needs Review",
      value: needsReview,
    },
  ];
  return (
    <div className="h-full flex">
      <div className="min-h-full w-3 bg-[#4547CF]" />
      <div className="flex-grow p-6 flex flex-col gap-5">
        {/* Header */}
        <div className="w-full flex items-center justify-between">
          <h4 className="font-medium text-[18px]">{name}</h4>
          <div className="flex items-center gap-2">
            {progressBars.map((bar, idx) => (
              <Badge
                variant="outline"
                className="border-[#E6E6FF] w-[100px] rounded-full relative"
                key={idx}
              >
                <div
                  className="h-full absolute left-0 top-0 bg-[#E6E6FF] z-10"
                  style={{ width: `${bar.progress}%` }}
                />
                <p className="text-sm font-normal z-30">{bar.label}</p>
              </Badge>
            ))}
          </div>
        </div>
        {/* Content */}
        <div className="flex items-center gap-2 text-sm">
          Type
          <Badge
            variant="outline"
            className="border-[#E6E6FF] bg-[#E6E6FF] rounded-full relative"
          >
            <p className="text-sm font-normal z-30">{type}</p>
          </Badge>
        </div>
        {/* Description */}
        <p className="text-sm font-normal text-[#525252]">{description}</p>
        {/* Labels */}
        <div className="flex gap-4">
          {labels.map((label, idx) => (
            <div className="flex items-center gap-1" key={idx}>
              <LabelIcon className="w-4 h-4" />
              <p className="text-sm font-normal z-30">{label}</p>
            </div>
          ))}
        </div>
        <div className="flex justify-between items-center">
          {/* Progress */}
          <div className="flex items-center gap-6">
            <div>
              <p className="text-[12px] text-[#525252]">Progress</p>
              <p className="text-base font-semibold">{progress}%</p>
            </div>
            <div className="h-[calc(100%-10px)] w-px bg-[#cfcfcf]"></div>
            {fileInfos.map((info, idx) => (
              <div key={idx}>
                <p className="text-[12px] text-[#525252]">{info.label}</p>
                <p className="text-base font-medium">
                  {parseInt(`${info.value}`).toLocaleString()}
                </p>
              </div>
            ))}
          </div>
          <div className="flex gap-2 items-center">
            <p className="text-[12px]">Toolsets</p>
            {toolSets?.map((tool, idx) =>
              tool === "azure" ? (
                <AzureIcon className="size-5" key={idx} />
              ) : (
                <IManageIcon className="size-5" key={idx} />
              )
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

const ClassificationCard = ({
  id,
  className,
  ...props
}: ClassificationCardProps) => {
  const { user } = useUserContext();
  const content = <CardBody {...props} />;
  const isClickable = user.role === "ig";

  if (isClickable) {
    return (
      <Link
        href={`/classification/${id}`}
        className={cn(
          baseCardClasses,
          "transition-colors hover:bg-white hover:shadow-sm focus:outline-none focus:ring-2 focus:ring-[#4547cf]",
          className
        )}
      >
        {content}
      </Link>
    );
  }

  return <div className={cn(baseCardClasses, className)}>{content}</div>;
};

export default ClassificationCard;
