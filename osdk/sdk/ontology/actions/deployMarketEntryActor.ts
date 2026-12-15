import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace deployMarketEntryActor {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    actorName: {
      displayName: 'ActorName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    compiledTarget: {
      displayName: 'CompiledTarget';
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
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    entryPoint: {
      displayName: 'EntryPoint';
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
    interruptBefore: {
      displayName: 'InterruptBefore';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    isActive: {
      displayName: 'IsActive';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    lastDeployedAt: {
      displayName: 'LastDeployedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
   * Compile and deploy the market-entry compliance actor via shadow-cljs to the Cloudflare Worker runtime.
   */
  export interface Params {
    readonly actorName: ActionParam.PrimitiveType<'string'>;

    readonly compiledTarget: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly entryPoint: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly interruptBefore?: ActionParam.PrimitiveType<'string'> | null;

    readonly isActive?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly lastDeployedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Compile and deploy the market-entry compliance actor via shadow-cljs to the Cloudflare Worker runtime.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: deployMarketEntryActor.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<deployMarketEntryActor.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Compile and deploy the market-entry compliance actor via shadow-cljs to the Cloudflare Worker runtime.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} actorName
 * @param {ActionParam.PrimitiveType<"string">} compiledTarget
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} entryPoint
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [interruptBefore]
 * @param {ActionParam.PrimitiveType<"boolean">} [isActive]
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastDeployedAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface deployMarketEntryActor extends ActionDefinition<deployMarketEntryActor.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'deployMarketEntryActor';
    description: 'Compile and deploy the market-entry compliance actor via shadow-cljs to the Cloudflare Worker runtime.';
    displayName: 'Deploy Market-Entry Actor';
    modifiedEntities: {
      MarketEntryActor: {
        created: true;
        modified: false;
      };
    };
    parameters: deployMarketEntryActor.ParamsDefinition;
    rid: 'ri.action.deploy-market-entry-actor';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'deploy-market-entry-actor';

    signatures: deployMarketEntryActor.Signatures;
  };
  apiName: 'deployMarketEntryActor';
  type: 'action';
  unsanitizedApiName: 'deploy-market-entry-actor';
  osdkMetadata: typeof $osdkMetadata;
}

export const deployMarketEntryActor: deployMarketEntryActor = {
  apiName: 'deployMarketEntryActor',
  type: 'action',
  unsanitizedApiName: 'deploy-market-entry-actor',
  osdkMetadata: $osdkMetadata,
};
