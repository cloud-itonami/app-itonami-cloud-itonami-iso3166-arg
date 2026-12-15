import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace checkArEntity {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    collectedAt: {
      displayName: 'CollectedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
    evidenceIncomplete: {
      displayName: 'EvidenceIncomplete';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    evidenceType: {
      displayName: 'EvidenceType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    evidenceUrl: {
      displayName: 'EvidenceUrl';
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
    hasArEntity: {
      displayName: 'HasArEntity';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    requiresArEntity: {
      displayName: 'RequiresArEntity';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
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
   * Run the :ar-entity-missing HARD check, independently verifying :has-ar-entity? when :requires-ar-entity? is true.
   */
  export interface Params {
    readonly collectedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly evidenceIncomplete?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly evidenceType: ActionParam.PrimitiveType<'string'>;

    readonly evidenceUrl: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly hasArEntity: ActionParam.PrimitiveType<'boolean'>;

    readonly requiresArEntity?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Run the :ar-entity-missing HARD check, independently verifying :has-ar-entity? when :requires-ar-entity? is true.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: checkArEntity.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<checkArEntity.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Run the :ar-entity-missing HARD check, independently verifying :has-ar-entity? when :requires-ar-entity? is true.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} [collectedAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"boolean">} [evidenceIncomplete]
 * @param {ActionParam.PrimitiveType<"string">} evidenceType
 * @param {ActionParam.PrimitiveType<"string">} evidenceUrl
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} hasArEntity
 * @param {ActionParam.PrimitiveType<"boolean">} [requiresArEntity]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface checkArEntity extends ActionDefinition<checkArEntity.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'checkArEntity';
    description: 'Run the :ar-entity-missing HARD check, independently verifying :has-ar-entity? when :requires-ar-entity? is true.';
    displayName: 'Check AR Entity';
    modifiedEntities: {
      ComplianceEvidence: {
        created: true;
        modified: false;
      };
    };
    parameters: checkArEntity.ParamsDefinition;
    rid: 'ri.action.check-ar-entity';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'check-ar-entity';

    signatures: checkArEntity.Signatures;
  };
  apiName: 'checkArEntity';
  type: 'action';
  unsanitizedApiName: 'check-ar-entity';
  osdkMetadata: typeof $osdkMetadata;
}

export const checkArEntity: checkArEntity = {
  apiName: 'checkArEntity',
  type: 'action',
  unsanitizedApiName: 'check-ar-entity',
  osdkMetadata: $osdkMetadata,
};
