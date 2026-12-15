import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isic-6820 under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objManagedProperty = defineObject({
  apiName: "ManagedProperty",
  displayName: "Managed Property",
  pluralDisplayName: "Managed Propertys",
  description: "A real-estate unit under management by the fee-services actor on behalf of an owner.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    propertyAddress: str(),
    floorAreaSquareMeters: dbl(),
    propertyType: str(),
    registrationDate: ts(),
    isOccupied: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objManagementFee = defineObject({
  apiName: "ManagementFee",
  displayName: "Management Fee",
  pluralDisplayName: "Management Fees",
  description: "A fee payment obligation or record for property-management services rendered.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    feeAmount: dbl(),
    currencyCode: str(),
    billingPeriodStart: ts(),
    billingPeriodEnd: ts(),
    isPaid: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objVendorContract = defineObject({
  apiName: "VendorContract",
  displayName: "Vendor Contract",
  pluralDisplayName: "Vendor Contracts",
  description: "A maintenance or service contract executed by the fee-services actor on behalf of a property owner.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    vendorName: str(),
    contractScope: str(),
    contractValue: dbl(),
    effectiveDate: ts(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPropertyOwner = defineObject({
  apiName: "PropertyOwner",
  displayName: "Property Owner",
  pluralDisplayName: "Property Owners",
  description: "The legal entity or individual who owns a managed property and delegates management to the fee-services actor.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    ownerName: str(),
    registrationNumber: str(),
    contactEmail: str(),
    delegationDate: ts(),
    isVerified: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMaintenanceEvent = defineObject({
  apiName: "MaintenanceEvent",
  displayName: "Maintenance Event",
  pluralDisplayName: "Maintenance Events",
  description: "A logged maintenance or repair event tied to a managed property and executed under a vendor contract.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    eventDescription: str(),
    costAmount: dbl(),
    eventDate: ts(),
    isCompleted: bool(),
    severityLevel: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernanceRecord = defineObject({
  apiName: "GovernanceRecord",
  displayName: "Governance Record",
  pluralDisplayName: "Governance Records",
  description: "An immutable audit-ledger entry recording a governance decision or state transition within the fee-services actor.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    decisionType: str(),
    decisionTimestamp: ts(),
    actorId: str(),
    rationale: str(),
    isFinalized: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkOwnedByOwner = defineLink({
  apiName: "ownedByOwner",
  one: {
    object: objManagedProperty,
    metadata: {
      apiName: "managedProperties",
      displayName: "managedProperties",
      pluralDisplayName: "managedProperties",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPropertyOwner,
    metadata: {
      apiName: "ownerRecord",
      displayName: "ownerRecord",
      pluralDisplayName: "ownerRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkFeeForProperty = defineLink({
  apiName: "feeForProperty",
  one: {
    object: objManagementFee,
    metadata: {
      apiName: "feeRecords",
      displayName: "feeRecords",
      pluralDisplayName: "feeRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objManagedProperty,
    metadata: {
      apiName: "propertyRecord",
      displayName: "propertyRecord",
      pluralDisplayName: "propertyRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkContractForProperty = defineLink({
  apiName: "contractForProperty",
  one: {
    object: objVendorContract,
    metadata: {
      apiName: "vendorContracts",
      displayName: "vendorContracts",
      pluralDisplayName: "vendorContracts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objManagedProperty,
    metadata: {
      apiName: "propertyRecordRef3",
      displayName: "propertyRecordRef3",
      pluralDisplayName: "propertyRecordRef3",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkEventUnderContract = defineLink({
  apiName: "eventUnderContract",
  one: {
    object: objMaintenanceEvent,
    metadata: {
      apiName: "maintenanceEvents",
      displayName: "maintenanceEvents",
      pluralDisplayName: "maintenanceEvents",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objVendorContract,
    metadata: {
      apiName: "vendorContract",
      displayName: "vendorContract",
      pluralDisplayName: "vendorContract",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkGovernanceForFee = defineLink({
  apiName: "governanceForFee",
  one: {
    object: objGovernanceRecord,
    metadata: {
      apiName: "governanceRecords",
      displayName: "governanceRecords",
      pluralDisplayName: "governanceRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objManagementFee,
    metadata: {
      apiName: "feeRecord",
      displayName: "feeRecord",
      pluralDisplayName: "feeRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionRegisterManagedProperty = defineCreateObjectAction({
  objectType: objManagedProperty,
  apiName: "register-managed-property",
  displayName: "Register Managed Property",
  description: "Registers a new property under management, linking it to a property owner and initiating fee billing.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    propertyAddress: reqStr(),
    floorAreaSquareMeters: reqDbl(),
    propertyType: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSettleManagementFee = defineCreateObjectAction({
  objectType: objManagementFee,
  apiName: "settle-management-fee",
  displayName: "Settle Management Fee",
  description: "Marks a management fee as paid and records the settlement timestamp.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    feeAmount: reqDbl(),
    currencyCode: reqStr(),
    billingPeriodStart: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionExecuteVendorContract = defineCreateObjectAction({
  objectType: objVendorContract,
  apiName: "execute-vendor-contract",
  displayName: "Execute Vendor Contract",
  description: "Activates or executes a vendor/maintenance contract on behalf of the property owner.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    vendorName: reqStr(),
    contractScope: reqStr(),
    contractValue: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionLogMaintenanceEvent = defineCreateObjectAction({
  objectType: objMaintenanceEvent,
  apiName: "log-maintenance-event",
  displayName: "Log Maintenance Event",
  description: "Records a maintenance or repair event against an active vendor contract.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    eventDescription: reqStr(),
    costAmount: reqDbl(),
    eventDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordGovernanceDecision = defineCreateObjectAction({
  objectType: objGovernanceRecord,
  apiName: "record-governance-decision",
  displayName: "Record Governance Decision",
  description: "Appends an immutable audit-ledger entry documenting a governance decision or state transition.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    decisionType: reqStr(),
    decisionTimestamp: reqTs(),
    actorId: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
