import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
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

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objComputeCapacityCell = defineObject({
  apiName: "ComputeCapacityCell",
  displayName: "Compute Capacity Cell",
  pluralDisplayName: "Compute Capacity Cells",
  description: "A single measured data point of public computing capacity at a given time and location.",
  primaryKeyPropertyApiName: "cellId",
  titlePropertyApiName: "cellId",
  implementsInterfaces: interfaceMapping,
  properties: {
    cellId: str(),
    measuredCapacity: dbl(),
    measurementTimestamp: ts(),
    regionCode: str(),
    sourceId: str(),
    observationId: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGrowthSeries = defineObject({
  apiName: "GrowthSeries",
  displayName: "Growth Series",
  pluralDisplayName: "Growth Serieses",
  description: "A time-series of capacity measurements grouped by a defined growth metric or category.",
  primaryKeyPropertyApiName: "seriesId",
  titlePropertyApiName: "seriesId",
  implementsInterfaces: interfaceMapping,
  properties: {
    seriesId: str(),
    seriesName: str(),
    growthRate: dbl(),
    registrationTimestamp: ts(),
    coverageHonestyFlag: bool(),
    cellId: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objObservation = defineObject({
  apiName: "Observation",
  displayName: "Observation",
  pluralDisplayName: "Observations",
  description: "A recorded observation from a public source, serving as planning evidence without forecasting authority.",
  primaryKeyPropertyApiName: "observationId",
  titlePropertyApiName: "observationId",
  implementsInterfaces: interfaceMapping,
  properties: {
    observationId: str(),
    observedValue: dbl(),
    observationTimestamp: ts(),
    sourceUrl: str(),
    sourceRegistryId: str(),
    sourceId: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSourceRegistry = defineObject({
  apiName: "SourceRegistry",
  displayName: "Source Registry",
  pluralDisplayName: "Source Registrys",
  description: "A registered public data source used for capacity measurement ingestion.",
  primaryKeyPropertyApiName: "sourceId",
  titlePropertyApiName: "sourceId",
  implementsInterfaces: interfaceMapping,
  properties: {
    sourceId: str(),
    sourceName: str(),
    sourceUrl: str(),
    registrationTimestamp: ts(),
    activeFlag: bool(),
    lexiconProjection: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGrowthReport = defineObject({
  apiName: "GrowthReport",
  displayName: "Growth Report",
  pluralDisplayName: "Growth Reports",
  description: "A published report deriving transparent growth statistics from registered observations and series.",
  primaryKeyPropertyApiName: "reportId",
  titlePropertyApiName: "reportId",
  implementsInterfaces: interfaceMapping,
  properties: {
    reportId: str(),
    reportTitle: str(),
    publishedTimestamp: ts(),
    aggregateGrowthRate: dbl(),
    reportDigest: str(),
    seriesId: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objIdentityJournal = defineObject({
  apiName: "IdentityJournal",
  displayName: "Identity Journal",
  pluralDisplayName: "Identity Journals",
  description: "An append-only journal recording identity events for the Kasa observatory actor.",
  primaryKeyPropertyApiName: "journalEntryId",
  titlePropertyApiName: "journalEntryId",
  implementsInterfaces: interfaceMapping,
  properties: {
    journalEntryId: str(),
    didIdentifier: str(),
    eventTimestamp: ts(),
    eventType: str(),
    journalDigest: str(),
    sourceId: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkSourceProducesObservation = defineLink({
  apiName: "sourceProducesObservation",
  one: {
    object: objSourceRegistry,
    metadata: {
      apiName: "observations",
      displayName: "observations",
      pluralDisplayName: "observations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objObservation,
    metadata: {
      apiName: "sourceRegistry",
      displayName: "sourceRegistry",
      pluralDisplayName: "sourceRegistry",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "sourceId",
});

export const linkObservationFeedsCapacityCell = defineLink({
  apiName: "observationFeedsCapacityCell",
  one: {
    object: objObservation,
    metadata: {
      apiName: "capacityCells",
      displayName: "capacityCells",
      pluralDisplayName: "capacityCells",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objComputeCapacityCell,
    metadata: {
      apiName: "observation",
      displayName: "observation",
      pluralDisplayName: "observation",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "observationId",
});

export const linkCapacityCellBelongsToSeries = defineLink({
  apiName: "capacityCellBelongsToSeries",
  one: {
    object: objComputeCapacityCell,
    metadata: {
      apiName: "seriesMembers",
      displayName: "seriesMembers",
      pluralDisplayName: "seriesMembers",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGrowthSeries,
    metadata: {
      apiName: "growthSeries",
      displayName: "growthSeries",
      pluralDisplayName: "growthSeries",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "cellId",
});

export const linkSeriesInformsReport = defineLink({
  apiName: "seriesInformsReport",
  one: {
    object: objGrowthSeries,
    metadata: {
      apiName: "includedSeries",
      displayName: "includedSeries",
      pluralDisplayName: "includedSeries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGrowthReport,
    metadata: {
      apiName: "growthReport",
      displayName: "growthReport",
      pluralDisplayName: "growthReport",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "seriesId",
});

export const linkIdentityJournalAuthoredBySource = defineLink({
  apiName: "identityJournalAuthoredBySource",
  one: {
    object: objSourceRegistry,
    metadata: {
      apiName: "journalEntries",
      displayName: "journalEntries",
      pluralDisplayName: "journalEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objIdentityJournal,
    metadata: {
      apiName: "sourceRegistry",
      displayName: "sourceRegistry",
      pluralDisplayName: "sourceRegistry",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "sourceId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "kasaObservatoryToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "kasaObservatoryGovernedRecords",
      displayName: "kasaObservatoryGovernedRecords",
      pluralDisplayName: "kasaObservatoryGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objComputeCapacityCell,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "kasaObservatoryToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "kasaObservatoryDomainItems",
      displayName: "kasaObservatoryDomainItems",
      pluralDisplayName: "kasaObservatoryDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objComputeCapacityCell,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionRegisterSource = defineCreateObjectAction({
  objectType: objSourceRegistry,
  apiName: "register-source",
  displayName: "Register Source",
  description: "Register a new public data source for capacity measurement ingestion.",
  status: "active",
  parameterConfiguration: {
    sourceId: reqStr(),
    sourceName: reqStr(),
    sourceUrl: reqStr(),
    registrationTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterObservation = defineCreateObjectAction({
  objectType: objObservation,
  apiName: "register-observation",
  displayName: "Register Observation",
  description: "Record a new observation from a registered public source.",
  status: "active",
  parameterConfiguration: {
    observationId: reqStr(),
    observedValue: reqDbl(),
    observationTimestamp: reqTs(),
    sourceUrl: reqStr(),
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
  description: "Ingest a new compute capacity measurement from an observation.",
  status: "active",
  parameterConfiguration: {
    cellId: reqStr(),
    measuredCapacity: reqDbl(),
    measurementTimestamp: reqTs(),
    regionCode: reqStr(),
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
  description: "Register a new growth series grouping capacity measurements.",
  status: "active",
  parameterConfiguration: {
    seriesId: reqStr(),
    seriesName: reqStr(),
    growthRate: reqDbl(),
    registrationTimestamp: reqTs(),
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
  description: "Publish a transparent growth report derived from registered series.",
  status: "active",
  parameterConfiguration: {
    reportId: reqStr(),
    reportTitle: reqStr(),
    publishedTimestamp: reqTs(),
    aggregateGrowthRate: reqDbl(),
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
  description: "Append a new identity event to the Kasa observatory journal.",
  status: "active",
  parameterConfiguration: {
    journalEntryId: reqStr(),
    didIdentifier: reqStr(),
    eventTimestamp: reqTs(),
    eventType: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
