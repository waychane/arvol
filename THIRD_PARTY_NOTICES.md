# Third-Party Notices and License Compliance

This project remains licensed under the **MIT License** (see [LICENSE](LICENSE)). The following notices describe the upstream components and references used by this project.

---

## 1. Upstream & Bundled Source Code

### House Control (0xProbability)
- **Repository**: https://github.com/0xProbabillity/house-control
- **Commit / Version**: `af1d89cc8f8f1346cf33ea770ed459371ae5e238`
- **License**: MIT License (verbatim copy in `vendor/house-control/LICENSE`)
- **Copyright**: Copyright (c) 2026 0xProbability
- **Scope of Reuse** — The classic card uses the original parser, Studio sample and WebGL world under `vendor/house-control/`. The independent schema 1.0 renderer retains attribution for related implementations in its camera, materials, UV projection and furniture code. See [NOTICE.md](NOTICE.md).

### Earcut (Mapbox)

Three.js includes [Earcut 3.0.2](https://github.com/mapbox/earcut/tree/v3.0.2) in its triangulation code. Browser builds carry the [ISC license](docs/EARCUT-LICENSE.txt) and copyright notice for Mapbox (2024).

---

## 2. Runtime & Build npm Dependencies

| Package | Version | License | Scope of Use |
| --- | --- | --- | --- |
| `three` | `0.186.1` | MIT | WebGL2 3D rendering, `ShapeGeometry` polygon triangulation, `RoundedBoxGeometry`, PBR materials, shadows (`docs/THREE-LICENSE.txt`) |
| `js-yaml` | `4.1.1` | MIT | Safe YAML floor plan import/export using `JSON_SCHEMA` (`src/importers/yaml.js`) |
| `@modelcontextprotocol/sdk` | `1.32.3` | MIT | Standard Model Context Protocol server/client transports (`stdio`, `StreamableHTTPServerTransport`) in `mcp/` |
| `ajv` | `8.20.0` | MIT | JSON Schema Draft 2020-12 validation in Node/MCP/tests (`src/model/schema-validator.js`) |
| `zod` | `4.6.7` | MIT | Runtime MCP tool input schema definitions (`mcp/tools.js`) |
| `esbuild` *(devDependency)* | `0.27.4` | MIT | Bundling the standalone files in `dist/` and the shared HA modules in `custom_components/house_control/frontend/` |

---

## 3. Open-Source Architectural References

### Homeslice
- **Repository**: https://github.com/headtr1ck/homeslice
- **License**: MIT License
- **Scope of Reference** — HA LLM registration, registry traversal and administrator checks. The administrator helper in `ai_tools.py` matches the pattern in [Homeslice's LLM module](https://github.com/headtr1ck/homeslice/blob/2567c0cfa874663d0f4850215bf78a5461e9078f/custom_components/homeslice/llm.py#L228-L233). The HA package includes the [Homeslice MIT notice](custom_components/house_control/HOMESLICE-LICENSE.txt).

### NeonPlan 3D
- **Repository**: https://github.com/Mastershort/neonplan3d
- **License**: MIT License
- **Scope of Reference**: Studied room polygon schema ideas (per-room `aliases`, `ceiling_height`, `floor_material`, wall/opening structure) and white-model/natural theme concepts. Implemented independently for House Control's minimalist aesthetic.

### Cabane
- **Repository**: https://github.com/cabane-app/cabane
- **License** — [PolyForm Noncommercial 1.0.0](https://github.com/cabane-app/cabane/blob/c81e461c90e4587ec3e897e3f274a8bbb9ccfd39/LICENSE)
- **Scope of Reference** — Product workflows for drafts, publication confirmation and separation of household bindings from plan documents.

---

## 4. Visual Assets & Procedural Materials
- All 3D furniture models (`src/renderer/furniture.js`) and floor textures (`src/renderer/materials.js`) are 100% procedurally generated in TypeScript/JavaScript using Three.js primitives and HTML5 2D Canvas. No external paid or restricted `.glb`, `.obj`, or texture files are bundled.
