import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isic-6512 under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objPolicyApplication = defineObject({
  apiName: "PolicyApplication",
  displayName: "Policy Application",
  pluralDisplayName: "Policy Applications",
  description: "An incoming application for non-life insurance coverage under ISIC Rev.5 6512.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    applicantName: str(),
    coverageType: str(),
    sumInsured: dbl(),
    submittedAt: ts(),
    kycComplete: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objUnderwritingAssessment = defineObject({
  apiName: "UnderwritingAssessment",
  displayName: "Underwriting Assessment",
  pluralDisplayName: "Underwriting Assessments",
  description: "Risk assessment record produced by the Underwriter-LLM for a given policy application.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    riskScore: dbl(),
    premiumProposed: dbl(),
    assessmentNotes: str(),
    assessedAt: ts(),
    flaggedForReview: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPolicyBinding = defineObject({
  apiName: "PolicyBinding",
  displayName: "Policy Binding",
  pluralDisplayName: "Policy Bindings",
  description: "A bound non-life insurance policy issued after governor approval of an underwriting assessment.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    policyNumber: str(),
    effectiveDate: ts(),
    expiryDate: ts(),
    finalPremium: dbl(),
    boundAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objClaimFiling = defineObject({
  apiName: "ClaimFiling",
  displayName: "Claim Filing",
  pluralDisplayName: "Claim Filings",
  description: "A claim filed by a policyholder against a bound policy.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    claimAmount: dbl(),
    incidentDescription: str(),
    filedAt: ts(),
    documentationComplete: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objClaimSettlement = defineObject({
  apiName: "ClaimSettlement",
  displayName: "Claim Settlement",
  pluralDisplayName: "Claim Settlements",
  description: "Settlement decision record for a filed claim, governed by the Non-Life Insurance Governor.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    settledAmount: dbl(),
    settlementStatus: str(),
    governorRationale: str(),
    settledAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCorporateIntelligenceRecord = defineObject({
  apiName: "CorporateIntelligenceRecord",
  displayName: "Corporate Intelligence Record",
  pluralDisplayName: "Corporate Intelligence Records",
  description: "Corporate intelligence data used to enrich underwriting and claims decisions.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    entityName: str(),
    riskIndicators: str(),
    retrievedAt: ts(),
    sourceReliability: dbl(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkApplicationAssessment = defineLink({
  apiName: "applicationAssessment",
  one: {
    object: objPolicyApplication,
    metadata: {
      apiName: "assessmentRecords",
      displayName: "assessmentRecords",
      pluralDisplayName: "assessmentRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objUnderwritingAssessment,
    metadata: {
      apiName: "applicationRecord",
      displayName: "applicationRecord",
      pluralDisplayName: "applicationRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkAssessmentBinding = defineLink({
  apiName: "assessmentBinding",
  one: {
    object: objUnderwritingAssessment,
    metadata: {
      apiName: "bindingRecords",
      displayName: "bindingRecords",
      pluralDisplayName: "bindingRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPolicyBinding,
    metadata: {
      apiName: "assessmentRecord",
      displayName: "assessmentRecord",
      pluralDisplayName: "assessmentRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkBindingClaim = defineLink({
  apiName: "bindingClaim",
  one: {
    object: objPolicyBinding,
    metadata: {
      apiName: "claimRecords",
      displayName: "claimRecords",
      pluralDisplayName: "claimRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objClaimFiling,
    metadata: {
      apiName: "policyRecord",
      displayName: "policyRecord",
      pluralDisplayName: "policyRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkClaimSettlement = defineLink({
  apiName: "claimSettlement",
  one: {
    object: objClaimFiling,
    metadata: {
      apiName: "settlementRecords",
      displayName: "settlementRecords",
      pluralDisplayName: "settlementRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objClaimSettlement,
    metadata: {
      apiName: "claimRecord",
      displayName: "claimRecord",
      pluralDisplayName: "claimRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkIntelligenceAssessment = defineLink({
  apiName: "intelligenceAssessment",
  one: {
    object: objCorporateIntelligenceRecord,
    metadata: {
      apiName: "assessmentRecords",
      displayName: "assessmentRecords",
      pluralDisplayName: "assessmentRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objUnderwritingAssessment,
    metadata: {
      apiName: "intelligenceRecord",
      displayName: "intelligenceRecord",
      pluralDisplayName: "intelligenceRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionSubmitPolicyApplication = defineCreateObjectAction({
  objectType: objPolicyApplication,
  apiName: "submit-policy-application",
  displayName: "Submit Policy Application",
  description: "Creates a new policy application record for non-life coverage intake.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    applicantName: reqStr(),
    coverageType: reqStr(),
    sumInsured: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRunUnderwritingAssessment = defineCreateObjectAction({
  objectType: objUnderwritingAssessment,
  apiName: "run-underwriting-assessment",
  displayName: "Run Underwriting Assessment",
  description: "Triggers the Underwriter-LLM to produce a risk assessment for a policy application.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    riskScore: reqDbl(),
    premiumProposed: reqDbl(),
    assessmentNotes: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionApprovePolicyBinding = defineCreateObjectAction({
  objectType: objPolicyBinding,
  apiName: "approve-policy-binding",
  displayName: "Approve Policy Binding",
  description: "Non-Life Insurance Governor approves an underwriting assessment and issues a policy binding.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    policyNumber: reqStr(),
    effectiveDate: reqTs(),
    expiryDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFileClaim = defineCreateObjectAction({
  objectType: objClaimFiling,
  apiName: "file-claim",
  displayName: "File Claim",
  description: "Registers a new claim filing against an active policy binding.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    claimAmount: reqDbl(),
    incidentDescription: reqStr(),
    filedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSettleClaim = defineCreateObjectAction({
  objectType: objClaimSettlement,
  apiName: "settle-claim",
  displayName: "Settle Claim",
  description: "Non-Life Insurance Governor reviews and finalizes a claim settlement decision.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    settledAmount: reqDbl(),
    settlementStatus: reqStr(),
    governorRationale: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionEnrichWithCorporateIntelligence = defineCreateObjectAction({
  objectType: objCorporateIntelligenceRecord,
  apiName: "enrich-with-corporate-intelligence",
  displayName: "Enrich with Corporate Intelligence",
  description: "Retrieves and attaches corporate intelligence data to an underwriting assessment.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    entityName: reqStr(),
    riskIndicators: reqStr(),
    retrievedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
