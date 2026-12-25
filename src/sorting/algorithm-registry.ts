import binaryInsertion from "./algorithms/binary-insertion.mjs";
import bitonic from "./algorithms/bitonic.mjs";
import bubble from "./algorithms/bubble.mjs";
import cocktailShaker from "./algorithms/cocktail-shaker.mjs";
import comb from "./algorithms/comb.mjs";
import gnome from "./algorithms/gnome.mjs";
import heap from "./algorithms/heap.mjs";
import insertion from "./algorithms/insertion.mjs";
import oddEven from "./algorithms/odd-even.mjs";
import pancake from "./algorithms/pancake.mjs";
import quick from "./algorithms/quick.mjs";
import selection from "./algorithms/selection.mjs";
import shell from "./algorithms/shell.mjs";
import threeWayQuick from "./algorithms/three-way-quick.mjs";

// Stable IDs shared by the UI and worker. Custom edits live in a separate catalog.
export const algorithms = Object.freeze({
  "binary-insertion": binaryInsertion,
  bitonic,
  bubble,
  "cocktail-shaker": cocktailShaker,
  comb,
  gnome,
  heap,
  insertion,
  "odd-even": oddEven,
  pancake,
  quick,
  selection,
  shell,
  "three-way-quick": threeWayQuick,
});
for (const algorithm of Object.values(algorithms)) Object.freeze(algorithm);
