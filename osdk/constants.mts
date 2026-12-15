export const REPO_FULL_NAME = "cloud-itonami/app-itonami-kasa" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-kasa-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.kasaobservatory" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiKasa" as const;
export const ONTOLOGY_DISPLAY_NAME = "Kasa Measurement Observatory" as const;
export const ONTOLOGY_SUMMARY = "Ontology for recording public-source computing-capacity growth observations, deriving transparent growth rates, and publishing coverage-honest reports without forecasting or adjudication." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/kasa-observatory-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "Observation": "observationId",
  "GrowthSeries": "seriesId",
  "SourceRegistry": "sourceId",
  "GrowthReport": "reportId",
  "ComputeCapacityCell": "cellId",
  "IdentityJournal": "journalEntryId"
} as const;
export const ACTION_BINDINGS = {
  "register-observation": {
    "objectType": "Observation",
    "primaryKey": "observationId"
  },
  "register-growth-series": {
    "objectType": "GrowthSeries",
    "primaryKey": "seriesId"
  },
  "register-source": {
    "objectType": "SourceRegistry",
    "primaryKey": "sourceId"
  },
  "publish-growth-report": {
    "objectType": "GrowthReport",
    "primaryKey": "reportId"
  },
  "ingest-capacity-measurement": {
    "objectType": "ComputeCapacityCell",
    "primaryKey": "cellId"
  },
  "append-identity-event": {
    "objectType": "IdentityJournal",
    "primaryKey": "journalEntryId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
