import * as THREE from "three";

/** A closed rounded rectangle for drei's Line, centred on 0. */
export const pill = (w: number, h: number, r = h / 2): [number, number, number][] => {
  const points: [number, number, number][] = [];
  const corners = [[w / 2 - r, h / 2 - r, 0], [-w / 2 + r, h / 2 - r, 1], [-w / 2 + r, -h / 2 + r, 2], [w / 2 - r, -h / 2 + r, 3]];
  for (const [x, y, quarter] of corners) {
    for (let i = 0; i <= 6; i++) {
      const a = (quarter + i / 6) * Math.PI / 2;
      points.push([x + r * Math.cos(a), y + r * Math.sin(a), 0]);
    }
  }
  points.push(points[0]);
  return points;
};

/** The same outline as a filled shape, for a pill's backing. */
export const pillShape = (w: number, h: number) => new THREE.Shape(pill(w, h).map(([x, y]) => new THREE.Vector2(x, y)));
