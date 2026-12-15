export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-6512" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-651-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.nonlifeinsuranceunderwriting" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic6512" as const;
export const ONTOLOGY_DISPLAY_NAME = "Non-Life Insurance Underwriting & Claims" as const;
export const ONTOLOGY_SUMMARY = "Ontology for property/casualty underwriting, policy binding, and claim settlement governed by a Non-Life Insurance Governor actor." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/non-life-insurance-underwriting-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "PolicyApplication": "entityId",
  "UnderwritingAssessment": "entityId",
  "PolicyBinding": "entityId",
  "ClaimFiling": "entityId",
  "ClaimSettlement": "entityId",
  "CorporateIntelligenceRecord": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "submit-policy-application": {
    "objectType": "PolicyApplication",
    "primaryKey": "entityId"
  },
  "run-underwriting-assessment": {
    "objectType": "UnderwritingAssessment",
    "primaryKey": "entityId"
  },
  "approve-policy-binding": {
    "objectType": "PolicyBinding",
    "primaryKey": "entityId"
  },
  "file-claim": {
    "objectType": "ClaimFiling",
    "primaryKey": "entityId"
  },
  "settle-claim": {
    "objectType": "ClaimSettlement",
    "primaryKey": "entityId"
  },
  "enrich-with-corporate-intelligence": {
    "objectType": "CorporateIntelligenceRecord",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
