import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerSource {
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
    ingestionEnabled: {
      displayName: 'IngestionEnabled';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    journalEntryId: {
      displayName: 'JournalEntryId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    observationId: {
      displayName: 'ObservationId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    reliabilityScore: {
      displayName: 'ReliabilityScore';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    sourceId: {
      displayName: 'SourceId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    sourceName: {
      displayName: 'SourceName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    sourceUrl: {
      displayName: 'SourceUrl';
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
   * Adds a new public data source to the registry for observation ingestion.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly ingestionEnabled?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly journalEntryId?: ActionParam.PrimitiveType<'string'> | null;

    readonly observationId?: ActionParam.PrimitiveType<'string'> | null;

    readonly reliabilityScore: ActionParam.PrimitiveType<'double'>;

    readonly sourceId: ActionParam.PrimitiveType<'string'>;

    readonly sourceName: ActionParam.PrimitiveType<'string'>;

    readonly sourceUrl: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Adds a new public data source to the registry for observation ingestion.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerSource.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerSource.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Adds a new public data source to the registry for observation ingestion.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [ingestionEnabled]
 * @param {ActionParam.PrimitiveType<"string">} [journalEntryId]
 * @param {ActionParam.PrimitiveType<"string">} [observationId]
 * @param {ActionParam.PrimitiveType<"double">} reliabilityScore
 * @param {ActionParam.PrimitiveType<"string">} sourceId
 * @param {ActionParam.PrimitiveType<"string">} sourceName
 * @param {ActionParam.PrimitiveType<"string">} sourceUrl
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerSource extends ActionDefinition<registerSource.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerSource';
    description: 'Adds a new public data source to the registry for observation ingestion.';
    displayName: 'Register Source';
    modifiedEntities: {
      SourceRegistry: {
        created: true;
        modified: false;
      };
    };
    parameters: registerSource.ParamsDefinition;
    rid: 'ri.action.register-source';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-source';

    signatures: registerSource.Signatures;
  };
  apiName: 'registerSource';
  type: 'action';
  unsanitizedApiName: 'register-source';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerSource: registerSource = {
  apiName: 'registerSource',
  type: 'action',
  unsanitizedApiName: 'register-source',
  osdkMetadata: $osdkMetadata,
};
