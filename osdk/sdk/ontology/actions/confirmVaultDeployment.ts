import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace confirmVaultDeployment {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    compiledArtifactHash: {
      displayName: 'CompiledArtifactHash';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    contractAddress: {
      displayName: 'ContractAddress';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    deployedAt: {
      displayName: 'DeployedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    deployerWallet: {
      displayName: 'DeployerWallet';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    roundEntityId: {
      displayName: 'RoundEntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    safeAddress: {
      displayName: 'SafeAddress';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Marks a vault deployment as verified when the compiled implementation hash and contract address match the round's registered terms.
   */
  export interface Params {
    readonly compiledArtifactHash: ActionParam.PrimitiveType<'string'>;

    readonly contractAddress: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly deployedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly deployerWallet?: ActionParam.PrimitiveType<'string'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly roundEntityId: ActionParam.PrimitiveType<'string'>;

    readonly safeAddress?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Marks a vault deployment as verified when the compiled implementation hash and contract address match the round's registered terms.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: confirmVaultDeployment.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<confirmVaultDeployment.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Marks a vault deployment as verified when the compiled implementation hash and contract address match the round's registered terms.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} compiledArtifactHash
 * @param {ActionParam.PrimitiveType<"string">} contractAddress
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"timestamp">} [deployedAt]
 * @param {ActionParam.PrimitiveType<"string">} [deployerWallet]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} roundEntityId
 * @param {ActionParam.PrimitiveType<"string">} [safeAddress]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface confirmVaultDeployment extends ActionDefinition<confirmVaultDeployment.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'confirmVaultDeployment';
    description: "Marks a vault deployment as verified when the compiled implementation hash and contract address match the round's registered terms.";
    displayName: 'Confirm Vault Deployment';
    modifiedEntities: {
      VaultDeployment: {
        created: true;
        modified: false;
      };
    };
    parameters: confirmVaultDeployment.ParamsDefinition;
    rid: 'ri.action.confirm-vault-deployment';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'confirm-vault-deployment';

    signatures: confirmVaultDeployment.Signatures;
  };
  apiName: 'confirmVaultDeployment';
  type: 'action';
  unsanitizedApiName: 'confirm-vault-deployment';
  osdkMetadata: typeof $osdkMetadata;
}

export const confirmVaultDeployment: confirmVaultDeployment = {
  apiName: 'confirmVaultDeployment',
  type: 'action',
  unsanitizedApiName: 'confirm-vault-deployment',
  osdkMetadata: $osdkMetadata,
};
