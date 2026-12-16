export const REPO_FULL_NAME = "com-junkawasaki/bpmn-engine-ts" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.com-junkawasaki-bpmn-engine-ts-v1" as const;
export const ONTOLOGY_NAMESPACE = "com.junkawasaki.bpmnenginerust" as const;
export const ONTOLOGY_API_NAME = "comJunkawasakiBpmnEngineTs" as const;
export const ONTOLOGY_DISPLAY_NAME = "BPMN Engine Rust Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for BPMN 2.0 process execution engine covering process models, activities, capabilities, and execution instances." as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "bpmnEngineRustToRepositoryAnchor",
    "fromObject": "ProcessModel",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "bpmnEngineRustToCanonicalParent",
    "fromObject": "ProcessModel",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 1 as const;
export const SDK_PACKAGE_NAME = "@itonami/bpmn-engine-rust-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "ProcessModel": "entityId",
  "ActivityDefinition": "entityId",
  "CapabilityDefinition": "entityId",
  "ProcessInstance": "entityId",
  "EngineContext": "entityId",
  "RepositoryEntry": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "parse-process-model": {
    "objectType": "ProcessModel",
    "primaryKey": "entityId"
  },
  "register-activity": {
    "objectType": "ActivityDefinition",
    "primaryKey": "entityId"
  },
  "start-process-instance": {
    "objectType": "ProcessInstance",
    "primaryKey": "entityId"
  },
  "suspend-process-instance": {
    "objectType": "ProcessInstance",
    "primaryKey": "entityId"
  },
  "persist-repository-entry": {
    "objectType": "RepositoryEntry",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
