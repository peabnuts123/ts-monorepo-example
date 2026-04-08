export function print(...args: unknown[]): void {
  console.log(`[${new Date().toISOString()}] (core)`, ...args);
}
