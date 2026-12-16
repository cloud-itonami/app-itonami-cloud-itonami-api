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

export const objLendingRound = defineObject({
  apiName: "LendingRound",
  displayName: "Lending Round",
  pluralDisplayName: "Lending Rounds",
  description: "A fixed-term USDC lending round registered by an organization with immutable terms and a verified wallet binding.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    roundId: str(),
    termsVersion: str(),
    targetAmountUsdc: dbl(),
    fixedTermDays: int(),
    registeredAt: ts(),
    isActive: bool(),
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

export const objVaultDeployment = defineObject({
  apiName: "VaultDeployment",
  displayName: "Vault Deployment",
  pluralDisplayName: "Vault Deployments",
  description: "An EVM contract deployment bound to a lending round, capturing the Safe address, chain, and deployment status.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    safeAddress: str(),
    chainId: int(),
    deploymentTxHash: str(),
    deployedAt: ts(),
    isConfirmed: bool(),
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

export const objCapitalJournalEntry = defineObject({
  apiName: "CapitalJournalEntry",
  displayName: "Capital Journal Entry",
  pluralDisplayName: "Capital Journal Entrys",
  description: "An immutable ledger entry in the shared capital journal recording USDC movements.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    entryType: str(),
    amountUsdc: dbl(),
    sourceWallet: str(),
    destinationWallet: str(),
    recordedAt: ts(),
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

export const objPaymentReceipt = defineObject({
  apiName: "PaymentReceipt",
  displayName: "Payment Receipt",
  pluralDisplayName: "Payment Receipts",
  description: "A verified payment receipt produced by the BotPaymentModule for a specific transaction.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    txHash: str(),
    amountUsdc: dbl(),
    verifiedAt: ts(),
    isVerified: bool(),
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

export const objOperatorSession = defineObject({
  apiName: "OperatorSession",
  displayName: "Operator Session",
  pluralDisplayName: "Operator Sessions",
  description: "An authenticated operator session establishing wallet authority and GitHub admin access for API operations.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    walletAddress: str(),
    githubLogin: str(),
    sessionStartedAt: ts(),
    sessionExpiresAt: ts(),
    hasAdminAccess: bool(),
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

export const objFundingLauncher = defineObject({
  apiName: "FundingLauncher",
  displayName: "Funding Launcher",
  pluralDisplayName: "Funding Launchers",
  description: "A BotFundingLauncher artifact that prepares and coordinates the deployment of a lending vault for a registered round.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    launcherId: str(),
    preparedAt: ts(),
    isReady: bool(),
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

export const linkVaultDeploymentHasCapitalEntry = defineLink({
  apiName: "vaultDeploymentHasCapitalEntry",
  one: {
    object: objVaultDeployment,
    metadata: {
      apiName: "capitalEntries",
      displayName: "capitalEntries",
      pluralDisplayName: "capitalEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCapitalJournalEntry,
    metadata: {
      apiName: "vaultDeployment",
      displayName: "vaultDeployment",
      pluralDisplayName: "vaultDeployment",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCapitalEntryHasPaymentReceipt = defineLink({
  apiName: "capitalEntryHasPaymentReceipt",
  one: {
    object: objCapitalJournalEntry,
    metadata: {
      apiName: "paymentReceipts",
      displayName: "paymentReceipts",
      pluralDisplayName: "paymentReceipts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPaymentReceipt,
    metadata: {
      apiName: "capitalEntry",
      displayName: "capitalEntry",
      pluralDisplayName: "capitalEntry",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkOperatorSessionManagesRound = defineLink({
  apiName: "operatorSessionManagesRound",
  one: {
    object: objOperatorSession,
    metadata: {
      apiName: "managedRounds",
      displayName: "managedRounds",
      pluralDisplayName: "managedRounds",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objLendingRound,
    metadata: {
      apiName: "operatorSession",
      displayName: "operatorSession",
      pluralDisplayName: "operatorSession",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkFundingLauncherTargetsRound = defineLink({
  apiName: "fundingLauncherTargetsRound",
  one: {
    object: objFundingLauncher,
    metadata: {
      apiName: "targetRounds",
      displayName: "targetRounds",
      pluralDisplayName: "targetRounds",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objLendingRound,
    metadata: {
      apiName: "fundingLaunchers",
      displayName: "fundingLaunchers",
      pluralDisplayName: "fundingLaunchers",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "itonamiUsdcLendingToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "itonamiUsdcLendingGovernedRecords",
      displayName: "itonamiUsdcLendingGovernedRecords",
      pluralDisplayName: "itonamiUsdcLendingGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objLendingRound,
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
  apiName: "itonamiUsdcLendingToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "itonamiUsdcLendingDomainItems",
      displayName: "itonamiUsdcLendingDomainItems",
      pluralDisplayName: "itonamiUsdcLendingDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objLendingRound,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionRegisterLendingRound = defineCreateObjectAction({
  objectType: objLendingRound,
  apiName: "register-lending-round",
  displayName: "Register Lending Round",
  description: "Registers a new fixed-term USDC lending round with immutable terms and binds it to the operator's verified wallet.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    roundId: reqStr(),
    termsVersion: reqStr(),
    targetAmountUsdc: reqDbl(),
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
  description: "Confirms an EVM vault deployment on-chain and marks the deployment as verified.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    safeAddress: reqStr(),
    chainId: reqInt(),
    deploymentTxHash: reqStr(),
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
  description: "Appends an immutable credit or debit entry to the shared capital journal.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    entryType: reqStr(),
    amountUsdc: reqDbl(),
    sourceWallet: reqStr(),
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
  description: "Verifies an exact payment receipt against on-chain transaction data and marks it as confirmed.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    txHash: reqStr(),
    amountUsdc: reqDbl(),
    verifiedAt: reqTs(),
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
  description: "Creates a new authenticated operator session after GitHub admin access and wallet verification.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    walletAddress: reqStr(),
    githubLogin: reqStr(),
    sessionStartedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPrepareFundingLauncher = defineCreateObjectAction({
  objectType: objFundingLauncher,
  apiName: "prepare-funding-launcher",
  displayName: "Prepare Funding Launcher",
  description: "Prepares a BotFundingLauncher artifact for a target lending round, computing the validation digest.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    launcherId: reqStr(),
    preparedAt: reqTs(),
    isReady: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
