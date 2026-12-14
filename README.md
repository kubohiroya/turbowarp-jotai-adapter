# TurboWarp Jotai Adapter

<img src="assets/block-icon.svg" alt="" width="48" height="48">

English | [日本語](README.ja.md)

TurboWarp Jotai Adapter is an experimental TurboWarp extension package for describing Jotai-facing state contracts with blocks. It does not embed Jotai in TurboWarp. Instead, it produces JSON for an atom registry, action envelopes, and state snapshots that a React/Jotai bridge can consume.

## Runnable sample

[**Open the demo in TurboWarp Editor**](https://turbowarp.org/editor?project_url=https%3A%2F%2Fkubohiroya.github.io%2Fturbowarp-jotai-adapter%2Fsamples%2Fatom-value-and-plan.sb3) · [Download the SB3](https://kubohiroya.github.io/turbowarp-jotai-adapter/samples/atom-value-and-plan.sb3)

Choose **Allow** and click the green flag.
The counter value becomes 1; the plan includes sample-counter check is true.

The full JSON is stored in **Bridge plan JSON**; enable that variable monitor to inspect it.

Editable sources and expected results: [`samples/README.md`](samples/README.md).
Run `pnpm run samples:build` after source/bundle changes and `pnpm run samples:check` before committing.

## What it does

- defines a small block surface for atom definitions, set-atom actions, and snapshots;
- serializes a deterministic Jotai bridge plan as JSON;
- keeps React component mounting in a separate package;
- keeps the path open from block programming to TypeScript hooks and state libraries.

The package is version-pinned when used from another toolchain:

```bash
pnpm add --save-exact @kubohiroya/turbowarp-jotai-adapter@0.9.3
```

## Requirements and safety

- Node.js 24 or newer;
- pnpm through Corepack;
- TurboWarp custom extension loading.

The MVP only exchanges JSON. A host application must validate bridge JSON before applying it to a real Jotai store, especially when blocks come from untrusted projects.

## Installation

```bash
npm install --global corepack@latest
corepack enable
pnpm install --frozen-lockfile
```

## Quick start

```bash
pnpm run build
pnpm run test
```

Load `dist/turbowarp-jotai-adapter.js` in TurboWarp as a custom extension. The library entry `@kubohiroya/turbowarp-jotai-adapter/jotai-bridge` remains separate and unchanged. The extension can define atoms, append set-atom action envelopes, and report the current bridge plan JSON. The plan JSON block preserves the published standalone format, including two trailing spaces after its final newline; the library serializer ends with the newline alone.

## Block reference

<!-- BEGIN GENERATED BLOCKS -->

### `define Jotai atom [ATOM] default JSON [VALUE]`

Adds or replaces an atom definition in the current bridge plan.

| Property | Value |
|---|---|
| Type | Command |
| Opcode | `defineAtom` |
| `ATOM` | String, default: `counter` |
| `VALUE` | String, default: `0` |

### `set Jotai atom [ATOM] JSON [VALUE]`

Updates the current atom snapshot and appends a set-atom action envelope.

| Property | Value |
|---|---|
| Type | Command |
| Opcode | `setAtomValue` |
| `ATOM` | String, default: `counter` |
| `VALUE` | String, default: `1` |

### `Jotai atom [ATOM] value JSON`

Returns the current JSON value for an atom in the bridge plan.

| Property | Value |
|---|---|
| Type | Reporter |
| Opcode | `atomValueJson` |
| `ATOM` | String, default: `counter` |

### `Jotai set action atom [ATOM] JSON [VALUE]`

Returns a standalone set-atom action envelope as JSON.

| Property | Value |
|---|---|
| Type | Reporter |
| Opcode | `createSetActionJson` |
| `ATOM` | String, default: `counter` |
| `VALUE` | String, default: `1` |

### `Jotai bridge plan JSON`

Returns the current atom registry, action log, and state snapshot as bridge JSON.

| Property | Value |
|---|---|
| Type | Reporter |
| Opcode | `planJson` |

### `clear Jotai bridge plan`

Clears the in-memory bridge plan held by this TurboWarp extension instance.

| Property | Value |
|---|---|
| Type | Command |
| Opcode | `clearPlan` |

### `normalized JSON [VALUE]`

Parses a JSON value and returns its canonical JSON representation.

| Property | Value |
|---|---|
| Type | Reporter |
| Opcode | `normalizeValueJson` |
| `VALUE` | String, default: `{"label":"demo"}` |

<!-- END GENERATED BLOCKS -->

## Library entry (`/jotai-bridge`)

A host or test can build and read the same bridge plan without blocks through `@kubohiroya/turbowarp-jotai-adapter/jotai-bridge`:

| Export | Purpose |
|---|---|
| `createEmptyPlan()` | A plan with `formatVersion: 1`, no atoms, no values and no actions |
| `createAtomDefinition(id, defaultValue, {label, writable, tags})` | An atom definition. `label` defaults to the ID, `writable` to `true`, and `tags` is sorted. The blocks cannot set these three fields |
| `createSetAtomAction(atomId, value)` | The `jotai.setAtom` action envelope |
| `defineAtom(plan, atom)` | Adds or replaces an atom and resets its snapshot value to the default |
| `applyAction(plan, action)` | Sets the value and appends the action to the log. An unknown atom is defined first with default `null` |
| `getAtomValue(plan, atomId)` | The snapshot value, or `null` for an unknown atom |
| `parseJsonValue(text)` / `serializeJsonValue(value)` | Parse and serialize a JSON value; non-finite numbers and non-JSON values throw `TypeError` |
| `serializePlan(plan)` | The plan as JSON text with two-space indent and a trailing newline. Atoms and snapshot keys are sorted by ID |
| `normalizeAtomId(id)` | Trims the ID and throws `TypeError` unless it starts with a letter and uses only letters, digits, `_`, `.`, `:` and `-` |
| `JOTAI_BRIDGE_FORMAT_VERSION` | `1` |

The plan JSON shape is described in [docs/architecture.ja.md](docs/architecture.ja.md).

## Architecture

The package separates three layers:

```text
TurboWarp blocks
  -> atom registry / action envelope / snapshot JSON
  -> React package or host application
  -> real Jotai store and TypeScript hooks
```

This keeps the block language useful for declarative state descriptions while leaving advanced React and hook logic in TypeScript. See [docs/architecture.ja.md](docs/architecture.ja.md).

## Development

```bash
pnpm run typecheck
pnpm run lint
pnpm run test
pnpm run build
```

`pnpm run docs` regenerates the English block reference from `src/block-definitions.json`.

## License

SPDX-License-Identifier: MPL-2.0
