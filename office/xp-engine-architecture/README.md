# Hyna Studio — XP Engine Architecture (Module 01)

**Assigned Member:** Arshiya
**Branch:** `feat/arshiya-xp-development`
**Status:** Phase 2 — Architecture Documentation (Read-Only Analysis & Design)

---

## Overview

This folder contains the architecture documentation, event catalog, processing flow, transaction contract, team integration contracts, and open business decisions for **Module 01 – XP Engine Architecture**.

All specifications are grounded in the existing Hyna Studio codebase and SQL foundation (`office/sql/00_xp_helpers.sql` through `07_full_admin_employee_schema_and_rls.sql`). Proposed interfaces are explicitly marked as **Proposed** and are not yet implemented.

---

## Documentation Index

| Document | Purpose |
|---|---|
| [XP_ENGINE_ARCHITECTURE.md](docs/XP_ENGINE_ARCHITECTURE.md) | System overview, component responsibilities, database foundation, and security model |
| [XP_EVENT_CATALOG.md](docs/XP_EVENT_CATALOG.md) | Catalog of all 7 seeded `xp_rules`, point values, triggers, and implementation status |
| [XP_PROCESSING_FLOW.md](docs/XP_PROCESSING_FLOW.md) | Step-by-step execution flow of `public.award_xp()` and edge-case handling |
| [XP_TRANSACTION_CONTRACT.md](docs/XP_TRANSACTION_CONTRACT.md) | `public.xp_ledger` schema, constraints, and idempotency guarantees |
| [XP_INTEGRATION_CONTRACTS.md](docs/XP_INTEGRATION_CONTRACTS.md) | Team interfaces with Tharun Krishna, Linciya, and Thivan |
| [OPEN_DECISIONS.md](docs/OPEN_DECISIONS.md) | Unresolved business rules requiring Team Lead / owner approval |
