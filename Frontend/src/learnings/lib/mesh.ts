import type { MeshVariant } from "@/learnings/content/academy-page";

/** Stable list of mesh poster keys (must stay in sync with MeshGradient palettes). */
export const MESH_VARIANTS: MeshVariant[] = [
  "aurora",
  "lagoon",
  "meadow",
  "ember",
  "citrus",
  "iris",
  "sky",
  "rose",
  "tide",
  "haze",
];

/** Deterministic variant pick — safe on server and client. */
export function meshFor(seed: string): MeshVariant {
  let hash = 0;
  for (let i = 0; i < seed.length; i += 1) {
    hash = (hash * 31 + seed.charCodeAt(i)) % 997;
  }
  return MESH_VARIANTS[hash % MESH_VARIANTS.length];
}
