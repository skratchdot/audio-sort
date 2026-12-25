// Original source is for the editor only, never for executing built-in sorts.
// Keep this separate so the worker does not bundle readable source strings.
import binaryInsertion from "./algorithms/binary-insertion.mjs?raw";
import bitonic from "./algorithms/bitonic.mjs?raw";
import bubble from "./algorithms/bubble.mjs?raw";
import cocktailShaker from "./algorithms/cocktail-shaker.mjs?raw";
import comb from "./algorithms/comb.mjs?raw";
import gnome from "./algorithms/gnome.mjs?raw";
import heap from "./algorithms/heap.mjs?raw";
import insertion from "./algorithms/insertion.mjs?raw";
import oddEven from "./algorithms/odd-even.mjs?raw";
import pancake from "./algorithms/pancake.mjs?raw";
import quick from "./algorithms/quick.mjs?raw";
import selection from "./algorithms/selection.mjs?raw";
import shell from "./algorithms/shell.mjs?raw";
import threeWayQuick from "./algorithms/three-way-quick.mjs?raw";

export const sources = Object.freeze({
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
