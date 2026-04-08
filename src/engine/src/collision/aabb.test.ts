import { describe, test, expect } from 'vitest';
import { aabb } from './aabb';
import { vec3 } from '@core/math/vector';

describe("aabb", () => {
  test("can be constructed", () => {
    // Setup


    // Test
    const box = aabb(vec3(1, 5, 3), vec3(4, 2, 6));

    // Assert
    expect(box.min.x).toBe(1);
    expect(box.min.y).toBe(2);
    expect(box.min.z).toBe(3);
    expect(box.max.x).toBe(4);
    expect(box.max.y).toBe(5);
    expect(box.max.z).toBe(6);
  });
});
