import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace settleManagementFee {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    billingPeriodEnd: {
      displayName: 'BillingPeriodEnd';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    billingPeriodStart: {
      displayName: 'BillingPeriodStart';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    currencyCode: {
      displayName: 'CurrencyCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    feeAmount: {
      displayName: 'FeeAmount';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isPaid: {
      displayName: 'IsPaid';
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
   * Marks a management fee as paid and records the settlement timestamp.
   */
  export interface Params {
    readonly billingPeriodEnd?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly billingPeriodStart: ActionParam.PrimitiveType<'timestamp'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly currencyCode: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly feeAmount: ActionParam.PrimitiveType<'double'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isPaid?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Marks a management fee as paid and records the settlement timestamp.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: settleManagementFee.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<settleManagementFee.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Marks a management fee as paid and records the settlement timestamp.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} [billingPeriodEnd]
 * @param {ActionParam.PrimitiveType<"timestamp">} billingPeriodStart
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} currencyCode
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"double">} feeAmount
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isPaid]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface settleManagementFee extends ActionDefinition<settleManagementFee.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'settleManagementFee';
    description: 'Marks a management fee as paid and records the settlement timestamp.';
    displayName: 'Settle Management Fee';
    modifiedEntities: {
      ManagementFee: {
        created: true;
        modified: false;
      };
    };
    parameters: settleManagementFee.ParamsDefinition;
    rid: 'ri.action.settle-management-fee';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'settle-management-fee';

    signatures: settleManagementFee.Signatures;
  };
  apiName: 'settleManagementFee';
  type: 'action';
  unsanitizedApiName: 'settle-management-fee';
  osdkMetadata: typeof $osdkMetadata;
}

export const settleManagementFee: settleManagementFee = {
  apiName: 'settleManagementFee',
  type: 'action',
  unsanitizedApiName: 'settle-management-fee',
  osdkMetadata: $osdkMetadata,
};
