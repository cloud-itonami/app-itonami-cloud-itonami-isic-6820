import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace executeVendorContract {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    contractScope: {
      displayName: 'ContractScope';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    contractValue: {
      displayName: 'ContractValue';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    effectiveDate: {
      displayName: 'EffectiveDate';
      multiplicity: false;
      nullable: true;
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
    isActive: {
      displayName: 'IsActive';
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
    vendorName: {
      displayName: 'VendorName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Activates or executes a vendor/maintenance contract on behalf of the property owner.
   */
  export interface Params {
    readonly contractScope: ActionParam.PrimitiveType<'string'>;

    readonly contractValue: ActionParam.PrimitiveType<'double'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly effectiveDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isActive?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly vendorName: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Activates or executes a vendor/maintenance contract on behalf of the property owner.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: executeVendorContract.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<executeVendorContract.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Activates or executes a vendor/maintenance contract on behalf of the property owner.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} contractScope
 * @param {ActionParam.PrimitiveType<"double">} contractValue
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"timestamp">} [effectiveDate]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isActive]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} vendorName
 */
export interface executeVendorContract extends ActionDefinition<executeVendorContract.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'executeVendorContract';
    description: 'Activates or executes a vendor/maintenance contract on behalf of the property owner.';
    displayName: 'Execute Vendor Contract';
    modifiedEntities: {
      VendorContract: {
        created: true;
        modified: false;
      };
    };
    parameters: executeVendorContract.ParamsDefinition;
    rid: 'ri.action.execute-vendor-contract';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'execute-vendor-contract';

    signatures: executeVendorContract.Signatures;
  };
  apiName: 'executeVendorContract';
  type: 'action';
  unsanitizedApiName: 'execute-vendor-contract';
  osdkMetadata: typeof $osdkMetadata;
}

export const executeVendorContract: executeVendorContract = {
  apiName: 'executeVendorContract',
  type: 'action',
  unsanitizedApiName: 'execute-vendor-contract',
  osdkMetadata: $osdkMetadata,
};
