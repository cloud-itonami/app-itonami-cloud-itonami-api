export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-api" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-api-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.itonamiusdclending" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiApi" as const;
export const ONTOLOGY_DISPLAY_NAME = "Itonami USDC Lending Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governed ontology for the Itonami financial API covering USDC lending rounds, vault deployments, capital journal entries, payment receipts, and operator sessions." as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "confirmed" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "itonamiUsdcLendingToRepositoryAnchor",
    "fromObject": "LendingRound",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "itonamiUsdcLendingToCanonicalParent",
    "fromObject": "LendingRound",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 5 as const;
export const SDK_PACKAGE_NAME = "@itonami/itonami-usdc-lending-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "LendingRound": "entityId",
  "VaultDeployment": "entityId",
  "CapitalJournalEntry": "entityId",
  "PaymentReceipt": "entityId",
  "OperatorSession": "entityId",
  "FundingLauncher": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-lending-round": {
    "objectType": "LendingRound",
    "primaryKey": "entityId"
  },
  "confirm-vault-deployment": {
    "objectType": "VaultDeployment",
    "primaryKey": "entityId"
  },
  "record-capital-entry": {
    "objectType": "CapitalJournalEntry",
    "primaryKey": "entityId"
  },
  "verify-payment-receipt": {
    "objectType": "PaymentReceipt",
    "primaryKey": "entityId"
  },
  "establish-operator-session": {
    "objectType": "OperatorSession",
    "primaryKey": "entityId"
  },
  "prepare-funding-launcher": {
    "objectType": "FundingLauncher",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
