"use client";
import { useState } from "react";
import ClassificationCard from "./components/ClassificationCard";
import ClassificationHeader from "./components/ClassificationHeader";
import { ClassificationContextType } from "./create/context/ClassificationContext";
import { categories } from "./create/components/MetadataStep";
import { labels } from "./create/components/LabelStep";

const categoryMap = categories.reduce((acc, category) => {
  acc[category.value] = category.label;
  return acc;
}, {} as Record<string, string>);

const labelsMap = labels.reduce((acc, label) => {
  acc[label.value] = label.title;
  return acc;
}, {} as Record<string, string>);

export default function Classification() {
  const [classifications] = useState<
    (ClassificationContextType["props"] & { id: number })[]
  >(
    typeof window !== "undefined" && localStorage.getItem("classifications")
      ? JSON.parse(
          (typeof window !== "undefined" &&
            localStorage.getItem("classifications")) ||
            "[]"
        )
      : []
  );
  const [addedLabels] = useState<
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

  const addedLabelsMap = addedLabels.reduce((acc, label) => {
    acc[label.value] = label.title;
    return acc;
  }, {} as Record<string, string>);

  return (
    <div className="space-y-8">
      <ClassificationHeader />
      <ClassificationCard
        id="1"
        name="MS Copilot Enablement"
        type="Copilot Enablement"
        description="Classify and prepare content for Microsoft Copilot with policy‑safe labels and controls."
        labels={["CopilotAccess ", "CopilotSafety"]}
        progress={100}
        totalFiles={12074}
        classifiedFiles={8902}
        needsReview={2405}
        scanProgress={90}
        extractProgress={90}
        classifyProgress={95}
        hitlProgress={10}
        toolSets={["azure", "iManage"]}
      />
      {classifications.map((classification, idx) => (
        <ClassificationCard
          key={idx}
          id={classification.id}
          name={classification.name}
          type={categoryMap[classification.category]}
          description={classification.description}
          labels={classification.labels.map(
            (label) => labelsMap[label] || addedLabelsMap[label]
          )}
          progress={80}
          totalFiles={12074}
          classifiedFiles={8902}
          needsReview={2405}
          scanProgress={90}
          extractProgress={90}
          classifyProgress={95}
          hitlProgress={10}
          toolSets={["azure", "iManage"]}
        />
      ))}
    </div>
  );
}
