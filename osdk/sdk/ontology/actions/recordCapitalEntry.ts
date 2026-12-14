import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace recordCapitalEntry {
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
    entryType: {
      displayName: 'EntryType';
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
    receiptHash: {
      displayName: 'ReceiptHash';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    recordedAt: {
      displayName: 'RecordedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    roundEntityId: {
      displayName: 'RoundEntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    txHash: {
      displayName: 'TxHash';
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
    usdcAmount: {
      displayName: 'UsdcAmount';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Appends an immutable entry to the shared capital journal for a deposit, withdrawal, yield-distribution, or adjustment.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly entryType: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly receiptHash?: ActionParam.PrimitiveType<'string'> | null;

    readonly recordedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly roundEntityId: ActionParam.PrimitiveType<'string'>;

    readonly txHash?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly usdcAmount: ActionParam.PrimitiveType<'double'>;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Appends an immutable entry to the shared capital journal for a deposit, withdrawal, yield-distribution, or adjustment.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: recordCapitalEntry.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<recordCapitalEntry.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Appends an immutable entry to the shared capital journal for a deposit, withdrawal, yield-distribution, or adjustment.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} entryType
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [receiptHash]
 * @param {ActionParam.PrimitiveType<"timestamp">} [recordedAt]
 * @param {ActionParam.PrimitiveType<"string">} roundEntityId
 * @param {ActionParam.PrimitiveType<"string">} [txHash]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"double">} usdcAmount
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface recordCapitalEntry extends ActionDefinition<recordCapitalEntry.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'recordCapitalEntry';
    description: 'Appends an immutable entry to the shared capital journal for a deposit, withdrawal, yield-distribution, or adjustment.';
    displayName: 'Record Capital Entry';
    modifiedEntities: {
      CapitalJournalEntry: {
        created: true;
        modified: false;
      };
    };
    parameters: recordCapitalEntry.ParamsDefinition;
    rid: 'ri.action.record-capital-entry';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'record-capital-entry';

    signatures: recordCapitalEntry.Signatures;
  };
  apiName: 'recordCapitalEntry';
  type: 'action';
  unsanitizedApiName: 'record-capital-entry';
  osdkMetadata: typeof $osdkMetadata;
}

export const recordCapitalEntry: recordCapitalEntry = {
  apiName: 'recordCapitalEntry',
  type: 'action',
  unsanitizedApiName: 'record-capital-entry',
  osdkMetadata: $osdkMetadata,
};
