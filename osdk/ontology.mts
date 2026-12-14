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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-api under ADR-2608130100 and ADR-0093.",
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

export const objLendingRound = defineObject({
  apiName: "LendingRound",
  displayName: "Lending Round",
  pluralDisplayName: "Lending Rounds",
  description: "A fixed-term USDC lending round registered by an organization with immutable terms, controller binding, and deployment status.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    orgSlug: str(),
    repoSlug: str(),
    termsVersion: str(),
    roundDurationDays: int(),
    targetUsdcAmount: dbl(),
    controllerAddress: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCapitalJournalEntry = defineObject({
  apiName: "CapitalJournalEntry",
  displayName: "Capital Journal Entry",
  pluralDisplayName: "Capital Journal Entrys",
  description: "An immutable ledger entry in the shared capital journal tracking USDC movements, receipts, and balance changes.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    roundEntityId: str(),
    entryType: str(),
    usdcAmount: dbl(),
    txHash: str(),
    receiptHash: str(),
    recordedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objVaultDeployment = defineObject({
  apiName: "VaultDeployment",
  displayName: "Vault Deployment",
  pluralDisplayName: "Vault Deployments",
  description: "An on-chain vault deployment artifact binding a compiled contract implementation to a specific lending round.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    roundEntityId: str(),
    contractAddress: str(),
    compiledArtifactHash: str(),
    safeAddress: str(),
    deployerWallet: str(),
    deployedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objOperatorSession = defineObject({
  apiName: "OperatorSession",
  displayName: "Operator Session",
  pluralDisplayName: "Operator Sessions",
  description: "A verified operator session that authenticates a GitHub grant and establishes wallet-binding authority for transaction preparation.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    githubLogin: str(),
    repoAdminAccess: bool(),
    boundWalletAddress: str(),
    sessionStartedAt: ts(),
    sessionExpiresAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPaymentReceipt = defineObject({
  apiName: "PaymentReceipt",
  displayName: "Payment Receipt",
  pluralDisplayName: "Payment Receipts",
  description: "An exact receipt verification record produced by the treasury payment module for a confirmed USDC transaction.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    journalEntryId: str(),
    quoteId: str(),
    verifiedAmount: dbl(),
    verificationStatus: str(),
    verifiedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkRoundHasJournalEntries = defineLink({
  apiName: "roundHasJournalEntries",
  one: {
    object: objLendingRound,
    metadata: {
      apiName: "journalEntries",
      displayName: "journalEntries",
      pluralDisplayName: "journalEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCapitalJournalEntry,
    metadata: {
      apiName: "lendingRound",
      displayName: "lendingRound",
      pluralDisplayName: "lendingRound",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkRoundHasVaultDeployment = defineLink({
  apiName: "roundHasVaultDeployment",
  one: {
    object: objLendingRound,
    metadata: {
      apiName: "vaultDeployments",
      displayName: "vaultDeployments",
      pluralDisplayName: "vaultDeployments",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objVaultDeployment,
    metadata: {
      apiName: "lendingRound",
      displayName: "lendingRound",
      pluralDisplayName: "lendingRound",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkJournalEntryHasReceipt = defineLink({
  apiName: "journalEntryHasReceipt",
  one: {
    object: objCapitalJournalEntry,
    metadata: {
      apiName: "receipts",
      displayName: "receipts",
      pluralDisplayName: "receipts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPaymentReceipt,
    metadata: {
      apiName: "journalEntry",
      displayName: "journalEntry",
      pluralDisplayName: "journalEntry",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkOperatorSessionPreparedDeployment = defineLink({
  apiName: "operatorSessionPreparedDeployment",
  one: {
    object: objOperatorSession,
    metadata: {
      apiName: "preparedDeployments",
      displayName: "preparedDeployments",
      pluralDisplayName: "preparedDeployments",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objVaultDeployment,
    metadata: {
      apiName: "preparingSession",
      displayName: "preparingSession",
      pluralDisplayName: "preparingSession",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkVaultDeploymentBoundToRound = defineLink({
  apiName: "vaultDeploymentBoundToRound",
  one: {
    object: objVaultDeployment,
    metadata: {
      apiName: "boundRounds",
      displayName: "boundRounds",
      pluralDisplayName: "boundRounds",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objLendingRound,
    metadata: {
      apiName: "deployment",
      displayName: "deployment",
      pluralDisplayName: "deployment",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionRegisterLendingRound = defineCreateObjectAction({
  objectType: objLendingRound,
  apiName: "register-lending-round",
  displayName: "Register Lending Round",
  description: "Registers a new fixed-term USDC lending round with immutable terms, controller binding, and initial deployment status of pending.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    orgSlug: reqStr(),
    repoSlug: reqStr(),
    termsVersion: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionConfirmVaultDeployment = defineCreateObjectAction({
  objectType: objVaultDeployment,
  apiName: "confirm-vault-deployment",
  displayName: "Confirm Vault Deployment",
  description: "Marks a vault deployment as verified when the compiled implementation hash and contract address match the round's registered terms.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    roundEntityId: reqStr(),
    contractAddress: reqStr(),
    compiledArtifactHash: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordCapitalEntry = defineCreateObjectAction({
  objectType: objCapitalJournalEntry,
  apiName: "record-capital-entry",
  displayName: "Record Capital Entry",
  description: "Appends an immutable entry to the shared capital journal for a deposit, withdrawal, yield-distribution, or adjustment.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    roundEntityId: reqStr(),
    entryType: reqStr(),
    usdcAmount: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionVerifyPaymentReceipt = defineCreateObjectAction({
  objectType: objPaymentReceipt,
  apiName: "verify-payment-receipt",
  displayName: "Verify Payment Receipt",
  description: "Performs exact receipt verification against the treasury payment module quote and sets the verification status.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    journalEntryId: reqStr(),
    quoteId: reqStr(),
    verifiedAmount: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionEstablishOperatorSession = defineCreateObjectAction({
  objectType: objOperatorSession,
  apiName: "establish-operator-session",
  displayName: "Establish Operator Session",
  description: "Authenticates a GitHub grant, verifies repository admin access, and binds the operator's EVM wallet to the session.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    githubLogin: reqStr(),
    repoAdminAccess: reqBool(),
    boundWalletAddress: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
