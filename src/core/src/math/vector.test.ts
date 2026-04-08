import { describe, test, expect } from 'vitest';
import { vec3 } from './vector';

describe("vector", () => {
  test("can be constructed", () => {
    // Setup


    // Test
    const v = vec3(1, 2, 3);

    // Assert
    expect(v.x).toBe(1);
    expect(v.y).toBe(2);
    expect(v.z).toBe(3);
  });
});
