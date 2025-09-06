"use client";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import metrics from "./metrics.json";
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts";
import {
  TrendingDown,
  DollarSign,
  HardDrive,
  Shield,
  Activity,
  FileText,
  AlertTriangle,
  CheckCircle,
  RefreshCw,
} from "lucide-react";
import { PipelineStatus } from "./components/PipelineStatus";

const mockMetrics = {
  freedStorageTB: 12.4,
  freedStorageUSD: 186000,
  complianceCoveragePct: 87.3,
  crawled: 45230,
  classified: 38940,
  hitl: 2150,
  filed: 35200,
  deleted: 8940,
  quarantined: 450,
  copilotSafe: 32100,
  copilotRestricted: 8200,
  copilotBlocked: 4930,
  autoAcceptedPct: 86.2,
  hitlPct: 13.8,
};

interface Metrics {
  pipeline: {
    crawledCount: number;
    classifiedCount: number;
    hitlCount: number;
    filedCount: number;
    deletedCount: number;
    errorCount: number;
  };
  roi: {
    freedStorageTB: number;
    freedStorageUSD: number;
    costSavingsUSD: number;
    complianceCoveragePct: number;
    riskReductionUSD: number;
  };
  timeSeries: {
    daily: Array<{
      date: string;
      processed: number;
      filed: number;
      deleted: number;
      storage_freed_gb: number;
    }>;
    weekly: Array<{
      week: string;
      date: string;
      compliance_coverage: number;
      risk_score: number;
    }>;
  };
  recentActivity: Array<{
    id: string;
    type: string;
    description: string;
    timestamp: string;
    details: string;
  }>;
  auditEntries: Array<{
    id: string;
    timestamp: string;
    actor: string;
    action: string;
    resource: string;
    details: string;
  }>;
}

const COLORS = ["#0891b2", "#10b981", "#f59e0b", "#ef4444", "#8b5cf6"];

export default function DashboardPage() {
  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount);
  };

  const formatNumber = (num: number) => {
    return new Intl.NumberFormat("en-US").format(num);
  };

  const getActivityIcon = (type: string) => {
    switch (type) {
      case "workflow_completed":
        return <CheckCircle className="w-4 h-4 text-secondary" />;
      case "policy_violation":
        return <AlertTriangle className="w-4 h-4 text-destructive" />;
      case "storage_freed":
        return <HardDrive className="w-4 h-4 text-primary" />;
      case "hitl_resolved":
        return <FileText className="w-4 h-4 text-orange-500" />;
      case "integration_sync":
        return <RefreshCw className="w-4 h-4 text-muted-foreground" />;
      default:
        return <Activity className="w-4 h-4 text-muted-foreground" />;
    }
  };

  if (!metrics) {
    return (
      <div className="flex items-center justify-center py-8">
        <div className="text-muted-foreground">Failed to load metrics</div>
      </div>
    );
  }

  const pipelineData = [
    { name: "Crawled", value: metrics.pipeline.crawledCount, color: COLORS[0] },
    {
      name: "Classified",
      value: metrics.pipeline.classifiedCount,
      color: COLORS[1],
    },
    { name: "Filed", value: metrics.pipeline.filedCount, color: COLORS[2] },
    { name: "HITL Queue", value: metrics.pipeline.hitlCount, color: COLORS[3] },
  ];

  return (
    <div className="space-y-8">
      <h1 className="text-3xl font-bold text-foreground">Dashboard</h1>

      {/* ROI Metrics */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Storage Freed</CardTitle>
            <HardDrive className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {metrics.roi.freedStorageTB} TB
            </div>
            <p className="text-xs text-muted-foreground">
              <span className="text-secondary">+12%</span> from last month
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Cost Savings</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {formatCurrency(metrics.roi.costSavingsUSD)}
            </div>
            <p className="text-xs text-muted-foreground">
              <span className="text-secondary">+8%</span> from last month
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Compliance Coverage
            </CardTitle>
            <Shield className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {metrics.roi.complianceCoveragePct.toFixed(1)}%
            </div>
            <p className="text-xs text-muted-foreground">
              <span className="text-secondary">+2.3%</span> from last month
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Risk Reduction
            </CardTitle>
            <TrendingDown className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {formatCurrency(metrics.roi.riskReductionUSD)}
            </div>
            <p className="text-xs text-muted-foreground">
              <span className="text-secondary">+15%</span> from last month
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Charts */}
      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Pipeline Overview</CardTitle>
            <CardDescription>
              Document processing pipeline status
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={pipelineData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, value }) =>
                    `${name}: ${formatNumber(value ?? 0)}`
                  }
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {pipelineData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip formatter={(value) => formatNumber(value as number)} />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Daily Processing Volume</CardTitle>
            <CardDescription>
              Documents processed over the last 30 days
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={metrics.timeSeries.daily.slice(-14)}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis
                  dataKey="date"
                  tickFormatter={(value) =>
                    new Date(value).toLocaleDateString()
                  }
                />
                <YAxis />
                <Tooltip
                  labelFormatter={(value) =>
                    new Date(value).toLocaleDateString()
                  }
                  formatter={(value) => formatNumber(value as number)}
                />
                <Bar dataKey="processed" fill={COLORS[0]} name="Processed" />
                <Bar dataKey="filed" fill={COLORS[1]} name="Filed" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Compliance Trend</CardTitle>
            <CardDescription>
              Compliance coverage over the last 12 weeks
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={metrics.timeSeries.weekly}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="week" />
                <YAxis domain={[0, 100]} />
                <Tooltip
                  formatter={(value) => `${(value as number).toFixed(1)}%`}
                />
                <Line
                  type="monotone"
                  dataKey="compliance_coverage"
                  stroke={COLORS[1]}
                  strokeWidth={2}
                  name="Coverage %"
                />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Storage Freed (Daily)</CardTitle>
            <CardDescription>
              Storage space recovered over the last 14 days
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={metrics.timeSeries.daily.slice(-14)}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis
                  dataKey="date"
                  tickFormatter={(value) =>
                    new Date(value).toLocaleDateString()
                  }
                />
                <YAxis />
                <Tooltip
                  labelFormatter={(value) =>
                    new Date(value).toLocaleDateString()
                  }
                  formatter={(value) => `${value} GB`}
                />
                <Bar
                  dataKey="storage_freed_gb"
                  fill={COLORS[2]}
                  name="Storage Freed (GB)"
                />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      <PipelineStatus
        crawled={mockMetrics.crawled}
        classified={mockMetrics.classified}
        hitl={mockMetrics.hitl}
        filed={mockMetrics.filed}
        deleted={mockMetrics.deleted}
        quarantined={mockMetrics.quarantined}
      />
    </div>
  );
}
