# LiftCart — Balcony Goods Conveyor Redesign

This revision replaces the former passenger-lift-style shaft and large vertical platform with a compact goods-only conveyor mounted beside the apartment balconies. A slim vertical guide serves short transfer rails at the residential balcony levels. The mini carrier is sized for a dummy cylinder or a small grocery basket; it is not designed to carry people.

## Run locally

```bash
npm install
npm run dev
```

Create a production build with `npm run build` (Vite outputs to `dist/`).

## Simulation concept

- Select a destination floor and load type (dummy cylinder or groceries).
- The small carrier travels on the narrow guide and aligns with the selected balcony transfer point.
- The resident collects the load at the balcony; the empty carrier returns to the ground loading point.
- The delivered cylinder prop can remain visible in the apartment after unloading.
- Building, colony, camera, cutaway and workflow controls are retained where compatible with the new mechanism.

## Important limitation

This is an illustrative 3D concept, not an engineered or approved installation. Any real system would require qualified structural and mechanical design, guarding and fall protection, load-retention design, fire/egress review, electrical safety review and applicable building approvals. The cylinder shown is a dummy visual prop, not a recommendation to transport a live LPG cylinder using an unverified mechanism.
