import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace enrichWithCorporateIntelligence {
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
    entityName: {
      displayName: 'EntityName';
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
    retrievedAt: {
      displayName: 'RetrievedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    riskIndicators: {
      displayName: 'RiskIndicators';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    sourceReliability: {
      displayName: 'SourceReliability';
      multiplicity: false;
      nullable: true;
      type: 'double';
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
   * Retrieves and attaches corporate intelligence data to an underwriting assessment.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly entityName: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly retrievedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly riskIndicators: ActionParam.PrimitiveType<'string'>;

    readonly sourceReliability?: ActionParam.PrimitiveType<'double'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Retrieves and attaches corporate intelligence data to an underwriting assessment.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: enrichWithCorporateIntelligence.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<enrichWithCorporateIntelligence.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Retrieves and attaches corporate intelligence data to an underwriting assessment.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} entityName
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} retrievedAt
 * @param {ActionParam.PrimitiveType<"string">} riskIndicators
 * @param {ActionParam.PrimitiveType<"double">} [sourceReliability]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface enrichWithCorporateIntelligence extends ActionDefinition<enrichWithCorporateIntelligence.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'enrichWithCorporateIntelligence';
    description: 'Retrieves and attaches corporate intelligence data to an underwriting assessment.';
    displayName: 'Enrich with Corporate Intelligence';
    modifiedEntities: {
      CorporateIntelligenceRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: enrichWithCorporateIntelligence.ParamsDefinition;
    rid: 'ri.action.enrich-with-corporate-intelligence';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'enrich-with-corporate-intelligence';

    signatures: enrichWithCorporateIntelligence.Signatures;
  };
  apiName: 'enrichWithCorporateIntelligence';
  type: 'action';
  unsanitizedApiName: 'enrich-with-corporate-intelligence';
  osdkMetadata: typeof $osdkMetadata;
}

export const enrichWithCorporateIntelligence: enrichWithCorporateIntelligence = {
  apiName: 'enrichWithCorporateIntelligence',
  type: 'action',
  unsanitizedApiName: 'enrich-with-corporate-intelligence',
  osdkMetadata: $osdkMetadata,
};
