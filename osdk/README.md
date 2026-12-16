<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# com-junkawasaki/bpmn-engine-ts — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.com-junkawasaki-bpmn-engine-ts-v1`
- **Display Name**: BPMN Engine Rust Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `bpmnEngineRustToRepositoryAnchor` -> `gov.RepositoryAnchor`, `bpmnEngineRustToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 1 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `ProcessModel` (PK: `entityId`) — A BPMN 2.0 process definition parsed from JSON or XML format.
- `ActivityDefinition` (PK: `entityId`) — A BPMN activity element (task, event, gateway) within a process model.
- `CapabilityDefinition` (PK: `entityId`) — A DoDAF v2 DM2 capability that maps to engine functionality.
- `ProcessInstance` (PK: `entityId`) — A runtime execution instance of a process model.
- `EngineContext` (PK: `entityId`) — Execution context holding state, variables, and configuration for a process run.
- `RepositoryEntry` (PK: `entityId`) — A persisted process model or instance stored in the repository layer.
