// JavaScript/WebAssembly boundary for the browser game.
// Replace this module's deterministic fallback with generated WASM exports when compiled.
export const GOAL = 1_000_000_000_000;

export function collect(balance, amount) {
  const safeBalance = Math.max(0, balance);
  const safeAmount = Math.max(0, amount);
  return Math.min(GOAL, safeBalance + safeAmount);
}
