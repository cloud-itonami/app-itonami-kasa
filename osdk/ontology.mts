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
  description: "Common governed interface for cloud-itonami/app-itonami-kasa under ADR-2608130100 and ADR-0093.",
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

export const objObservation = defineObject({
  apiName: "Observation",
  displayName: "Capacity Observation",
  pluralDisplayName: "Capacity Observations",
  description: "A single measured data point of public computing capacity from a registered source, recorded via the registerObservation lexicon.",
  primaryKeyPropertyApiName: "observationId",
  titlePropertyApiName: "observationId",
  implementsInterfaces: interfaceMapping,
  properties: {
    observationId: str(),
    measuredCapacity: dbl(),
    measurementTimestamp: ts(),
    coverageHonestyFlag: bool(),
    sourceUri: str(),
    cellId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGrowthSeries = defineObject({
  apiName: "GrowthSeries",
  displayName: "Growth Series",
  pluralDisplayName: "Growth Serieses",
  description: "A named series of observations tracking a specific computing-capacity metric over time, registered via the registerSeries lexicon.",
  primaryKeyPropertyApiName: "seriesId",
  titlePropertyApiName: "seriesId",
  implementsInterfaces: interfaceMapping,
  properties: {
    seriesId: str(),
    seriesName: str(),
    derivationMethod: str(),
    registrationTimestamp: ts(),
    activeFlag: bool(),
    observationId: str(),
    reportId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSourceRegistry = defineObject({
  apiName: "SourceRegistry",
  displayName: "Source Registry",
  pluralDisplayName: "Source Registrys",
  description: "A registered public data source used for capacity observations, governed by the registerSource lexicon.",
  primaryKeyPropertyApiName: "sourceId",
  titlePropertyApiName: "sourceId",
  implementsInterfaces: interfaceMapping,
  properties: {
    sourceId: str(),
    sourceName: str(),
    sourceUrl: str(),
    reliabilityScore: dbl(),
    ingestionEnabled: bool(),
    observationId: str(),
    journalEntryId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGrowthReport = defineObject({
  apiName: "GrowthReport",
  displayName: "Growth Report",
  pluralDisplayName: "Growth Reports",
  description: "A published report containing derived growth statistics from one or more series, published via the publishGrowthReport lexicon.",
  primaryKeyPropertyApiName: "reportId",
  titlePropertyApiName: "reportId",
  implementsInterfaces: interfaceMapping,
  properties: {
    reportId: str(),
    reportTitle: str(),
    derivedGrowthRate: dbl(),
    publicationTimestamp: ts(),
    forecastExclusionFlag: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objComputeCapacityCell = defineObject({
  apiName: "ComputeCapacityCell",
  displayName: "Compute Capacity Cell",
  pluralDisplayName: "Compute Capacity Cells",
  description: "A cell in the Kasa mesh representing a unit of computing capacity measurement or processing state.",
  primaryKeyPropertyApiName: "cellId",
  titlePropertyApiName: "cellId",
  implementsInterfaces: interfaceMapping,
  properties: {
    cellId: str(),
    cellCapacity: dbl(),
    stateMachinePhase: str(),
    meshZone: str(),
    lastUpdateTimestamp: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objIdentityJournal = defineObject({
  apiName: "IdentityJournal",
  displayName: "Identity Journal",
  pluralDisplayName: "Identity Journals",
  description: "An append-only journal recording identity events and DID-related state changes for the Kasa actor.",
  primaryKeyPropertyApiName: "journalEntryId",
  titlePropertyApiName: "journalEntryId",
  implementsInterfaces: interfaceMapping,
  properties: {
    journalEntryId: str(),
    didIdentifier: str(),
    eventTimestamp: ts(),
    eventAction: str(),
    verifiedFlag: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkObservationBelongsToSeries = defineLink({
  apiName: "observationBelongsToSeries",
  one: {
    object: objObservation,
    metadata: {
      apiName: "observations",
      displayName: "observations",
      pluralDisplayName: "observations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGrowthSeries,
    metadata: {
      apiName: "series",
      displayName: "series",
      pluralDisplayName: "series",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "observationId",
});

export const linkObservationDrawnFromSource = defineLink({
  apiName: "observationDrawnFromSource",
  one: {
    object: objObservation,
    metadata: {
      apiName: "observationsViaObservationDrawnFromSource",
      displayName: "observationsViaObservationDrawnFromSource",
      pluralDisplayName: "observationsViaObservationDrawnFromSource",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSourceRegistry,
    metadata: {
      apiName: "source",
      displayName: "source",
      pluralDisplayName: "source",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "observationId",
});

export const linkReportCoversSeries = defineLink({
  apiName: "reportCoversSeries",
  one: {
    object: objGrowthReport,
    metadata: {
      apiName: "reports",
      displayName: "reports",
      pluralDisplayName: "reports",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGrowthSeries,
    metadata: {
      apiName: "seriesRef3",
      displayName: "seriesRef3",
      pluralDisplayName: "seriesRef3",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "reportId",
});

export const linkCellHoldsObservation = defineLink({
  apiName: "cellHoldsObservation",
  one: {
    object: objComputeCapacityCell,
    metadata: {
      apiName: "cells",
      displayName: "cells",
      pluralDisplayName: "cells",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objObservation,
    metadata: {
      apiName: "observation",
      displayName: "observation",
      pluralDisplayName: "observation",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "cellId",
});

export const linkJournalRecordsIdentity = defineLink({
  apiName: "journalRecordsIdentity",
  one: {
    object: objIdentityJournal,
    metadata: {
      apiName: "journalEntries",
      displayName: "journalEntries",
      pluralDisplayName: "journalEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSourceRegistry,
    metadata: {
      apiName: "sourceRef5",
      displayName: "sourceRef5",
      pluralDisplayName: "sourceRef5",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "journalEntryId",
});

export const actionRegisterObservation = defineCreateObjectAction({
  objectType: objObservation,
  apiName: "register-observation",
  displayName: "Register Observation",
  description: "Creates a new capacity observation record from a registered public source, enforcing coverage-honesty validation.",
  status: "active",
  parameterConfiguration: {
    observationId: reqStr(),
    measuredCapacity: reqDbl(),
    measurementTimestamp: reqTs(),
    coverageHonestyFlag: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterGrowthSeries = defineCreateObjectAction({
  objectType: objGrowthSeries,
  apiName: "register-growth-series",
  displayName: "Register Growth Series",
  description: "Registers a new named series for tracking computing-capacity metrics over time.",
  status: "active",
  parameterConfiguration: {
    seriesId: reqStr(),
    seriesName: reqStr(),
    derivationMethod: reqStr(),
    registrationTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterSource = defineCreateObjectAction({
  objectType: objSourceRegistry,
  apiName: "register-source",
  displayName: "Register Source",
  description: "Adds a new public data source to the registry for observation ingestion.",
  status: "active",
  parameterConfiguration: {
    sourceId: reqStr(),
    sourceName: reqStr(),
    sourceUrl: reqStr(),
    reliabilityScore: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPublishGrowthReport = defineCreateObjectAction({
  objectType: objGrowthReport,
  apiName: "publish-growth-report",
  displayName: "Publish Growth Report",
  description: "Derives and publishes a growth statistics report from linked series, with forecast exclusion enforced.",
  status: "active",
  parameterConfiguration: {
    reportId: reqStr(),
    reportTitle: reqStr(),
    derivedGrowthRate: reqDbl(),
    publicationTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionIngestCapacityMeasurement = defineCreateObjectAction({
  objectType: objComputeCapacityCell,
  apiName: "ingest-capacity-measurement",
  displayName: "Ingest Capacity Measurement",
  description: "Updates a compute capacity cell with a new measurement value, respecting mesh placement and state machine constraints.",
  status: "active",
  parameterConfiguration: {
    cellId: reqStr(),
    cellCapacity: reqDbl(),
    stateMachinePhase: reqStr(),
    meshZone: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAppendIdentityEvent = defineCreateObjectAction({
  objectType: objIdentityJournal,
  apiName: "append-identity-event",
  displayName: "Append Identity Event",
  description: "Appends a new identity event to the journal, verifying DID consistency before recording.",
  status: "active",
  parameterConfiguration: {
    journalEntryId: reqStr(),
    didIdentifier: reqStr(),
    eventTimestamp: reqTs(),
    eventAction: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
