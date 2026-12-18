import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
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

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objProcessModel = defineObject({
  apiName: "ProcessModel",
  displayName: "Process Model",
  pluralDisplayName: "Process Models",
  description: "A BPMN 2.0 process definition parsed from JSON or XML format.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    processId: str(),
    processName: str(),
    sourceFormat: str(),
    version: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objActivityDefinition = defineObject({
  apiName: "ActivityDefinition",
  displayName: "Activity Definition",
  pluralDisplayName: "Activity Definitions",
  description: "A BPMN activity element (task, event, gateway) within a process model.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    activityId: str(),
    activityType: str(),
    isExecutable: bool(),
    executionWeight: dbl(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCapabilityDefinition = defineObject({
  apiName: "CapabilityDefinition",
  displayName: "Capability Definition",
  pluralDisplayName: "Capability Definitions",
  description: "A DoDAF v2 DM2 capability that maps to engine functionality.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    capabilityId: str(),
    capabilityName: str(),
    capabilityCategory: str(),
    isOperational: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objProcessInstance = defineObject({
  apiName: "ProcessInstance",
  displayName: "Process Instance",
  pluralDisplayName: "Process Instances",
  description: "A runtime execution instance of a process model.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    instanceId: str(),
    status: str(),
    startedAt: ts(),
    completedAt: ts(),
    elapsedDurationMs: int(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objEngineContext = defineObject({
  apiName: "EngineContext",
  displayName: "Engine Context",
  pluralDisplayName: "Engine Contexts",
  description: "Execution context holding state, variables, and configuration for a process run.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    contextId: str(),
    variableCount: int(),
    isAsync: bool(),
    memoryUsageBytes: int(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRepositoryEntry = defineObject({
  apiName: "RepositoryEntry",
  displayName: "Repository Entry",
  pluralDisplayName: "Repository Entrys",
  description: "A persisted process model or instance stored in the repository layer.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    entryKey: str(),
    storageBackend: str(),
    sizeBytes: int(),
    isLocked: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkProcessContainsActivity = defineLink({
  apiName: "processContainsActivity",
  one: {
    object: objProcessModel,
    metadata: {
      apiName: "activities",
      displayName: "activities",
      pluralDisplayName: "activities",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objActivityDefinition,
    metadata: {
      apiName: "parentProcess",
      displayName: "parentProcess",
      pluralDisplayName: "parentProcess",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkActivityImplementsCapability = defineLink({
  apiName: "activityImplementsCapability",
  one: {
    object: objActivityDefinition,
    metadata: {
      apiName: "capabilities",
      displayName: "capabilities",
      pluralDisplayName: "capabilities",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCapabilityDefinition,
    metadata: {
      apiName: "implementingActivity",
      displayName: "implementingActivity",
      pluralDisplayName: "implementingActivity",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkProcessInstanceRunsProcess = defineLink({
  apiName: "processInstanceRunsProcess",
  one: {
    object: objProcessInstance,
    metadata: {
      apiName: "instances",
      displayName: "instances",
      pluralDisplayName: "instances",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProcessModel,
    metadata: {
      apiName: "executedProcess",
      displayName: "executedProcess",
      pluralDisplayName: "executedProcess",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkProcessInstanceUsesContext = defineLink({
  apiName: "processInstanceUsesContext",
  one: {
    object: objProcessInstance,
    metadata: {
      apiName: "contexts",
      displayName: "contexts",
      pluralDisplayName: "contexts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objEngineContext,
    metadata: {
      apiName: "boundInstance",
      displayName: "boundInstance",
      pluralDisplayName: "boundInstance",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkRepositoryStoresProcess = defineLink({
  apiName: "repositoryStoresProcess",
  one: {
    object: objRepositoryEntry,
    metadata: {
      apiName: "entries",
      displayName: "entries",
      pluralDisplayName: "entries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProcessModel,
    metadata: {
      apiName: "storedProcess",
      displayName: "storedProcess",
      pluralDisplayName: "storedProcess",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "bpmnEngineRustToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "bpmnEngineRustGovernedRecords",
      displayName: "bpmnEngineRustGovernedRecords",
      pluralDisplayName: "bpmnEngineRustGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProcessModel,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "bpmnEngineRustToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "bpmnEngineRustDomainItems",
      displayName: "bpmnEngineRustDomainItems",
      pluralDisplayName: "bpmnEngineRustDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProcessModel,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionParseProcessModel = defineCreateObjectAction({
  objectType: objProcessModel,
  apiName: "parse-process-model",
  displayName: "Parse Process Model",
  description: "Parse a BPMN 2.0 JSON or XML source into a ProcessModel object with automatic format detection.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    processId: reqStr(),
    processName: reqStr(),
    sourceFormat: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterActivity = defineCreateObjectAction({
  objectType: objActivityDefinition,
  apiName: "register-activity",
  displayName: "Register Activity",
  description: "Register a new activity definition (task, event, or gateway) within a process model.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    activityId: reqStr(),
    activityType: reqStr(),
    isExecutable: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionStartProcessInstance = defineCreateObjectAction({
  objectType: objProcessInstance,
  apiName: "start-process-instance",
  displayName: "Start Process Instance",
  description: "Create and start a new runtime execution instance from a parsed process model.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    instanceId: reqStr(),
    status: reqStr(),
    startedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSuspendProcessInstance = defineCreateObjectAction({
  objectType: objProcessInstance,
  apiName: "suspend-process-instance",
  displayName: "Suspend Process Instance",
  description: "Suspend a running process instance, preserving its engine context state.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    instanceId: reqStr(),
    status: reqStr(),
    startedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPersistRepositoryEntry = defineCreateObjectAction({
  objectType: objRepositoryEntry,
  apiName: "persist-repository-entry",
  displayName: "Persist Repository Entry",
  description: "Store a process model or instance into the repository backend (memory or future GraphQL).",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    entryKey: reqStr(),
    storageBackend: reqStr(),
    sizeBytes: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
