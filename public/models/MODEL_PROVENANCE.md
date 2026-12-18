# Hero model provenance — ferrari.glb

- Subject: Ferrari 458 Spider (convertible), modelled prancing-horse badges included.
- File: `public/models/ferrari.glb` — 1,681,572 bytes, md5
  `402c3b0057403fa7b6ecfc7c65af2d74`, binary glTF 2.0, generator FBX2glTF,
  Draco-compressed (`KHR_draco_mesh_compression` required).
- Geometry: 358,788 tris / 337,834 verts; true metre scale (4.534 m long,
  2.65 m wheelbase, 2.257 m wide incl. mirrors, 1.236 m high; origin at ground).
- Materials as shipped: no textures, uniform metallic 0.2 / roughness 0.8,
  opaque glass.

## Source verification (2026-12-11)

The file was downloaded again from
`https://raw.githubusercontent.com/mrdoob/three.js/master/examples/models/gltf/ferrari.glb`
and its md5 (`402c3b0057403fa7b6ecfc7c65af2d74`) is **byte-identical** to the
copy in this repository. The upstream three.js repository is MIT-licensed;
however, no separate licence/credit paperwork for this specific model asset
was found in the upstream repo, and Ferrari trademark rights in a commercial
dealer site are likewise unaddressed.

**STATUS: DEMONSTRATION ONLY.** Before any commercial production use, either
(a) obtain/record upstream model licence and trademark clearance, or
(b) replace this asset with a model vouched under a recorded licence.
Do not present this vehicle as available inventory; site listings are
labelled as demonstration/sample content.

## How the site uses it

- `src/components/hero/Automotive3D.tsx` loads the GLB (Draco decoder served
  from `public/draco/`), normalises framing from its bounding box, and applies
  a code-side per-material pass: clearcoat paint, transparent glass, rough
  tires, metallic chrome, emissive lights — lit by studio lightformers plus
  a shadow-casting key light and contact shadows.
- The hero photograph (`/images/hero/hero-car.jpg`, Porsche 911 GT3 RS,
  CC BY-SA 4.0 — see `public/images/vehicles/CREDITS.json`) remains the LCP
  image and the fallback for no-WebGL, reduced-motion and load failure; the
  3D layer fades in over it and dims it to a backdrop once rendered.
- Optimisation backlog: <=150k tris / <=1 MB (Meshopt preferred over Draco),
  prune hidden interior detail.
