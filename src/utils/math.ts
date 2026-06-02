import { Vertex } from './carModel';

export interface Point2D {
  x: number;
  y: number;
  depth: number; // useful for depth sorting or glowing intensity
}

// Rotate vertex around X axis (pitch)
export function rotateX(vertex: Vertex, angle: number): Vertex {
  const cos = Math.cos(angle);
  const sin = Math.sin(angle);
  return {
    x: vertex.x,
    y: vertex.y * cos - vertex.z * sin,
    z: vertex.y * sin + vertex.z * cos,
    part: vertex.part
  };
}

// Rotate vertex around Y axis (yaw)
export function rotateY(vertex: Vertex, angle: number): Vertex {
  const cos = Math.cos(angle);
  const sin = Math.sin(angle);
  return {
    x: vertex.x * cos + vertex.z * sin,
    y: vertex.y,
    z: -vertex.x * sin + vertex.z * cos,
    part: vertex.part
  };
}

// Rotate vertex around Z axis (roll)
export function rotateZ(vertex: Vertex, angle: number): Vertex {
  const cos = Math.cos(angle);
  const sin = Math.sin(angle);
  return {
    x: vertex.x * cos - vertex.y * sin,
    y: vertex.x * sin + vertex.y * cos,
    z: vertex.z,
    part: vertex.part
  };
}

// Perspective projection: maps 3D (X, Y, Z) to 2D (X, Y) relative to viewport width & height
export function project(
  vertex: Vertex,
  width: number,
  height: number,
  fov: number = 400,
  cameraZ: number = 3.5
): Point2D {
  // Translate coordinate along camera depth
  const adjustedZ = vertex.z + cameraZ;

  // Avoid division by zero
  const zDepth = adjustedZ <= 0.1 ? 0.1 : adjustedZ;

  // Scale based on depth and FOV
  const scale = fov / zDepth;

  // Center projected points on canvas
  const projectedX = (vertex.x * scale) + (width / 2);
  const projectedY = (-vertex.y * scale) + (height / 2); // Flip Y to match canvas top-left origin

  return {
    x: projectedX,
    y: projectedY,
    depth: zDepth
  };
}

// Linear interpolation helper
export function lerp(start: number, end: number, amt: number): number {
  return (1 - amt) * start + amt * end;
}

// Clamp helper
export function clamp(val: number, min: number, max: number): number {
  return Math.min(Math.max(val, min), max);
}
