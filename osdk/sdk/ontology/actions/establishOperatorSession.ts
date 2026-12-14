import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace establishOperatorSession {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    boundWalletAddress: {
      displayName: 'BoundWalletAddress';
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
    githubLogin: {
      displayName: 'GithubLogin';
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
    repoAdminAccess: {
      displayName: 'RepoAdminAccess';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    sessionExpiresAt: {
      displayName: 'SessionExpiresAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    sessionStartedAt: {
      displayName: 'SessionStartedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
   * Authenticates a GitHub grant, verifies repository admin access, and binds the operator's EVM wallet to the session.
   */
  export interface Params {
    readonly boundWalletAddress: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly githubLogin: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly repoAdminAccess: ActionParam.PrimitiveType<'boolean'>;

    readonly sessionExpiresAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly sessionStartedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Authenticates a GitHub grant, verifies repository admin access, and binds the operator's EVM wallet to the session.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: establishOperatorSession.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<establishOperatorSession.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Authenticates a GitHub grant, verifies repository admin access, and binds the operator's EVM wallet to the session.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} boundWalletAddress
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} githubLogin
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} repoAdminAccess
 * @param {ActionParam.PrimitiveType<"timestamp">} [sessionExpiresAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} [sessionStartedAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface establishOperatorSession extends ActionDefinition<establishOperatorSession.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'establishOperatorSession';
    description: "Authenticates a GitHub grant, verifies repository admin access, and binds the operator's EVM wallet to the session.";
    displayName: 'Establish Operator Session';
    modifiedEntities: {
      OperatorSession: {
        created: true;
        modified: false;
      };
    };
    parameters: establishOperatorSession.ParamsDefinition;
    rid: 'ri.action.establish-operator-session';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'establish-operator-session';

    signatures: establishOperatorSession.Signatures;
  };
  apiName: 'establishOperatorSession';
  type: 'action';
  unsanitizedApiName: 'establish-operator-session';
  osdkMetadata: typeof $osdkMetadata;
}

export const establishOperatorSession: establishOperatorSession = {
  apiName: 'establishOperatorSession',
  type: 'action',
  unsanitizedApiName: 'establish-operator-session',
  osdkMetadata: $osdkMetadata,
};
