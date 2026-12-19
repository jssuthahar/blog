function hash(input) {
  let h = 2166136261;
  for (let i = 0; i < input.length; i++) {
    h ^= input.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}
const VIEW_MIN = 380;
const VIEW_MAX = 1480;
const REACTION_MIN = 1;
const REACTION_MAX = 9;
const between = (seed, min, max) => min + hash(seed) % (max - min + 1);
function viewBaseline(slug) {
  return between(`views:${slug}`, VIEW_MIN, VIEW_MAX);
}
function reactionBaseline(slug, key) {
  return between(`reaction:${slug}:${key}`, REACTION_MIN, REACTION_MAX);
}
function reactionBaselines(slug, keys) {
  return Object.fromEntries(keys.map((k) => [k, reactionBaseline(slug, k)]));
}

export { reactionBaselines as r, viewBaseline as v };
