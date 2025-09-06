import StepLayout from "@/components/StepLayout";

import React, { useState } from "react";
import { useWorkflowContext } from "../context";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Switch } from "@/components/ui/switch";

const policyGroups = {
  retention_disposition: "Retention & Disposition",
  legal_holds_preservation: "Legal Holds & Preservation",
  privacy_sensitive_data: "Privacy & Sensitive Data",
  matter_client_governance: "Matter & Client Governance",
  ai_copilot_governance: "AI & Copilot Governance",
  operational_controls: "Operational Controls",
};

export const policies: {
  title: string;
  description: string;
  group: keyof typeof policyGroups;
  id: string;
}[] = [
  // Retention & Disposition
  {
    title: "Firm Retention Schedule Enforcement",
    description:
      "Enforce firmwide retention rules (e.g., 7 years for closed matters)",
    group: "retention_disposition",
    id: "firm_retention_schedule_enforcement",
  },
  {
    title: "Client-Specific Retention Instructions",
    description:
      "Apply retention periods or destruction holds based on client engagement letters or OCGs.",
    group: "retention_disposition",
    id: "client_specific_retention_instructions",
  },
  {
    title: "Defensible Disposition",
    description:
      "Prevent deletion unless approved through IG HITL and logged for audit.",
    group: "retention_disposition",
    id: "defensible_disposition",
  },
  // Legal Holds & Preservation
  {
    title: "Active Litigation Holds",
    description:
      "Block deletion/movement of files subject to ongoing litigation or regulatory inquiry.",
    group: "legal_holds_preservation",
    id: "active_litigation_holds",
  },
  {
    title: "Regulatory Preservation",
    description:
      "Enforce SEC/FINRA/Bar association preservation rules on regulated communications/data.",
    group: "legal_holds_preservation",
    id: "regulatory_preservation",
  },
  {
    title: "Custodian Scoping",
    description:
      "Preserve data by custodian, matter, or practice group in response to hold notices.",
    group: "legal_holds_preservation",
    id: "custodian_scoping",
  },
  // Privacy & Sensitive Data
  {
    title: "PII/PHI Detection",
    description:
      "flag documents containing personal or health information (names, addresses, SSNs, HIPAA-sensitive data)",
    group: "privacy_sensitive_data",
    id: "pii_phi_detection",
  },
  {
    title: "Privilege & Work Product ",
    description:
      "Ensure attorney-client privileged material or attorney work product is quarantined, not exposed to Copilot.",
    group: "privacy_sensitive_data",
    id: "privilege_work_product",
  },
  {
    title: "Cross-Border Data Transfer Controls Scoping ",
    description:
      "Restrict export of documents flagged as containing EU/UK personal data.",
    group: "privacy_sensitive_data",
    id: "cross_border_data_transfer_controls_scoping",
  },
  // Matter & Client Governance
  {
    title: "Client–Matter Attribution",
    description:
      "Enforce filing of documents into correct matter workspaces (via iManage/NetDocs).",
    group: "matter_client_governance",
    id: "client_matter_attribution",
  },
  {
    title: "Ethical Wall Inheritance ",
    description:
      "Enforce access controls tied to matter walls, preventing cross-matter exposure.",
    group: "matter_client_governance",
    id: "ethical_wall_inheritance",
  },
  {
    title: "Orphaned Data Quarantine",
    description:
      "Isolate content not tied to a valid matter or custodian until reviewed.",
    group: "matter_client_governance",
    id: "orphaned_data_quarantine",
  },
  // AI & Copilot Governance
  {
    title: "Copilot Exposure Rules",
    description:
      "Flag/restrict data that can be surfaced to Microsoft Copilot or other LLMs.",
    group: "ai_copilot_governance",
    id: "copilot_exposure_rules",
  },
  {
    title: "Policy-Cleared Context Packs",
    description:
      "Only approved, tagged, and policy-compliant data made available to AI systems.",
    group: "ai_copilot_governance",
    id: "policy_cleared_context_packs",
  },
  {
    title: "Risk-Based Exclusions",
    description:
      "Restrict AI access to privileged, confidential, or retention-blocked items.",
    group: "ai_copilot_governance",
    id: "risk_based_exclusions",
  },
  // Operational Controls
  {
    title: "Deduplication & Cold Tiering",
    description:
      "Automatically deduplicate redundant copies and move non-active files to Azure Cool/Archive tiers.",
    group: "operational_controls",
    id: "deduplication_cold_tiering",
  },
  {
    title: "Chain of Custody Logging ",
    description:
      "Immutable logs for every policy action (retain, delete, move).",
    group: "operational_controls",
    id: "chain_of_custody_logging",
  },
  {
    title: "Reviewer SLAs",
    description:
      "Escalate items to IG or Attorneys if HITL queues exceed thresholds.",
    group: "operational_controls",
    id: "reviewer_slas",
  },
];

const PolicyStep = () => {
  const { props, changeProps } = useWorkflowContext();

  const policyByGroups = policies.reduce((acc, policy) => {
    if (!acc[policy.group]) {
      acc[policy.group] = [policy];
    } else {
      acc[policy.group].push(policy);
    }
    return acc;
  }, {} as Record<keyof typeof policyGroups, (typeof policies)[0][]>);

  return (
    <StepLayout
      title="Apply policies"
      description="Select which policies to enforce in this workflow"
      activeStep={2}
    >
      <div className="p-6 flex flex-col gap-4 max-h-[calc(100vh-168px)] overflow-y-scroll">
        <Accordion type="multiple">
          {Object.entries(policyGroups).map(([key, title]) => {
            return (
              <AccordionItem key={key} value={key}>
                <AccordionTrigger className="cursor-pointer">
                  <p className="text-sm font-medium ml-5">{title}</p>
                </AccordionTrigger>
                <AccordionContent className="flex flex-col gap-2">
                  {policyByGroups[key as keyof typeof policyByGroups].map(
                    (policy) => {
                      return (
                        <div
                          key={policy.id}
                          className="px-5 py-3 border border-[#CFCFCF] rounded-md flex items-center justify-between"
                        >
                          <div className="w-3/4 overflow-hidden">
                            <h6 className="text-base font-medium">
                              {policy.title}
                            </h6>
                            <p className="text-sm text-[#525252]">
                              {policy.description}
                            </p>
                          </div>
                          <Switch
                            defaultChecked={props.policies.includes(policy.id)}
                            onCheckedChange={(checked) => {
                              if (checked) {
                                changeProps("policies", [
                                  ...props.policies,
                                  policy.id,
                                ]);
                              } else {
                                changeProps(
                                  "policies",
                                  props.policies.filter((p) => p !== policy.id)
                                );
                              }
                            }}
                          />
                        </div>
                      );
                    }
                  )}
                </AccordionContent>
              </AccordionItem>
            );
          })}
        </Accordion>
      </div>
    </StepLayout>
  );
};

export default PolicyStep;
