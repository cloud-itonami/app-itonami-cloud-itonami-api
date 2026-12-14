import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { CapitalJournalEntry } from './CapitalJournalEntry.js';
import type { VaultDeployment } from './VaultDeployment.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace LendingRound {
  export type PropertyKeys =
    | 'controllerAddress'
    | 'createdAt'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'governanceStatus'
    | 'orgSlug'
    | 'repoSlug'
    | 'roundDurationDays'
    | 'targetUsdcAmount'
    | 'termsVersion'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly deployment: $SingleLinkAccessor<VaultDeployment>;
    readonly journalEntries: CapitalJournalEntry.ObjectSet;
    readonly vaultDeployments: VaultDeployment.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'ControllerAddress'
     */
    readonly controllerAddress: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EntityId'
     */
    readonly entityId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'OrgSlug'
     */
    readonly orgSlug: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RepoSlug'
     */
    readonly repoSlug: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RoundDurationDays'
     */
    readonly roundDurationDays: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TargetUsdcAmount'
     */
    readonly targetUsdcAmount: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TermsVersion'
     */
    readonly termsVersion: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<LendingRound, LendingRound.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof LendingRound.Props = keyof LendingRound.Props,
  > = $Osdk.Instance<LendingRound, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof LendingRound.Props = keyof LendingRound.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface LendingRound extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'LendingRound';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: LendingRound.ObjectSet;
    props: LendingRound.Props;
    linksType: LendingRound.Links;
    strictProps: LendingRound.StrictProps;
    requiredProps: 'entityId';
    apiName: 'LendingRound';
    description: 'A fixed-term USDC lending round registered by an organization with immutable terms, controller binding, and deployment status.';
    displayName: 'Lending Round';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      deployment: $ObjectMetadata.Link<VaultDeployment, false>;
      journalEntries: $ObjectMetadata.Link<CapitalJournalEntry, true>;
      vaultDeployments: $ObjectMetadata.Link<VaultDeployment, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'ControllerAddress'
       */
      controllerAddress: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EntityId'
       */
      entityId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OrgSlug'
       */
      orgSlug: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RepoSlug'
       */
      repoSlug: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RoundDurationDays'
       */
      roundDurationDays: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TargetUsdcAmount'
       */
      targetUsdcAmount: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TermsVersion'
       */
      termsVersion: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.LendingRound';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const LendingRound = {
  type: 'object',
  apiName: 'LendingRound',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.LendingRound',
  },
} satisfies LendingRound & { internalDoNotUseMetadata: { rid: string } } as LendingRound;
