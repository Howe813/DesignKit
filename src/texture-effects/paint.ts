import * as lattice from "./lattice.js";
import * as facets from "./facets.js";
import * as floral from "./floral.js";
import * as bands from "./bands.js";
import type { Scene } from "./field.js";
import type { TextureKey } from "./catalog.js";

export const paint: Record<TextureKey, (scene: Scene) => void> = {
  ...lattice,
  ...facets,
  ...floral,
  ...bands,
};
