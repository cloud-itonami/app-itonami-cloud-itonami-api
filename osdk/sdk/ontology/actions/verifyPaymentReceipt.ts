import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace verifyPaymentReceipt {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    journalEntryId: {
      displayName: 'JournalEntryId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    quoteId: {
      displayName: 'QuoteId';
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
    verificationStatus: {
      displayName: 'VerificationStatus';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    verifiedAmount: {
      displayName: 'VerifiedAmount';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    verifiedAt: {
      displayName: 'VerifiedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
  };

  /**
   * Performs exact receipt verification against the treasury payment module quote and sets the verification status.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly journalEntryId: ActionParam.PrimitiveType<'string'>;

    readonly quoteId: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly verificationStatus?: ActionParam.PrimitiveType<'string'> | null;

    readonly verifiedAmount: ActionParam.PrimitiveType<'double'>;

    readonly verifiedAt?: ActionParam.PrimitiveType<'timestamp'> | null;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Performs exact receipt verification against the treasury payment module quote and sets the verification status.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: verifyPaymentReceipt.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<verifyPaymentReceipt.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Performs exact receipt verification against the treasury payment module quote and sets the verification status.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} journalEntryId
 * @param {ActionParam.PrimitiveType<"string">} quoteId
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} [verificationStatus]
 * @param {ActionParam.PrimitiveType<"double">} verifiedAmount
 * @param {ActionParam.PrimitiveType<"timestamp">} [verifiedAt]
 */
export interface verifyPaymentReceipt extends ActionDefinition<verifyPaymentReceipt.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'verifyPaymentReceipt';
    description: 'Performs exact receipt verification against the treasury payment module quote and sets the verification status.';
    displayName: 'Verify Payment Receipt';
    modifiedEntities: {
      PaymentReceipt: {
        created: true;
        modified: false;
      };
    };
    parameters: verifyPaymentReceipt.ParamsDefinition;
    rid: 'ri.action.verify-payment-receipt';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'verify-payment-receipt';

    signatures: verifyPaymentReceipt.Signatures;
  };
  apiName: 'verifyPaymentReceipt';
  type: 'action';
  unsanitizedApiName: 'verify-payment-receipt';
  osdkMetadata: typeof $osdkMetadata;
}

export const verifyPaymentReceipt: verifyPaymentReceipt = {
  apiName: 'verifyPaymentReceipt',
  type: 'action',
  unsanitizedApiName: 'verify-payment-receipt',
  osdkMetadata: $osdkMetadata,
};
