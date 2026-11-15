/**
 * Plush material (Material Refinement 1.2, variant B "balanced", chosen over A "soft" and
 * C "fluffy" in a side-by-side studio comparison; see docs/material-1.2/).
 * Velvet base: sheen-driven softness, low specular and a faint filtered pile normal map.
 * Fuzz: a few fibre shells that show mostly at grazing angles (the silhouette), with fibres that
 * fade to their average once smaller than ~2 px, so there is no procedural grain.
 */
export type PlushPreset={normal:number;sheenRoughness:number;shells:number;length:number;rim:number;strength:number};
export const PLUSH:{momo:PlushPreset;cat:PlushPreset}={
 momo:{normal:.14,sheenRoughness:.48,shells:3,length:.022,rim:2.4,strength:.7},
 cat:{normal:.14,sheenRoughness:.42,shells:3,length:.018,rim:2.2,strength:.75},
};
