import { type Vec3, min, max } from "@core/math/vector";
import { print, type Something } from '@engine/util';
import ShaderCode from '@engine/shaders/something.glsl';

export interface AABB {
  min: Vec3;
  max: Vec3;
}

export function doSomething(): Something {
  print("Doing something :shrug:");
  print("Shader code:", ShaderCode);
  return {
    x: 1,
    y: 2,
  };
}

export function aabb(minPoint: Vec3, maxPoint: Vec3): AABB {
  print("[DEBUG] Constructing AABB...");
  return {
    min: min(minPoint, maxPoint),
    max: max(minPoint, maxPoint),
  };
}

export function intersects(a: AABB, b: AABB): boolean {
  return (
    a.min.x <= b.max.x && a.max.x >= b.min.x &&
    a.min.y <= b.max.y && a.max.y >= b.min.y &&
    a.min.z <= b.max.z && a.max.z >= b.min.z
  );
}

export function containsPoint(box: AABB, point: Vec3): boolean {
  return (
    point.x >= box.min.x && point.x <= box.max.x &&
    point.y >= box.min.y && point.y <= box.max.y &&
    point.z >= box.min.z && point.z <= box.max.z
  );
}

export function union(a: AABB, b: AABB): AABB {
  return {
    min: min(a.min, b.min),
    max: max(a.max, b.max),
  };
}
