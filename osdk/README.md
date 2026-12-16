<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-kasa — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-kasa-v1`
- **Display Name**: Kasa Growth Observatory
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `kasaObservatoryToRepositoryAnchor` -> `gov.RepositoryAnchor`, `kasaObservatoryToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 3 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `ComputeCapacityCell` (PK: `cellId`) — A single measured data point of public computing capacity at a given time and location.
- `GrowthSeries` (PK: `seriesId`) — A time-series of capacity measurements grouped by a defined growth metric or category.
- `Observation` (PK: `observationId`) — A recorded observation from a public source, serving as planning evidence without forecasting authority.
- `SourceRegistry` (PK: `sourceId`) — A registered public data source used for capacity measurement ingestion.
- `GrowthReport` (PK: `reportId`) — A published report deriving transparent growth statistics from registered observations and series.
- `IdentityJournal` (PK: `journalEntryId`) — An append-only journal recording identity events for the Kasa observatory actor.
