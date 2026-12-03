---
title: Architecture, Roadmap & Releases
description: Two-layer architecture, engineering case study, ADRs, version reconciliation, and roadmap through campaign 015.
---

## Two-Layer Architecture

- **JACK Desktop (`desktop/`, Tauri 2 + React):** Auth Code-first Easy Pairing UI and separate Manual SSH wizard communicating over typed Tauri IPC (`desktop/src-tauri/`).
- **`jack-easy-pairing` Crate (`easy-pairing/`, Rust):** SPAKE2 + TLS 1.3 (`RFC 9266`) + 6-digit SAS + `ApprovalGate`, `AuthStore` (`0600` JSON), and platform keystores (DPAPI on Windows; ephemeral RAM on Linux/macOS preview).
- **JACK CLI Foundation (`bin/jack`, Bash):** Zero-daemon device registry (`devices`, `status`, `doctor`, `diagnose`) delegating transport directly to OpenSSH and optional Tailscale.

## Version Reconciliation

Three version identifiers coexist intentionally during the V0.2 RC campaign ([`docs/releases.md`](https://github.com/mmontielpz/jack/blob/main/docs/releases.md)):
- **Repository Milestone:** `v0.2.0-rc.1`
- **Stable CLI Release & Constant (`bin/jack`):** `v0.1.1` (`JACK_VERSION='0.1.1'`, preserved so offline CLI contract tests stay invariant)
- **Desktop & Easy Pairing Bundle (`desktop/`, `easy-pairing/`):** `0.1.0`

## Roadmap & Releases

- **Stable Releases:** [`v0.1.0`](https://github.com/mmontielpz/jack/releases/tag/v0.1.0) · [`v0.1.1`](https://github.com/mmontielpz/jack/releases/tag/v0.1.1)
- **Active Milestone (`v0.2.0-rc.1`):** Experimental Easy Pairing RC; pending family dogfood campaign **`015`**.
- **Planned V0.3:** Persistent OS keystores (`TD-004`), Developer ID notarization & signed Windows installers (`TD-005`), mDNS/QR discovery, `workspace.read`.
- **Planned V1.0:** External cryptographic audit (`ADR-009`), cross-NAT relay, three-OS physical certification.

Authoritative docs: [Engineering Case Study](https://github.com/mmontielpz/jack/blob/main/docs/ENGINEERING-CASE-STUDY.md) · [ADRs (`ADR-001`–`ADR-012`)](https://github.com/mmontielpz/jack/blob/main/docs/product/easy-pairing/ADR.md) · [Product Roadmap](https://github.com/mmontielpz/jack/blob/main/docs/ROADMAP.md).
