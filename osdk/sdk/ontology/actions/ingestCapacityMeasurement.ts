import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace ingestCapacityMeasurement {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    cellCapacity: {
      displayName: 'CellCapacity';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    cellId: {
      displayName: 'CellId';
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
    lastUpdateTimestamp: {
      displayName: 'LastUpdateTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    meshZone: {
      displayName: 'MeshZone';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    stateMachinePhase: {
      displayName: 'StateMachinePhase';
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
   * Updates a compute capacity cell with a new measurement value, respecting mesh placement and state machine constraints.
   */
  export interface Params {
    readonly cellCapacity: ActionParam.PrimitiveType<'double'>;

    readonly cellId: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly lastUpdateTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly meshZone: ActionParam.PrimitiveType<'string'>;

    readonly stateMachinePhase: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Updates a compute capacity cell with a new measurement value, respecting mesh placement and state machine constraints.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: ingestCapacityMeasurement.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<ingestCapacityMeasurement.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Updates a compute capacity cell with a new measurement value, respecting mesh placement and state machine constraints.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"double">} cellCapacity
 * @param {ActionParam.PrimitiveType<"string">} cellId
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastUpdateTimestamp]
 * @param {ActionParam.PrimitiveType<"string">} meshZone
 * @param {ActionParam.PrimitiveType<"string">} stateMachinePhase
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface ingestCapacityMeasurement extends ActionDefinition<ingestCapacityMeasurement.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'ingestCapacityMeasurement';
    description: 'Updates a compute capacity cell with a new measurement value, respecting mesh placement and state machine constraints.';
    displayName: 'Ingest Capacity Measurement';
    modifiedEntities: {
      ComputeCapacityCell: {
        created: true;
        modified: false;
      };
    };
    parameters: ingestCapacityMeasurement.ParamsDefinition;
    rid: 'ri.action.ingest-capacity-measurement';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'ingest-capacity-measurement';

    signatures: ingestCapacityMeasurement.Signatures;
  };
  apiName: 'ingestCapacityMeasurement';
  type: 'action';
  unsanitizedApiName: 'ingest-capacity-measurement';
  osdkMetadata: typeof $osdkMetadata;
}

export const ingestCapacityMeasurement: ingestCapacityMeasurement = {
  apiName: 'ingestCapacityMeasurement',
  type: 'action',
  unsanitizedApiName: 'ingest-capacity-measurement',
  osdkMetadata: $osdkMetadata,
};
