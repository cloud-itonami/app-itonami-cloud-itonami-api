<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-cloud-itonami-api — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-api-v1`
- **Display Name**: Itonami USDC Lending Ontology
- **Verification State**: `confirmed`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `itonamiUsdcLendingToRepositoryAnchor` -> `gov.RepositoryAnchor`, `itonamiUsdcLendingToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 5 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `LendingRound` (PK: `entityId`) — A fixed-term USDC lending round registered by an organization with immutable terms and a verified wallet binding.
- `VaultDeployment` (PK: `entityId`) — An EVM contract deployment bound to a lending round, capturing the Safe address, chain, and deployment status.
- `CapitalJournalEntry` (PK: `entityId`) — An immutable ledger entry in the shared capital journal recording USDC movements.
- `PaymentReceipt` (PK: `entityId`) — A verified payment receipt produced by the BotPaymentModule for a specific transaction.
- `OperatorSession` (PK: `entityId`) — An authenticated operator session establishing wallet authority and GitHub admin access for API operations.
- `FundingLauncher` (PK: `entityId`) — A BotFundingLauncher artifact that prepares and coordinates the deployment of a lending vault for a registered round.
