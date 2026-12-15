import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerObservation {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    cellId: {
      displayName: 'CellId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    coverageHonestyFlag: {
      displayName: 'CoverageHonestyFlag';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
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
    measuredCapacity: {
      displayName: 'MeasuredCapacity';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    measurementTimestamp: {
      displayName: 'MeasurementTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    observationId: {
      displayName: 'ObservationId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    sourceUri: {
      displayName: 'SourceUri';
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
   * Creates a new capacity observation record from a registered public source, enforcing coverage-honesty validation.
   */
  export interface Params {
    readonly cellId?: ActionParam.PrimitiveType<'string'> | null;

    readonly coverageHonestyFlag: ActionParam.PrimitiveType<'boolean'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly measuredCapacity: ActionParam.PrimitiveType<'double'>;

    readonly measurementTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly observationId: ActionParam.PrimitiveType<'string'>;

    readonly sourceUri?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates a new capacity observation record from a registered public source, enforcing coverage-honesty validation.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerObservation.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerObservation.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates a new capacity observation record from a registered public source, enforcing coverage-honesty validation.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [cellId]
 * @param {ActionParam.PrimitiveType<"boolean">} coverageHonestyFlag
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"double">} measuredCapacity
 * @param {ActionParam.PrimitiveType<"timestamp">} measurementTimestamp
 * @param {ActionParam.PrimitiveType<"string">} observationId
 * @param {ActionParam.PrimitiveType<"string">} [sourceUri]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerObservation extends ActionDefinition<registerObservation.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerObservation';
    description: 'Creates a new capacity observation record from a registered public source, enforcing coverage-honesty validation.';
    displayName: 'Register Observation';
    modifiedEntities: {
      Observation: {
        created: true;
        modified: false;
      };
    };
    parameters: registerObservation.ParamsDefinition;
    rid: 'ri.action.register-observation';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-observation';

    signatures: registerObservation.Signatures;
  };
  apiName: 'registerObservation';
  type: 'action';
  unsanitizedApiName: 'register-observation';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerObservation: registerObservation = {
  apiName: 'registerObservation',
  type: 'action',
  unsanitizedApiName: 'register-observation',
  osdkMetadata: $osdkMetadata,
};
