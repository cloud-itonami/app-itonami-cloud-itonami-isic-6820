import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerManagedProperty {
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
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    floorAreaSquareMeters: {
      displayName: 'FloorAreaSquareMeters';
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
    isOccupied: {
      displayName: 'IsOccupied';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    propertyAddress: {
      displayName: 'PropertyAddress';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    propertyType: {
      displayName: 'PropertyType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    registrationDate: {
      displayName: 'RegistrationDate';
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
   * Registers a new property under management, linking it to a property owner and initiating fee billing.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly floorAreaSquareMeters: ActionParam.PrimitiveType<'double'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isOccupied?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly propertyAddress: ActionParam.PrimitiveType<'string'>;

    readonly propertyType: ActionParam.PrimitiveType<'string'>;

    readonly registrationDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Registers a new property under management, linking it to a property owner and initiating fee billing.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerManagedProperty.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerManagedProperty.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Registers a new property under management, linking it to a property owner and initiating fee billing.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"double">} floorAreaSquareMeters
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isOccupied]
 * @param {ActionParam.PrimitiveType<"string">} propertyAddress
 * @param {ActionParam.PrimitiveType<"string">} propertyType
 * @param {ActionParam.PrimitiveType<"timestamp">} [registrationDate]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerManagedProperty extends ActionDefinition<registerManagedProperty.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerManagedProperty';
    description: 'Registers a new property under management, linking it to a property owner and initiating fee billing.';
    displayName: 'Register Managed Property';
    modifiedEntities: {
      ManagedProperty: {
        created: true;
        modified: false;
      };
    };
    parameters: registerManagedProperty.ParamsDefinition;
    rid: 'ri.action.register-managed-property';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-managed-property';

    signatures: registerManagedProperty.Signatures;
  };
  apiName: 'registerManagedProperty';
  type: 'action';
  unsanitizedApiName: 'register-managed-property';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerManagedProperty: registerManagedProperty = {
  apiName: 'registerManagedProperty',
  type: 'action',
  unsanitizedApiName: 'register-managed-property',
  osdkMetadata: $osdkMetadata,
};
