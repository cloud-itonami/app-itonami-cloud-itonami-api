import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerLendingRound {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    controllerAddress: {
      displayName: 'ControllerAddress';
      multiplicity: false;
      nullable: true;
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
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    orgSlug: {
      displayName: 'OrgSlug';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    repoSlug: {
      displayName: 'RepoSlug';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    roundDurationDays: {
      displayName: 'RoundDurationDays';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    targetUsdcAmount: {
      displayName: 'TargetUsdcAmount';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    termsVersion: {
      displayName: 'TermsVersion';
      multiplicity: false;
      nullable: false;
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
   * Registers a new fixed-term USDC lending round with immutable terms, controller binding, and initial deployment status of pending.
   */
  export interface Params {
    readonly controllerAddress?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly orgSlug: ActionParam.PrimitiveType<'string'>;

    readonly repoSlug: ActionParam.PrimitiveType<'string'>;

    readonly roundDurationDays?: ActionParam.PrimitiveType<'integer'> | null;

    readonly targetUsdcAmount?: ActionParam.PrimitiveType<'double'> | null;

    readonly termsVersion: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Registers a new fixed-term USDC lending round with immutable terms, controller binding, and initial deployment status of pending.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerLendingRound.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerLendingRound.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Registers a new fixed-term USDC lending round with immutable terms, controller binding, and initial deployment status of pending.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [controllerAddress]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} orgSlug
 * @param {ActionParam.PrimitiveType<"string">} repoSlug
 * @param {ActionParam.PrimitiveType<"integer">} [roundDurationDays]
 * @param {ActionParam.PrimitiveType<"double">} [targetUsdcAmount]
 * @param {ActionParam.PrimitiveType<"string">} termsVersion
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerLendingRound extends ActionDefinition<registerLendingRound.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerLendingRound';
    description: 'Registers a new fixed-term USDC lending round with immutable terms, controller binding, and initial deployment status of pending.';
    displayName: 'Register Lending Round';
    modifiedEntities: {
      LendingRound: {
        created: true;
        modified: false;
      };
    };
    parameters: registerLendingRound.ParamsDefinition;
    rid: 'ri.action.register-lending-round';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-lending-round';

    signatures: registerLendingRound.Signatures;
  };
  apiName: 'registerLendingRound';
  type: 'action';
  unsanitizedApiName: 'register-lending-round';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerLendingRound: registerLendingRound = {
  apiName: 'registerLendingRound',
  type: 'action',
  unsanitizedApiName: 'register-lending-round',
  osdkMetadata: $osdkMetadata,
};
