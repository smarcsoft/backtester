# FTSE Russell — Python SDK Technology Standards

**Purpose:** Define the engineering standards that ensure researcher-authored Python code is production-grade from inception, reducing time-to-market from ideation to live index calculation.

**Audience:** Quantitative researchers, software engineers, platform teams.

**Guiding principle:** These standards are not about coding style. They are about correctness, safety, and operability. Researchers choose how they write; these standards define what the code must guarantee.

---


## Table of Contents

1. [iSDK Value Proposition and Code Structure](#1-isdk-value-proposition-and-code-structure)
   - 1.1 [Data Access Layers](#11-data-access-layers)
   - 1.2 [Core Algorithms](#12-core-algorithms)
   - 1.3 [Methodologies](#13-methodologies)
     - 1.3.1 [Methodology Entry Point](#131-methodology-entry-point)
     - 1.3.2 [Methodology Parameters](#132-methodology-parameters)
       - 1.3.2.1 [Public Parameters](#1321-public-parameters)
       - 1.3.2.2 [Private Parameters](#1322-private-parameters)
     - 1.3.3 [Methodology Versioning: Production vs Non-Production](#133-methodology-versioning-production-vs-non-production)
       - 1.3.3.1 [Production Code](#1331-production-code)
       - 1.3.3.2 [Non-Production Code](#1332-non-production-code)
   - 1.4 [IDL Execution Engine](#14-idl-execution-engine)
2. [Numerical Integrity](#2-numerical-integrity)
   - 2.1 [Precision & Determinism](#21-precision--determinism)
   - 2.2 [Numerical Validation](#22-numerical-validation)
3. [Audit Trail](#3-audit-trail)
   - 3.1 [Reproducibility](#31-reproducibility)
   - 3.2 [Rule-Level Data Forensics](#32-rule-level-data-forensics)
   - 3.3 [Artefact Storage & Retention](#33-artefact-storage--retention)
4. [Testing](#4-testing)
   - 4.1 [Unit Testing](#41-unit-testing)
   - 4.2 [Regression Testing](#42-regression-testing)
   - 4.3 [Performance Testing](#43-performance-testing)
     - 4.3.1 [Wall-Clock Time Budgets](#431-wall-clock-time-budgets)
     - 4.3.2 [Memory Utilisation Limits](#432-memory-utilisation-limits)
     - 4.3.3 [Concurrency & Throughput](#433-concurrency--throughput)
     - 4.3.4 [Startup & Initialisation](#434-startup--initialisation)
     - 4.3.5 [Data I/O Efficiency](#435-data-io-efficiency)
     - 4.3.6 [Profiling & Benchmarking Requirements](#436-profiling--benchmarking-requirements)
5. [Versioning and Integration Model](#5-versioning-and-integration-model)
   - 5.1 [Integration Model](#51-integration-model)
   - 5.2 [Package Versioning](#52-package-versioning)
6. [Approved Python Technologies](#6-approved-python-technologies)
   - 6.1 [Python Runtime](#61-python-runtime)
   - 6.2 [Data Manipulation & DataFrames](#62-data-manipulation--dataframes)
   - 6.3 [Numerical & Scientific Computing](#63-numerical--scientific-computing)
   - 6.6 [Testing](#66-testing)
   - 6.7 [Type Checking & Static Analysis](#67-type-checking--static-analysis)
   - 6.8 [Logging & Observability](#68-logging--observability)
     - 6.8.1 [Structured Logging](#681-structured-logging)
     - 6.8.2 [Metrics](#682-metrics)
     - 6.8.3 [Alerting](#683-alerting)
   - 6.9 [Configuration & Validation](#69-configuration--validation)
   - 6.10 [Task Orchestration & Async](#610-task-orchestration--async)
7. [Dependency Management](#7-dependency-management)
8. [Security & Cyber Safety](#8-security--cyber-safety)
   - 8.1 [Secrets Management](#81-secrets-management)
   - 8.2 [Vulnerability Management](#82-vulnerability-management)
10. [Error Handling & Resilience](#10-error-handling--resilience)
    - 10.1 [Failure Taxonomy](#101-failure-taxonomy)
    - 10.2 [Graceful Degradation](#102-graceful-degradation)
    - 10.3 [Exception Standards](#103-exception-standards)
    - 10.4 [Methodology Resilience & Automation](#104-methodology-resilience--automation)
      - 10.4.1 [Data Resilience](#1041-data-resilience)
      - 10.4.2 [Operational Resilience](#1042-operational-resilience)
12. [Configuration Management](#12-configuration-management)
    - 12.1 [Environment Separation](#121-environment-separation)
    - 12.3 [Feature Flags](#123-feature-flags)
13. [CI/CD Pipeline Requirements](#13-cicd-pipeline-requirements)
    - 13.1 [Mandatory Pipeline Stages](#131-mandatory-pipeline-stages)
    - 13.2 [Merge Requirements](#132-merge-requirements)
14. [Software Development Lifecycle](#14-software-development-lifecycle)
    - 14.1 [Contributors](#141-contributors)
    - 14.2 [Branching & Merging](#142-branching--merging)
    - 14.3 [Nightly Build & Regression Testing](#143-nightly-build--regression-testing)
15. [Documentation](#15-documentation)
    - 15.1 [Methodology Documentation](#151-methodology-documentation)
    - 15.3 [Operational Documentation](#153-operational-documentation)
16. [Performance & Scalability](#16-performance--scalability)
    - 16.1 [Performance Budgets](#161-performance-budgets)
    - 16.2 [Scalability Patterns](#162-scalability-patterns)
    - 16.3 [Resource Governance](#163-resource-governance)
- [Appendix A: Developer's Checklist](#appendix-a-developers-checklist)
- [Appendix B: Governance Model](#appendix-b-governance-model)

---

## 1. iSDK Value proposition and Code Structure

The iSDK exists to serve a set of strategic business objectives that go beyond any single technical initiative:

- **Foster collaboration between Research and Engineering.** The iSDK provides a shared codebase and a common language — literal and figurative — for quantitative researchers and software engineers to work together. Researchers bring methodology expertise; engineers bring production discipline. The iSDK is the meeting point.
- **Unify rebalancing technologies.** FTSE Russell currently operates a fragmented landscape of rebalancing tools — MATLAB, RITOO, PMT, RnR, PRIME, Excel, and others. The iSDK consolidates these into a single, maintainable Python codebase, eliminating duplication, reducing operational risk, and enabling consistent behaviour across all index families.
- **Adopt a modern, AI-compatible programming language.** Python is the lingua franca of data science, machine learning, and quantitative finance. By standardising on Python, the iSDK positions FTSE Russell to leverage AI-assisted development, automated methodology generation, and the broader open-source ecosystem.
- **Align on coding standards.** This document defines the engineering standards that all iSDK code must meet. A shared set of standards ensures that code written by any contributor — researcher, engineer, or AI agent — is production-grade, auditable, and maintainable.
- **Implement a methodology appstore in Phoenix.** The iSDK is designed to power a methodology catalogue within the Phoenix platform, enabling index methodologies to be discovered, configured, composed, and deployed through a self-service interface.
- **Reduce time to market.** The overarching goal is speed and scale: the ability to implement new index methodologies rapidly and deploy them to production with confidence. Every standard in this document serves this objective — by catching errors earlier, automating quality gates, and making code reusable.
- **Standardise the customisation of indexes.** By designing methodologies as composable, parameterisable building blocks, the iSDK enables standardised customisation. Methodologies can be combined, configured, and recombined to produce bespoke index variants without writing new code from scratch — turning what was previously a custom engagement into a configuration exercise.


The iSDK library is decomposed into three subsystems, each with a distinct responsibility:
- The data access layers
- The core algorithms
- The methodologies, which themselves use the data access layers and the core algorithems
- The IDL execution engine, used to backtest indexes
- The signals which are instrument level models used by index methodologies to create innovative indexes.

```
┌──────────────────────────────────────────────────────────────────────────┐
│                        iSDK ARCHITECTURE                                 │
└──────────────────────────────────────────────────────────────────────────┘

       ┌──────────┬──────────┬──────────┬──────────┬────────────┐
       │  PRISM   │   PMT    │  iMint   │  PRIME   │  Research  │
       │          │          │          │          │  Studio    │
       └──────────┴──────────┴──────────┴──────────┴────────────┘
                             ▼
┌──────────────────────────────────────────────────────────────────────────┐
│                     IDL EXECUTION ENGINE                                 │
├──────────────┬──────────────────────┬──────────────┬─────────────────────┤
│   Rebalance  │ Calculate & Maintain │   Backtest   │  Generate History.  │
│   trigger-   │ between rebalancing  │   Research   │  production         │
│   based      │                      │   Studio     │                     │
└──────────────┴──────────────────────┴──────────────┴─────────────────────┘
                             ▼
┌──────────────────────────────────────────────────────────────────────────┐
│                       METHODOLOGIES                                      │
│          Index-specific business logic orchestrating                     │
│               data and algorithms                                        │
└──────────────────────────────────────────────────────────────────────────┘
            ▼                                           ▼
  ┌─────────────────────────────┐    ┌─────────────────────────────┐
  │   CORE ALGORITHMS           │    │   SIGNALS                   │
  ├─────────────────────────────┤    ├─────────────────────────────┤
  │ • Weighting                 │    │ • Instrument-level models   │
  │ • Capping & banding         │    │ • For innovative index      │
  │ • Index mathematics         │    │   creation                  │
  │ • Corporate actions         │    │                             │
  │ • Screening & filters       │    │                             │
  │ • Optimisation routines     │    │                             │
  │ • Statistical utilities     │    │                             │
  │ • Rebalancing mechanics     │    │                             │
  └─────────────────────────────┘    └─────────────────────────────┘
            ▼                                           ▼
┌──────────────────────────────────────────────────────────────────────────┐
│                    DATA ACCESS LAYERS                                    │
├──────────────┬──────────────┬──────────────┬──────────────┬──────────────┤
│     LDP      │      QAC     │      RA      │     GRID     │     PRIME    │
│    (LSEG)    │              │              │              │              │
└──────────────┴──────────────┴──────────────┴──────────────┴──────────────┘
```

### 1.1 Data Access Layers

The data access layers provide individual routines (Python functions) organised by data source to retrieve the specific data points required by the core algorithms and methodologies. Each data source has its own module with a consistent interface, so that consuming code is shielded from the specifics of each platform's API or query mechanism.

The supported data sources are:

- **LDP (LSEG Data Platform)** — Primary market data source for pricing, reference data, and corporate actions via the LSEG Data Platform APIs.
- **QAC (Quantitative Analytics Cloud)** — Source for derived analytics, factor data, and pre-computed quantitative datasets.
- **RA (Research Analytics)** — Access to research-grade datasets. **Important restriction:** the iSDK must not provide access to PRIME data via the link server between PRIME and RA. The RA connection is strictly scoped to RA-native data.
- **GRID** — Operational data store and the designated channel for accessing PRIME data. The existing data synchronisation between PRIME and GRID will be expanded to cover additional data points required by new methodologies. All PRIME data consumption within the iSDK must go through GRID.
- **PRIME** — Current production index calculation system providing access to historical index data, constituent weights, and calculation parameters for validation and reconciliation purposes.

Each data access module must implement a common interface pattern (connection management, query execution, error handling, retry logic) so that the upper layers can treat data retrieval uniformly regardless of the underlying source.

### 1.2 Core Algorithms

The core algorithms subsystem provides a shared library of reusable computational routines commonly needed across index methodologies. The objective is to implement each algorithm once, test it rigorously, and reuse it everywhere — eliminating duplication across teams and use cases.

Examples of core algorithms include:

- **Weighting schemes** — Market-capitalisation weighting, free-float adjustment, equal weighting, fundamental weighting, risk-based weighting (minimum variance, maximum diversification)
- **Capping & banding** — Constituent weight capping with redistribution (single-cap, tiered-cap), buffer rules to reduce turnover at rebalancing boundaries
- **Index mathematics** — Divisor calculation and maintenance, chain-linking across base periods, return attribution (price return, gross total return, net total return)
- **Corporate action processing** — Adjustments for stock splits, mergers, spin-offs, rights issues, special dividends, and share reclassifications
- **Screening & eligibility filters** — Liquidity screening (median daily trading value, turnover ratio), size screening (full/free-float market capitalisation ranking), ESG and climate exclusion filters
- **Optimisation routines** — Portfolio optimisation (constrained, unconstrained), tracking error minimisation, turnover-constrained rebalancing
- **Statistical utilities** — Rolling volatility, correlation matrices, covariance estimation (shrinkage methods), factor exposure regression
- **Rebalancing mechanics** — Periodic reconstitution logic, pro-forma portfolio construction, transition cost estimation

Every core algorithm must be stateless, deterministic, and independently testable. Algorithms must not embed assumptions about specific methodologies — they receive parameters and return results.

### 1.3 Methodologies

The methodology subsystem contains the index-specific business logic. Each methodology is an orchestration of data access calls and core algorithm invocations, composed according to the rules defined in the governing methodology document.

The entry points of the methodologies are invoked by iSDK clients, which include:

- **PRISM** — Real-time index calculation engine
- **PMT (Portfolio Management Tool)** — Index portfolio management and rebalancing workflows
- **iMint** — Index creation and maintenance platform
- **PRIME** — Legacy production index calculation system

Each methodology entry point must be implemented as a well-defined callable that either encodes its calculation steps directly in code or reads them from a versioned configuration file. The choice between code-driven and configuration-driven orchestration is documented per methodology, but in both cases the sequence of operations must be fully explicit and auditable.

**Documentation requirements for methodologies are strict.** Every methodology module must:

- Reference the governing methodology document by title, version, and publication date
- Provide a section-by-section mapping between the methodology document and the implementing code (which function implements which rule)
- Document every deviation, interpretation, or implementation choice not explicitly covered by the methodology document, with rationale
- Include a worked example: a minimal but complete input dataset and the expected output, traceable step-by-step through the code

Beyond traceability to the ground rules, every methodology must also include a **functional description** that is accessible to a non-developer audience — financial analysts, product managers, and client-facing teams. This description must cover:

- **What the methodology does** — A plain-language explanation of the methodology's purpose, the type of index it produces, and the financial logic it implements. This is not a restatement of the code; it is a summary that someone unfamiliar with the codebase can read and understand what the methodology achieves.
- **Parameters and their effect on the methodology** — For each public parameter (§1.3.2.1), a clear explanation of how changing the parameter affects the index. For example: "Increasing `capping_threshold` from 0.05 to 0.10 allows individual constituents to carry up to 10% of total index weight before redistribution is triggered, resulting in a more concentrated index." The goal is to enable an analyst or client to make informed parameter choices without reading the source code.
- **Combinability with other methodologies** — Whether and how the methodology can be composed with other methodologies. Some methodologies are designed to be used in sequence (e.g., an eligibility screening methodology followed by a weighting methodology); others are standalone. The documentation must state explicitly whether the methodology is composable, which other methodologies it is designed to work with, the expected execution order, and any constraints or incompatibilities (e.g., "this weighting methodology requires that the input portfolio has already been screened for liquidity; it must not be combined with methodologies that assume an unscreened universe").
- **Limitations and boundary conditions** — Known limitations of the methodology, edge cases where its behaviour may be surprising, and the conditions under which its results should be treated with caution (e.g., "this methodology is validated for universes of up to 5,000 constituents; behaviour with larger universes has not been tested").

This functional description serves as the "user manual" or "runbook" for the methodology and is essential for enabling the self-service configuration model described in §1.3.2. Without it, parameters are just numbers without meaning, and combinability is a matter of trial and error.

Methodologies that cannot demonstrate this level of documentation traceability are not eligible for promotion to production.

- [ ] TODO: Should we create a specific entry point to retrieve the rubook of a methodology ?

#### 1.3.1 Methodology Entry Point

A methodology entry point is the master Python function that is referenced in the IDL and invoked by the IDL execution engine. It serves as the public interface of a methodology. The entry point receives a portfolio as input — loaded by the IDL execution engine — and returns a portfolio as output. The output portfolio is the rebalanced portfolio produced in accordance with the ground rules of the methodology.

The entry point is implemented as an orchestration of functions that progressively transform the portfolio. These functions can either be hard-coded within the methodology module or defined in a separate configuration file that is interpreted by the IDL execution engine.

The methodology follows a **functional pattern**: the entry point calls a sequence of functions, one after another, each receiving and returning the portfolio (or a relevant subset of state). Each function should delegate to the core algorithms library (§1.2) to the greatest extent possible, ensuring consistency and reuse across methodologies. Beyond that, the internal implementation of each function is left at the discretion of the developer or AI agent authoring the methodology, provided the ground rules are implemented correctly. The SDK is not prescriptive about whether the functions called by the entry point are implemented using object-oriented code or plain Python functions — either approach is acceptable as long as the methodology is correct, testable, and auditable.

#### 1.3.2 Methodology Parameters

Methodology parameters are a critical element of index configuration. They allow financial analysts today — and clients tomorrow — to configure indexes and meet client demands without requiring intervention from Research or Engineering. By exposing the right parameters with the right constraints, the iSDK turns what would otherwise be a bespoke development engagement into a self-service configuration exercise.

Every methodology must declare its parameters explicitly. Parameters are divided into two categories:

##### 1.3.2.1 Public Parameters

Public parameters are exposed to operators of the platform (financial analysts, client servicing teams, and eventually clients themselves). They are made available through the IDL and the corresponding user interfaces (e.g., iMint, Phoenix). Each public parameter must be fully specified with the following attributes:

| Attribute       | Description |
|-----------------|-------------|
| **Name**        | A unique, human-readable identifier for the parameter (e.g., `capping_threshold`, `rebalancing_frequency`). Must follow snake_case naming. |
| **Description** | A plain-language explanation of what the parameter controls and how it affects the index, suitable for display in a user interface. |
| **Type**        | The data type of the parameter. Supported types are listed below. |
| **Constraints** | Validation rules that restrict the set of acceptable values. |

**Supported parameter types:**

| Type            | Description | Example |
|-----------------|-------------|---------|
| `String`        | Free-text value. Constrained by minimum and maximum length. | Index name, description |
| `Enum`          | A fixed set of allowed values defined at design time. | `"quarterly" \| "semi-annual" \| "annual"` |
| `Integer`       | Whole number. Constrained by lower and upper bounds (inclusive). | Number of constituents, buffer size in basis points |
| `Double`        | Floating-point number. Constrained by lower and upper bounds (inclusive). | Capping threshold (e.g., 0.05 to 0.30), free-float factor |
| `Boolean`       | True/false flag. | Enable/disable a screening rule |
| `Date`          | Calendar date. Constrained by earliest and latest allowed values. | Backtest start date, effective date |
| `List[T]`       | An ordered collection of values of a single type `T`. Constrained by minimum and maximum length. | List of excluded sectors, list of country codes |

**Supported constraints:**

| Constraint        | Applicable types         | Description |
|-------------------|--------------------------|-------------|
| `lower_bound`     | `Integer`, `Double`, `Date` | Minimum allowed value (inclusive). |
| `upper_bound`     | `Integer`, `Double`, `Date` | Maximum allowed value (inclusive). |
| `min_length`      | `String`, `List[T]`      | Minimum character length (String) or element count (List). |
| `max_length`      | `String`, `List[T]`      | Maximum character length (String) or element count (List). |
| `allowed_values`  | `Enum`                   | The exhaustive set of permitted values. |
| `pattern`         | `String`                 | A regular expression the value must match (e.g., ISO country codes). |
| `precision`       | `Double`                 | Maximum number of decimal places accepted. |

All public parameter values must be auditable and traceable — every change to a parameter value is recorded with a timestamp, the identity of the operator, and the previous value.

##### 1.3.2.2 Private Parameters

Private parameters are not exposed to operators or end users. They are internal to the methodology and available only to the methodology designer (researcher or engineer). Private parameters are typically used to tune algorithmic behaviour — convergence thresholds, iteration limits, internal weighting factors, smoothing coefficients, or other implementation-level knobs that affect how a calculation is performed but are not meaningful to someone configuring the index from a business perspective.

Private parameters must still be declared, typed, and constrained using the same schema as public parameters, but they are excluded from the IDL and user interfaces. They are defined in the methodology's internal configuration and versioned alongside the code. Changes to private parameters follow the same versioning rules as code changes (§1.3.3): a change to a private parameter that alters methodology output is a major version change; a change that does not alter output is a minor version change.

#### 1.3.3 Methodology Versioning: Production vs Non-Production

##### 1.3.3.1 Production code
Each methodology must be versioned. The IDL defines which version of a methodology is applicable for a given time period, allowing the execution engine to select the correct implementation when backtesting across historical rule changes.

The entry point function must be versioned using the following naming convention:

```
<entry_point_name>_v<M>_<m>_<f>
```

Where:

- **M** (major) — Incremented when the ground rules of the methodology change. A major version reflects a functional change in what the methodology does: new eligibility criteria, a different weighting scheme, the addition of fallback rules, a change in rebalancing frequency, etc. Any change that alters the output of the methodology for the same input data is a major change.
- **m** (minor) — Incremented when the implementation of a ground rule changes but the functional behaviour of the methodology remains identical. This includes refactoring, technical optimisation, improved logging, or internal restructuring. Given the same inputs, a minor version must produce exactly the same outputs as the previous minor version within the same major version.
- **f** (fix) — Incremented when a bug is corrected. A fix addresses an implementation that was not faithfully reproducing the ground rules as intended.

All three components are integers starting at 1 for a live major version number and incremented by 1 at each change within their category. For minor and fix numbers, these start at 0. When the major version is incremented, the minor and fix numbers reset to 0. When the minor version is incremented, the fix number resets to 0.

**Example:** Consider the FTSE 100 rebalance methodology. The initial entry point would be:

```python
def ftse100_rebalance_v1_0_0(portfolio: Portfolio) -> Portfolio:
    ...
```

If fallback data sources are later added to the ground rules — a functional change — this constitutes a major release:

```python
def ftse100_rebalance_v2_0_0(portfolio: Portfolio) -> Portfolio:
    ...
```

A subsequent performance optimisation of the capping algorithm within that version, with no change in output, would be:

```python
def ftse100_rebalance_v2_1_0(portfolio: Portfolio) -> Portfolio:
    ...
```

And a bug fix to correct a rounding error in that implementation:

```python
def ftse100_rebalance_v2_1_1(portfolio: Portfolio) -> Portfolio:
    ...
```

##### 1.3.3.2 Non-Production Code

Code that is still under development — not yet live in production — is versioned with a major version of **0**. A major version of 0 signals that the methodology is experimental or in progress and must not be used for official index calculation.

```python
def ftse100_rebalance_v0_1_0(portfolio: Portfolio) -> Portfolio:
    ...
```

A methodology moves from major version 0 to major version 1 following a joint code review between Engineering and Research. Both parties must agree that the code is production-grade — meaning it meets the standards defined in this document, passes all required tests (unit, regression, performance), and faithfully implements the ground rules. Until that review is completed and both sides sign off, the methodology remains at version 0 regardless of its maturity.

### 1.4 IDL Execution Engine

The IDL (Index Description Language) execution engine is the runtime component responsible for interpreting and executing index definitions. An IDL is a JSON structure that declaratively describes an index — its constituents, weighting scheme, rebalancing rules, corporate action handling, and calculation parameters — without embedding procedural code. This separation of specification from execution enables consistent, auditable, and reproducible index calculations across all iSDK clients.

The IDL execution engine provides the following core capabilities:

- **Rebalance an index based on a rebalancing trigger** — When a rebalancing event occurs (periodic reconstitution, corporate action, or ad-hoc adjustment), the engine reads the IDL, retrieves the required data through the data access layers, invokes the appropriate core algorithms, and produces the updated index portfolio.
- **Calculate and maintain the index portfolio between rebalancing events** — Between rebalancing dates, the engine continuously (or on-demand) computes index levels, applies daily corporate action adjustments, and maintains the portfolio state in accordance with the methodology rules encoded in the IDL.
- **Backtest an index** — In Research Studio, the engine can execute an IDL against historical data to simulate how an index would have performed over a past period, enabling methodology validation and research experimentation.
- **Generate official index history** — In production, the engine can compute the authoritative historical record of an index, producing the official index levels and portfolio compositions that are published to clients and regulators.

The IDL execution engine must validate every IDL against a versioned schema before execution, ensuring that malformed or incomplete definitions fail fast rather than producing incorrect calculations.

---

## 2. Numerical Integrity

Index methodologies are contractual obligations. A rounding error is not a bug — it is a financial event.

### 2.1 Precision & Determinism
- Mandated decimal/floating-point strategy (e.g. `Decimal` vs IEEE 754 with explicit rounding)
- Deterministic output: same inputs must always produce the same index value, across platforms and runs
- Defined rounding rules aligned with published methodology documents

### 2.2 Numerical Validation
- Golden dataset testing: canonical input/output pairs for every methodology
- Cross-validation against existing production engines (reconciliation tolerance thresholds)
- Boundary and edge-case coverage (zero weights, single-constituent indices, corporate actions on calculation date)

---

## 3. Audit Trail

As a regulated index provider, FTSE Russell operates under stringent transparency and accountability obligations. Every index calculation must be fully explainable — not only to internal stakeholders but also to regulators, clients, and governance bodies. Audit trail capabilities are therefore not optional enhancements; they are a core requirement of every methodology implementation.

### 3.1 Reproducibility

- Every index value must be reproducible from its inputs and the version of the methodology code that produced it.
- Intermediate calculation steps must be loggable on demand for regulatory and client inquiries.

### 3.2 Rule-Level Data Forensics

Each methodology must provide the data forensics necessary to explain every rule of the ground rules and its effect on the portfolio as it is being altered. It must be possible to explain, for each instrument in the portfolio, why it was included or excluded and why the calculated weight is what it is.

At a minimum, each rule executed by the methodology entry point must produce the following audit artefacts:

- **Portfolio before execution** — The full state of the portfolio immediately before the rule is applied.
- **Portfolio after execution** — The full state of the portfolio immediately after the rule is applied, so that the effect of the rule can be isolated and inspected.
- **Weight explanation** — The data used to calculate the weights, or a breakdown of the weight calculation itself, presented in a way that allows independent reproduction of the result.

### 3.3 Artefact Storage & Retention

These audit artefacts may be provided as files (CSV snapshots). In production, these files must be properly archived and backed up for each execution of the IDL execution engine when the portfolio is rebalanced. Retention policies must comply with FTSE Russell's regulatory obligations and internal data governance standards.

---

## 4. Testing

### 4.1 Unit Testing
- Minimum coverage threshold for all methodology modules (suggested: ≥90% branch coverage)
- Every public function must have associated tests before merge

**Proposed technology framework:**

The following toolchain is proposed to measure code coverage and support scalable test creation across the iSDK:

- **pytest** — The test runner for all unit tests. Its fixture system enables reusable setup/teardown logic across test modules, and its plugin ecosystem integrates cleanly with the rest of the toolchain.
- **pytest-cov** (built on **coverage.py**) — Measures branch coverage and enforces the ≥90% threshold. Coverage reports are generated in CI on every pull request, with a gate that fails the build if coverage drops below the threshold. Coverage configuration should exclude test files themselves, generated code, and third-party adapters from the measurement.
- **hypothesis** — Property-based testing for core algorithms. Rather than writing individual test cases, developers define properties that must hold (e.g., "the sum of all weights equals 1.0 after capping", "no constituent weight exceeds the cap") and Hypothesis generates hundreds of randomised inputs to verify them. This catches edge cases that hand-written fixtures miss.

**Scalable test organisation:** Tests should mirror the source code structure (`tests/methodologies/`, `tests/core_algorithms/`, `tests/data_access/`). Each methodology's test directory contains its golden dataset fixtures (versioned CSV files) alongside the test modules. This co-location ensures that fixtures are maintained as part of the methodology's lifecycle and reviewed alongside code changes.


### 4.2 Regression Testing
Developers and maintainers of the iSDK must ensure that all live methodologies are nightly regression tested. A regression test compares production data and code against the same data processed by the current development version of the code. The data is reconciled within a tolerance of ±0.0001 basis points.

 **Every methodology that is live in production must be covered by at least one regression test.**

**Edge case coverage:** An effective regression test seeks to cover the maximum number of real-world edge cases encountered in production. Examples of well-known edge cases in index calculation include:

- **Country reclassifications** — A market being reclassified (e.g., from emerging to developed) triggers large-scale constituent changes across multiple indices simultaneously.
- **Currency devaluations** — A sudden currency devaluation affects FX-adjusted market capitalisations, potentially altering eligibility rankings and weights across an entire region.
- **Corporate action clusters** — Multiple corporate actions (mergers, spin-offs, rights issues) occurring on the same date for constituents of the same index.
- **Index reconstitution boundary effects** — Instruments sitting precisely on the eligibility boundary, where small data changes can flip inclusion/exclusion.

To cover a reasonable number of these edge cases, each methodology must be backtested over **at least 1 year** of history, which covers a minimum of two rebalancing cycles. If historical data is available for a longer period, backtesting over a longer time horizon provides the engineering and product teams with a stronger safety net, increasing confidence that the codebase is not regressing.

**Regression test culture:** Introducing a regression test for every new live methodology must become a reflexive, non-negotiable step — as automatic as writing unit tests. A methodology that is live in production without a corresponding regression test is an unacceptable gap. This expectation applies equally to methodologies developed by researchers and engineers.

**Handling expected differences:** In some cases, differences between the development and production results are expected — for example, after a bug fix that intentionally changes output. The regression testing framework must therefore provide a mechanism to **accept or suppress known differences** for specific test runs, with a mandatory annotation explaining the reason. Accepted differences must be reviewed and approved as part of the normal PR process, and the suppression must be time-bound or version-bound so that it does not silently persist indefinitely.

### 4.3 Performance Testing

Every methodology must demonstrate that it meets production-grade non-functional requirements before it can be promoted to live. Performance testing is not optional — a methodology that produces correct results but exceeds resource budgets or timing constraints is not fit for production.

#### 4.3.1 Wall-Clock Time Budgets

Each methodology execution (a single rebalancing run) must complete within a defined wall-clock time budget. The budgets are tiered by use case:

| Use case | Maximum wall-clock time | Notes |
|---|---|---|
| End-of-day rebalancing (single index) | < 5 minutes | Full rebalancing run for one index methodology |
| Nightly backtest (1 year, single index) | < 30 minutes | Regression test execution budget |

These budgets are measured as wall-clock time on the reference CI/CD hardware. Methodologies that exceed these limits must be profiled, optimised, and re-tested before promotion. If a methodology cannot meet the budget due to inherent complexity, an exception must be documented and approved by the iSDK maintainers.

#### 4.3.2 Memory Utilisation Limits

Methodology code must operate within defined memory envelopes to ensure stable execution in shared production environments and to prevent runaway processes from affecting other workloads:

| Use case | Maximum peak memory | Notes |
|---|---|---|
| Single index rebalancing | < 2 GB | Peak RSS during execution |
| Nightly regression test (per methodology) | < 4 GB | Including data loading and comparison |

Memory usage must be profiled as part of the CI pipeline. Any methodology that exhibits unbounded memory growth (e.g., accumulating state across rebalancing dates without releasing it) must be flagged and corrected.

#### 4.3.3 Concurrency & Throughput

- Methodology code must be safe to execute concurrently for independent indices. No shared mutable state may exist between methodology invocations unless explicitly managed by the IDL execution engine.
- The IDL execution engine must be able to process multiple indices in parallel without degradation. Throughput benchmarks must be maintained for the standard nightly batch.

#### 4.3.4 Startup & Initialisation

- Cold-start time (importing methodology modules, loading configuration, establishing data connections) must not exceed **10 seconds** for any single methodology.
- Lazy loading should be used for large reference datasets that are not needed by every execution path.

#### 4.3.5 Data I/O Efficiency

- Data access layer calls must be batched where possible. Methodologies must not issue per-instrument queries in a loop when a bulk query is available.
- Intermediate results that are expensive to compute and reused across rules should be cached within the scope of a single rebalancing run, but must not persist across runs unless explicitly designed as a caching layer.

#### 4.3.6 Profiling & Benchmarking Requirements

- Every methodology must include a benchmark script that can be run independently to measure wall-clock time and peak memory for a representative rebalancing run.
- Benchmark results must be recorded in CI and tracked over time. A performance regression (>10% degradation in wall-clock time or >20% increase in peak memory compared to the previous release) must trigger an investigation before the change is merged.
- Profiling tools (**py-spy** for CPU profiling, **memray** for memory profiling) should be used during development and are available as part of the approved toolchain.

---

## 5. Versioning and Integration Model

### 5.1. Integration model
A key business objective is to release new versions of the iSDK at speed and at scale. "At speed" means quickly and safely — being able to publish new versions of the Python package frequently and without regression. Achieving a quick turnaround requires the ability to release multiple production-grade versions concurrently, each governed by the software development lifecycle defined in this document (§14).

It must be possible for a client to integrate with multiple versions of the iSDK simultaneously. For Phoenix, a key business objective is to support **pluggable methodologies**. A plugged-in methodology is fully defined by the combination of:

1. **The version of the iSDK package** to use for execution.
2. **The name and version of the methodology entry point** (as defined by the naming convention in §1.3.3).

This pairing — iSDK version plus methodology entry point version — is the unit of deployment. Phoenix (or any other client) must be able to run different methodologies against different iSDK versions in the same environment, enabling independent upgrades, side-by-side validation, and gradual rollouts without forcing all consumers onto a single release.

### 5.2 Package Versioning

Each version of the iSDK released to production is versioned following the `vM.m.f` model, where **M** is the major version, **m** is the minor version, and **f** is the fix (patch) version. This follows the same semantic conventions used for methodology entry points (§1.3.3): major versions indicate breaking or behavioural changes, minor versions indicate non-breaking improvements, and fix versions indicate bug corrections.

The installed version of the iSDK must be programmatically queryable. Running `isdk --version` from the command line must display the current package version. The version is also available in code via `isdk.__version__`.

**Version registry.** The iSDK maintainers are responsible for maintaining a registry of all iSDK versions that are currently deployed in production, including which methodologies and clients depend on each version. This registry is the authoritative source for understanding the live version landscape.

**Back-porting and maintenance cost.** When a bug fix is applied to one version of the iSDK, that fix must be back-ported to all later versions that are live in production. For example, if a fix is applied to v3.2.1, it must also be applied to v4.x.x and v5.x.x if those versions are live. Each additional live version therefore increases the maintenance burden multiplicatively — every fix becomes N fixes, every regression test run becomes N runs. Left unchecked, version proliferation will slow the team down rather than speed it up.

**Version retirement process.** To control this cost, the number of major versions live in production at any time must be limited. The following process governs version lifecycle:

1. **Maximum live major versions** — No more than **3 major versions** of the iSDK may be live in production simultaneously. This limit is enforced by the maintainers and reviewed quarterly.
2. **Deprecation notice** — When a new major version is released and the limit would be exceeded, the oldest live major version enters a deprecation period. All consumers of that version are notified and given a defined migration window (suggested: 6 months).
3. **Migration support** — During the deprecation period, the maintainers provide migration guides and support to help consumers upgrade. Critical security fixes continue to be back-ported to the deprecated version during this window.
4. **Retirement** — At the end of the deprecation period, the version is retired from production. It no longer receives fixes or back-ports. Consumers that have not migrated must do so before their next production deployment.
5. **Exception process** — If a consumer cannot migrate within the deprecation window, they must request a formal exception from the iSDK maintainers, with a concrete migration plan and timeline. Exceptions are time-bound and tracked.

---

## 6. Approved Python Technologies

The following libraries constitute the approved technology stack for the iSDK. Any library not on this list requires a formal review before adoption (see §7 — Dependency Management).

### 6.1 Python Runtime

- **Python 3.12+** — Minimum supported version. All code must target Python 3.12 or later to leverage current performance improvements, type system features, and long-term support.

### 6.2 Data Manipulation & DataFrames

- **Polars** — The designated DataFrame library for the iSDK, replacing Pandas.

  Polars is chosen over Pandas for the following reasons:
  - **Performance** — Polars is built on Apache Arrow and written in Rust, delivering significantly faster execution on large datasets through native multi-threading and columnar memory layout. For universe-scale operations (e.g., Russell 3000 reconstitution), this translates to materially shorter calculation times.
  - **Memory efficiency** — Arrow-backed columnar storage reduces memory consumption and eliminates the copy-heavy patterns common in Pandas, which is critical for batch processes running under memory budgets.
  - **Lazy evaluation** — Polars' lazy API enables query optimisation (predicate pushdown, projection pruning) before execution, improving throughput without requiring manual performance tuning by researchers.
  - **Determinism** — Polars has stricter type handling and does not silently coerce types or introduce NaN where None is expected, reducing a class of subtle numerical bugs that are particularly dangerous in index calculation.
  - **API clarity** — The expression-based API encourages composable, readable transformations that align well with the functional pattern used in methodology entry points (§1.3.1).

  Pandas must not be used in new code. Existing Pandas usage should be migrated to Polars as modules are modified.

### 6.3 Numerical & Scientific Computing

- **NumPy** — Array computation, linear algebra, and low-level numerical operations where DataFrame semantics are not needed.
- **SciPy** — Optimisation routines (e.g., constrained portfolio optimisation), statistical functions, and sparse matrix operations.

### 6.6 Testing

- **pytest** — Test framework for unit, integration, and regression tests.
- **pytest-cov** — Coverage measurement and enforcement.
- **hypothesis** — Property-based testing, particularly valuable for validating numerical algorithms across randomised input spaces.

### 6.7 Type Checking & Static Analysis

- **mypy** or **pyright** — Static type checking, enforced in CI.
- **ruff** — Linting and code formatting (replaces flake8, isort, and black in a single tool).

### 6.8 Logging & Observability

#### 6.8.1 Structured Logging
- Standardised log format (JSON) with correlation IDs across pipeline stages
- Log levels used consistently: calculation anomalies at WARN, failures at ERROR, audit data at INFO
- No sensitive data in logs (constituent-level positions, client portfolios)
- [ ] TODO: Define library/technology used for logging

#### 6.8.2 Metrics
- Calculation latency, throughput, and error rate metrics for every methodology
- Data quality metrics: completeness, timeliness, correction frequency

#### 6.8.3 Alerting
- Defined alert taxonomy: calculation failure, reconciliation break, data quality breach, SLA miss
- Runbooks linked to every alert — researchers document expected behaviour, engineers document remediation


### 6.9 Configuration & Validation

- **Pydantic** — Data validation, settings management, and schema definition for IDL structures and methodology parameters.

### 6.10 Task Orchestration & Async

- **asyncio** (standard library) — Asynchronous execution for concurrent data retrieval and I/O-bound operations.

---

## 7. Dependency Management

- [ ] TODO



---

## 8. Security & Cyber Safety

### 8.1 Secrets Management
- No credentials, API keys, or connection strings in source code — ever
- [ ] TODO: Define Integration with enterprise secrets vault (e.g., HashiCorp Vault, AWS Secrets Manager)

### 8.2 Vulnerability Management
- Automated CVE scanning in CI pipeline
- Defined SLA for patching critical/high vulnerabilities in dependencies
---

## 10. Error Handling & Resilience

### 10.1 Failure Taxonomy
- Distinguish between recoverable errors (retry with backoff) and fatal errors (halt and escalate)
- Data errors vs. logic errors vs. infrastructure errors — different handling for each

### 10.2 Graceful Degradation
- Defined fallback behaviour when upstream data is unavailable (e.g., carry forward, use secondary source)
- Circuit breaker patterns for external service dependencies

### 10.3 Exception Standards
- Custom exception hierarchy for the SDK — no bare `except:` clauses
- Every raised exception must carry enough context for diagnosis without access to the running environment

### 10.4 Methodology Resilience & Automation

Methodology resilience is about ensuring that an index can still be produced outside of the happy path scenario. The iSDK must be designed so that indexes are delivered on time, every time — even when the environment is imperfect. This requires thinking about resilience from two complementary angles:

#### 10.4.1 Data Resilience

Real-world data is incomplete, late, or occasionally wrong. Methodologies must define explicit fallback rules for every data dependency, specifying what the calculation should do when expected data points are missing or unavailable. These fallback rules are part of the methodology's ground rules and must be documented, versioned, and tested alongside the primary logic.

**Example:** If intraday tick data required to calculate a TWAP (time-weighted average price) is not available, the methodology rules must specify the fallback — for instance, using the last known good price. This fallback logic is not an ad-hoc operational decision; it is a codified rule that the iSDK executes automatically when the primary data path fails.

Every data fallback must:
- Be declared in the methodology definition alongside the primary data requirement
- Log the activation of the fallback at WARN level, including which data point was missing, the fallback value used, and the timestamp
- Be covered by unit tests that simulate the missing data scenario and verify the fallback produces the expected result
- Be reviewed and approved by Research as part of the methodology's ground rules

#### 10.4.2 Operational Resilience

Operational resilience is about eliminating manual intervention from the index production process. The guiding principle is: **automate the fallback, don't escalate to an operator.**

Manual operational processes are fragile. They do not scale, they introduce human error, and they compromise timeliness. If a methodology requires an operator to calculate a value manually when an automated path fails, that methodology is not production-grade.

**Example:** If a TWAP cannot be calculated because tick data is unavailable, it is better to use the last known good price automatically — accepting a bounded compromise in accuracy — than to require an operator to calculate the TWAP manually. The manual path introduces risk of calculation error, cannot scale across hundreds of indexes, and will almost certainly delay index delivery.

Methodology designers must therefore:
- Implement all fallback logic in code, not in runbooks or operational procedures
- Design for end-to-end automation: the iSDK must be able to produce the index without human intervention, even under degraded conditions
- Define and document the accuracy trade-offs of each fallback (e.g., "using last known good price instead of TWAP introduces an estimated error of ±X basis points under typical conditions")
- Reserve manual escalation for truly exceptional scenarios (e.g., complete data provider outage with no viable fallback), and define these scenarios explicitly

---

## 12. Configuration Management

### 12.1 Environment Separation
- Strict separation: development → staging → production
- Configuration externalised from code (environment variables, config files, feature flags)

**Resources must not cross environment boundaries.** To the greatest extent possible, every resource consumed by an iSDK environment must originate from the corresponding tier of that resource's own environment. For example, if the iSDK is running in UAT, the RA database it connects to must be the RA UAT database (or a dedicated RA instance provisioned specifically for iSDK UAT) — not the RA QA database, not the RA production database.

This principle applies to all external dependencies: databases (RA, GRID, PRIME), data feeds (LDP), API endpoints (QAC), message queues, and any other shared infrastructure. Each iSDK environment tier must be wired exclusively to the matching tier of every upstream system.

**Why crossing environments is harmful:**

- **False confidence in test results.** If UAT tests run against QA-tier data, the results do not validate production readiness. The data may differ in volume, freshness, schema version, or completeness — meaning tests can pass in UAT and fail in production, or worse, pass silently while producing incorrect index values.
- **Uncontrolled blast radius.** A misconfigured cross-environment connection can allow development or test workloads to read from — or write to — production systems. This creates a direct path from an experimental change to a live financial calculation, with no safety net.
- **Interference between teams.** If multiple iSDK environments share a single upstream resource (e.g., two iSDK environments both hitting the same RA QA database), one team's test data setup, load testing, or schema migration can break another team's work without warning.
- **Inability to reproduce issues.** When an environment depends on resources from a different tier, the state of that environment is no longer self-contained. Debugging a failure requires understanding the state of a resource that belongs to a different lifecycle and is controlled by a different team.
- **Compliance and audit risk.** Regulatory and internal audit requirements assume that production data is handled within production-grade controls. Cross-environment access can violate data classification policies, access control requirements, and change management procedures.

If a matching-tier resource is genuinely unavailable for a given environment (e.g., a data provider does not offer a dedicated UAT feed), this must be documented as an explicit exception with a risk assessment, approved by the iSDK maintainers, and reviewed periodically.

---

## 13. CI/CD Pipeline Requirements

### 13.1 Mandatory Pipeline Stages
1. Static analysis and type checking
2. Unit tests
3. Regression tests (back-test reconciliation)
4. Security scanning (dependencies + code)
5. Artifact build 
6. Production deployment with smoke tests


### 13.2 Merge Requirements
- All pipeline stages green before merge to main
- Peer review: at least one researcher + one engineer for methodology code
- Automated changelog generation from structured commit messages

---

## 14. Software Development Lifecycle

### 14.1 Contributors

Any engineer from Engineering or researcher from Product may contribute to the iSDK codebase. Contributions are welcome across all subsystems — data access layers, core algorithms, methodologies, and the IDL execution engine. However, the iSDK maintainers bear ultimate responsibility for the quality, consistency, and compliance of the codebase. A pull request will not be accepted if the contributed code does not comply with the coding standards defined in this document. Contributors are expected to familiarise themselves with these standards before submitting changes, and maintainers will provide clear, actionable feedback when a contribution does not meet the bar.

### 14.2 Branching & Merging

The iSDK follows a standard feature branch workflow:

1. **Create a feature branch** — Branch from `main` with a descriptive name that identifies the work. Use the convention `<type>/<short-description>`, where type is one of `feature`, `fix`, `refactor`, or `chore`. For example, implementing a new methodology for the FTSE EPRA Nareit index would use a branch named `feature/ftse-epra-nareit-methodology`.
2. **Develop on the feature branch** — Make commits on the feature branch, keeping changes focused and atomic. Each commit should represent a logical unit of work (e.g., `add eligibility screening for FTSE EPRA Nareit`, `add capping and weight redistribution`, `add regression tests against golden dataset`).
3. **Open a pull request** — When the feature is complete and all local tests pass, open a pull request against `main`. The PR description must reference the relevant methodology document (if applicable), summarise the changes, and include a test plan.
4. **Code review** — At least one engineer and one researcher (for methodology code) review the PR. Reviewers verify compliance with these standards, correctness of the implementation, and adequacy of tests.
5. **CI pipeline must pass** — All mandatory pipeline stages (§13.1) must be green before the PR can be merged.
6. **Merge to main** — Once approved and green, the branch is merged into `main` using a squash or merge commit (per team convention). The feature branch is deleted after merge.
7. **Add a regression test** - Once the change is in production and we have a live index or signal, a regression test should be added, comparing production with development.

### 14.3 Nightly Build & Regression Testing

The latest version of the iSDK on `main` is built and regression-tested every night. The nightly build should be considered the heartbeat of the iSDK — we cannot miss heartbeats repeatedly.

If regression tests fail, the team must prioritise fixing the build above other development work. A broken nightly build blocks confidence in the entire codebase and delays all downstream consumers.

Nightly failures will fall into one of two categories, and both must be treated with equal urgency:

- **Source code failures** — A code change on `main` has introduced a regression. The author of the offending change is responsible for providing a fix promptly, with support from the maintainers.
- **Data environment failures** — The data environment used by the nightly build (reference datasets, market data snapshots, API endpoints) has changed or become unavailable. The team must investigate, coordinate with data providers or infrastructure teams, and restore the environment to a working state.

The nightly build results must be visible to the entire team and tracked over time. Persistent or recurring failures must be escalated and addressed structurally, not worked around.

---

## 15. Documentation

### 15.1 Methodology Documentation
- Every methodology module must link to or embed its governing methodology document
- Mapping between methodology document sections and code modules must be explicit


### 15.3 Operational Documentation
- Runbooks for every production methodology. The functional description required by §1.3 — what the methodology does, its parameters and their effects, combinability with other methodologies, and limitations — serves as the foundation of the runbook. Operational documentation must build on this foundation by adding runtime-specific information: how to monitor the methodology in production, what to do when it fails, and who to escalate to.



## Appendix A: Developer's Checklist

> _"Write your signal or methodology. These are the gates it must pass before it can go live."_

**Code Structure & Interface (§1)**

- [ ] Implements the required SDK interface (weighting, eligibility, rebalancing)
- [ ] Entry point follows the naming convention `<name>_v<M>_<m>_<f>` (§1.3.3)
- [ ] Entry point receives a portfolio and returns a portfolio (§1.3.1)
- [ ] Delegates to core algorithms library (§1.2) wherever possible — no reimplementation of shared logic
- [ ] Major version ≥ 1 (methodology has passed joint Engineering + Research production review) (§1.3.3.2)

**Parameters (§1.3.2)**

- [ ] All parameters declared explicitly — no hardcoded values
- [ ] Public parameters specify name, description, type, and constraints (§1.3.2.1)
- [ ] Private parameters declared with the same schema, excluded from IDL (§1.3.2.2)
- [ ] Parameter changes are auditable and traceable

**Documentation (§1.3, §15)**

- [ ] Governing methodology document linked by title, version, and publication date (§1.3)
- [ ] Section-by-section mapping between methodology document and implementing code (§1.3)
- [ ] Deviations and implementation choices documented with rationale (§1.3)
- [ ] Worked example included: input dataset, expected output, step-by-step trace (§1.3)
- [ ] Functional description: what the methodology does, in plain language (§1.3)
- [ ] Parameter effects documented: how each public parameter affects the index (§1.3)
- [ ] Combinability documented: which methodologies it composes with, execution order, constraints (§1.3)
- [ ] Limitations and boundary conditions documented (§1.3)

**Numerical Integrity (§2)**

- [ ] Deterministic output: same inputs produce same index value across platforms and runs (§2.1)
- [ ] Rounding rules aligned with published methodology document (§2.1)
- [ ] Golden dataset tests: canonical input/output pairs passing (§2.2)
- [ ] Boundary and edge-case coverage (zero weights, single-constituent, corporate actions on calc date) (§2.2)

**Audit Trail (§3)**

- [ ] Every rule produces before/after portfolio snapshots (§3.2)
- [ ] Weight explanation provided for each instrument (§3.2)
- [ ] Audit artefacts properly archived with retention policy (§3.3)
- [ ] Intermediate calculation steps loggable on demand (§3.1)

**Testing (§4)**

- [ ] Unit test coverage ≥ 90% branch coverage (§4.1)
- [ ] Property-based tests (hypothesis) for core algorithm interactions (§4.1)
- [ ] Test directory mirrors source structure with co-located golden dataset fixtures (§4.1)
- [ ] Regression test added comparing production vs development (§4.2)
- [ ] Backtest covers at least 1 year of history (§4.2)
- [ ] Reconciliation within ±0.0001 basis points tolerance (§4.2)

**Performance (§4.3)**

- [ ] End-of-day rebalancing completes within wall-clock time budget (< 5 min) (§4.3.1)
- [ ] Peak memory within limits (< 2 GB for single index rebalancing) (§4.3.2)
- [ ] No shared mutable state between concurrent methodology invocations (§4.3.3)
- [ ] Cold-start time ≤ 10 seconds (§4.3.4)
- [ ] Data access calls batched — no per-instrument queries in loops (§4.3.5)
- [ ] Benchmark script included and results recorded in CI (§4.3.6)

**Resilience (§10.4)**

- [ ] Fallback rules defined for every data dependency (§10.4.1)
- [ ] Fallbacks log activation at WARN level with details (§10.4.1)
- [ ] Fallback scenarios covered by unit tests (§10.4.1)
- [ ] Fallback rules reviewed and approved by Research (§10.4.1)
- [ ] All fallback logic implemented in code — not in runbooks (§10.4.2)
- [ ] Accuracy trade-offs of each fallback documented (§10.4.2)

**Technology & Dependencies (§6, §7)**

- [ ] Uses Polars (not Pandas) for DataFrame operations (§6.2)
- [ ] Type annotations on all public functions (§6.7)
- [ ] Static type checking passes (mypy or pyright) (§6.7)
- [ ] Linting passes (ruff) (§6.7)
- [ ] No unapproved dependencies (§6, §7)

**Security (§8)**

- [ ] No secrets, credentials, or connection strings in code (§8.1)

**Review & CI (§13, §14)**

- [ ] Peer reviewed by at least one engineer and one researcher (§14.2)
- [ ] CI pipeline fully green — all mandatory stages passed (§13.1)
- [ ] No performance regression (> 10% wall-clock or > 20% memory vs previous release) (§4.3.6)


---

*This is a living document. Version 0.1 — Initial structure for review.*

---

## TODO

- [ ] Review versioning and version validity periods between the IDL and entry points
- [ ] Define the iSDK maintainers
- [ ] Review unit testing framework (§4.1) — validate the proposed golden dataset pattern and confirm tooling choices
- [ ] Review performance requirements (§4.3) — validate wall-clock time budgets, memory limits, and regression thresholds against real-world methodology benchmarks
- [ ] Define caching layer and standards
- [ ] Define memory profiling strategy — establish baseline memory profiles for existing methodologies using memray and integrate into CI
- [ ] Review current audit capabilities (§3) — assess existing audit trail implementation against the rule-level data forensics and artefact storage requirements
- [ ] Agree on iSDK physical structure — determine whether the iSDK is distributed as a single monolithic package or a set of smaller, independently versioned packages
- [ ] Agree on iSDK package versioning (§5.2) — confirm the vM.m.f model, maximum live major versions limit, deprecation window, and version retirement process
- [ ] Define dependency management process (§7) — establish the approval workflow for new dependencies, pinning strategy, and vulnerability patching SLAs
- [ ] Define logging standards (§9.1) — agree on structured logging format, log levels, correlation ID propagation, and sensitive data exclusion rules
- [ ] Define observability strategy (§9) — establish metrics, alerting taxonomy, runbook requirements, and monitoring infrastructure for production methodologies
- [ ] Define secret management approach (§8.1) — agree on enterprise secrets vault integration, credential rotation policies, and secure handling standards
- [ ] Define how to extract the methodology runbook from code (§1.3, §15.3) — determine the mechanism for retrieving the functional description (purpose, parameters, combinability, limitations) programmatically from a methodology module, e.g. a dedicated entry point, structured docstrings, or auto-generated documentation
