import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { GrowthSeries } from './GrowthSeries.js';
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

export namespace GrowthReport {
  export type PropertyKeys =
    | 'aggregateGrowthRate'
    | 'canonicalTargetId'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'ontologyVerificationState'
    | 'publishedTimestamp'
    | 'reportDigest'
    | 'reportId'
    | 'reportTitle'
    | 'repositoryAnchorId'
    | 'seriesId'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly growthReport: $SingleLinkAccessor<GrowthSeries>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'AggregateGrowthRate'
     */
    readonly aggregateGrowthRate: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CanonicalTargetId'
     */
    readonly canonicalTargetId: $PropType['string'] | undefined;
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
     *   display name: 'OntologyVerificationState'
     */
    readonly ontologyVerificationState: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PublishedTimestamp'
     */
    readonly publishedTimestamp: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ReportDigest'
     */
    readonly reportDigest: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ReportId'
     */
    readonly reportId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ReportTitle'
     */
    readonly reportTitle: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RepositoryAnchorId'
     */
    readonly repositoryAnchorId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SeriesId'
     */
    readonly seriesId: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<GrowthReport, GrowthReport.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof GrowthReport.Props = keyof GrowthReport.Props,
  > = $Osdk.Instance<GrowthReport, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof GrowthReport.Props = keyof GrowthReport.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface GrowthReport extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'GrowthReport';
  primaryKeyApiName: 'reportId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: GrowthReport.ObjectSet;
    props: GrowthReport.Props;
    linksType: GrowthReport.Links;
    strictProps: GrowthReport.StrictProps;
    requiredProps: 'reportId';
    apiName: 'GrowthReport';
    description: 'A published report deriving transparent growth statistics from registered observations and series.';
    displayName: 'Growth Report';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      'gov.DomainGovernedArtifact': {};
    };
    inverseInterfaceMap: {
      'gov.DomainGovernedArtifact': {};
    };
    links: {
      growthReport: $ObjectMetadata.Link<GrowthSeries, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'reportId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AggregateGrowthRate'
       */
      aggregateGrowthRate: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CanonicalTargetId'
       */
      canonicalTargetId: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'OntologyVerificationState'
       */
      ontologyVerificationState: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PublishedTimestamp'
       */
      publishedTimestamp: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ReportDigest'
       */
      reportDigest: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ReportId'
       */
      reportId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ReportTitle'
       */
      reportTitle: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RepositoryAnchorId'
       */
      repositoryAnchorId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SeriesId'
       */
      seriesId: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.GrowthReport';
    status: 'ACTIVE';
    titleProperty: 'reportId';
    type: 'object';
    visibility: undefined;
  };
}

export const GrowthReport = {
  type: 'object',
  apiName: 'GrowthReport',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'reportId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.GrowthReport',
  },
} satisfies GrowthReport & { internalDoNotUseMetadata: { rid: string } } as GrowthReport;
