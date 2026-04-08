export function print(...args: unknown[]): void {
  console.log(`[${new Date().toISOString()}]`, ...args);
}

export interface Something {
  x: number;
  y: number;
}
