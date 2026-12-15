import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace publishGrowthReport {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    derivedGrowthRate: {
      displayName: 'DerivedGrowthRate';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    forecastExclusionFlag: {
      displayName: 'ForecastExclusionFlag';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    publicationTimestamp: {
      displayName: 'PublicationTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    reportId: {
      displayName: 'ReportId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    reportTitle: {
      displayName: 'ReportTitle';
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
   * Derives and publishes a growth statistics report from linked series, with forecast exclusion enforced.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly derivedGrowthRate: ActionParam.PrimitiveType<'double'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly forecastExclusionFlag?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly publicationTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly reportId: ActionParam.PrimitiveType<'string'>;

    readonly reportTitle: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Derives and publishes a growth statistics report from linked series, with forecast exclusion enforced.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: publishGrowthReport.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<publishGrowthReport.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Derives and publishes a growth statistics report from linked series, with forecast exclusion enforced.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"double">} derivedGrowthRate
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"boolean">} [forecastExclusionFlag]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} publicationTimestamp
 * @param {ActionParam.PrimitiveType<"string">} reportId
 * @param {ActionParam.PrimitiveType<"string">} reportTitle
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface publishGrowthReport extends ActionDefinition<publishGrowthReport.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'publishGrowthReport';
    description: 'Derives and publishes a growth statistics report from linked series, with forecast exclusion enforced.';
    displayName: 'Publish Growth Report';
    modifiedEntities: {
      GrowthReport: {
        created: true;
        modified: false;
      };
    };
    parameters: publishGrowthReport.ParamsDefinition;
    rid: 'ri.action.publish-growth-report';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'publish-growth-report';

    signatures: publishGrowthReport.Signatures;
  };
  apiName: 'publishGrowthReport';
  type: 'action';
  unsanitizedApiName: 'publish-growth-report';
  osdkMetadata: typeof $osdkMetadata;
}

export const publishGrowthReport: publishGrowthReport = {
  apiName: 'publishGrowthReport',
  type: 'action',
  unsanitizedApiName: 'publish-growth-report',
  osdkMetadata: $osdkMetadata,
};
