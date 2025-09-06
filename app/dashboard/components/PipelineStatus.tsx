"use client";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Activity } from "lucide-react";

interface PipelineStatusProps {
  crawled: number;
  classified: number;
  hitl: number;
  filed: number;
  deleted: number;
  quarantined: number;
}

export function PipelineStatus({
  crawled,
  classified,
  hitl,
  filed,
  deleted,
  quarantined,
}: PipelineStatusProps) {
  const total = crawled;
  const processed = classified + hitl + filed + deleted + quarantined;

  const getPercentage = (value: number) => {
    return total > 0 ? (value / total) * 100 : 0;
  };

  const stages = [
    { label: "Crawled", value: crawled, color: "bg-blue-500" },
    { label: "Classified", value: classified, color: "bg-green-500" },
    { label: "HITL Review", value: hitl, color: "bg-yellow-500" },
    { label: "Filed", value: filed, color: "bg-purple-500" },
    { label: "Deleted", value: deleted, color: "bg-red-500" },
    { label: "Quarantined", value: quarantined, color: "bg-orange-500" },
  ];

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Activity className="h-5 w-5" />
          Processing Pipeline
        </CardTitle>
        <CardDescription>
          Document processing status across all workflows
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-2">
          <div className="flex justify-between text-sm">
            <span>Overall Progress</span>
            <span>
              {processed.toLocaleString()} / {total.toLocaleString()}
            </span>
          </div>
          <Progress value={getPercentage(processed)} className="h-2" />
        </div>

        <div className="grid grid-cols-2 gap-4">
          {stages.map((stage) => (
            <div
              key={stage.label}
              className="flex items-center justify-between"
            >
              <div className="flex items-center gap-2">
                <div className={`w-3 h-3 rounded-full ${stage.color}`} />
                <span className="text-sm font-medium">{stage.label}</span>
              </div>
              <Badge variant="outline">{stage.value.toLocaleString()}</Badge>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
