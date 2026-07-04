/** Random float in [min, max). */
export function rand(min, max) {
  return min + Math.random() * (max - min);
}

/** Random integer in [min, max]. */
export function randInt(min, max) {
  return Math.floor(rand(min, max + 1));
}

/** Random element of an array. */
export function pick(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}
