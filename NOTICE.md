# Attribution

## House Control

The classic 3D floor plan, furniture and lighting renderer, floor-plan parser, and Studio example come from [House Control by 0xProbability](https://github.com/0xProbabillity/house-control/tree/af1d89cc8f8f1346cf33ea770ed459371ae5e238), commit `af1d89cc8f8f1346cf33ea770ed459371ae5e238`. Copyright (c) 2026 0xProbability. The [original MIT license](vendor/house-control/LICENSE) is included verbatim.

The source paths below are relative to `vendor/house-control/`.

- `web/src/config.js`, `web/public/plans/studio.json` and the modules in `web/src/three/` come from that commit. In this port, `house.js` exposes wall directions and `world.js` adds styling hooks and adjusts the camera framing.
- `web/src/store.js` contains only the color palettes and vacuum timing helper required by the renderer.
- `web/src/i18n.js` is a small replacement for parser messages. It leaves the host page language unchanged.
- The classic demo retains the Studio footprint and light IDs. The port supplies new furniture, architectural details, lighting and icons in `src/legacy/scene.js`, `src/legacy/plan.js` and `src/icons.js`.

The Southlight example in `examples/plans/southlight.json` was created for this adaptation. Its floor plan and seven light IDs are independent of the classic Studio example. The shared renderer retains the upstream attribution and license.

The Home Assistant custom element, entity mapping, controls, build and tests are part of this independent adaptation by waychane. The app's native Swift clients and cloud connections are not included. No affiliation or endorsement by the original author or Home Assistant is implied.

The schema 1.0 renderer also retains upstream attribution for related camera, material, texture projection and seating logic. The data and Web engine builds include the original copyright and permission notice.

## Three.js

[Three.js](https://github.com/mrdoob/three.js) 0.186.1 provides WebGL rendering and post-processing. See the [Three.js MIT license](docs/THREE-LICENSE.txt).

Three.js embeds [Earcut 3.0.2](https://github.com/mapbox/earcut/tree/v3.0.2) for triangulation. Copyright (c) 2024, Mapbox. See the [Earcut ISC license](docs/EARCUT-LICENSE.txt).

## js-yaml

[js-yaml](https://github.com/nodeca/js-yaml) provides YAML import and export. Copyright (C) 2011-2015 by Vitaly Puzrin, MIT license.

All generated JavaScript files include the MIT notice for House Control and this adaptation. Browser bundles also include the Three.js and Earcut notices. The Studio and integration builds include the js-yaml license. Keep the notices when redistributing these files.
