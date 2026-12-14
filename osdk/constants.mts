export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-api" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-api-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.itonamiusdclending" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiApi" as const;
export const ONTOLOGY_DISPLAY_NAME = "Itonami USDC Lending Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for the Itonami service-binding financial API that governs USDC lending rounds, capital journals, and on-chain vault deployments for public org/repo businesses." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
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
  "CapitalJournalEntry": "entityId",
  "VaultDeployment": "entityId",
  "OperatorSession": "entityId",
  "PaymentReceipt": "entityId"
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
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
