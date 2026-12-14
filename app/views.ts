import {
  hillX,
  hillZ,
  gardenX,
  gardenZ,
  pond,
  bridge,
  bridgeHeight,
  terrace,
} from "./wing";
import * as T from "three";

type Pose = [number, number, number, number, number, number, number];
type Stop = { label: [string, string]; views: Pose[]; photos?: string[] };
// Eye (or orbit target), heading, downward tilt, orbit radius hint, vertical lens angle.
function hillside(
  u: number,
  y: number,
  v: number,
  heading: number,
  tilt: number,
  fov: number,
): Pose {
  return [hillX + u, y, hillZ + v, heading, tilt, 0, fov];
}
export const stops: Stop[] = [
  {
    label: ["Temple", "全景"],
    views: [
      [1, 2.4, 0, 0.48, 0.55, 32, 48],
      [-15.25, 2.1, 1.25, 0.12, 0.87, 56, 49],
      [1, 2, 0, 0.04, 1.47, 30, 45],
      [-31, 1.9, 1, 0.21, 0.91, 36, 44],
    ],
  },
  {
    label: ["Forecourt", "前庭"],
    views: [
      [12.5, 1.55, 6, 1.5, 0.1, 0, 70],
      [5.25, 1.48, 4.25, -1.9, 0.11, 0, 58],
      [0, 1.67, 15.75, 0, -0.08, 0, 68],
    ],
    photos: ["127319"],
  },
  {
    label: ["Entrance", "宫门"],
    views: [
      [0, 1.62, 7, 0, -0.04, 0, 64],
      [-4.7, 1.62, 5, -0.7, -0.04, 0, 65],
      [2.5, 1.65, 2.4, 0.33, 0, 0, 62],
    ],
  },
  {
    label: ["Prayer hall", "大殿"],
    views: [
      [0.6, 1.62, -1.9, -0.1, 0.03, 0, 60],
      [-3.1, 1.59, -3, -0.37, 0.03, 0, 61],
      [3.3, 1.72, -3, 0.44, 0.03, 0, 58],
    ],
    photos: ["127320", "127321", "127320"],
  },
  {
    label: ["Main altar", "主神坛"],
    views: [
      [-1.85, 1.7, -4, -0.17, 0.02, 0, 64],
      [0, 1.72, -7.39, 0, -0.14, 0, 65],
      [2.15, 1.71, -7.4, 0.67, -0.14, 0, 57],
    ],
    photos: ["127321"],
  },
  {
    label: ["Votive lights", "光明灯"],
    views: [
      [4.56, 1.6, -5.4, -0.49, 0, 0, 54],
      [5.81, 1.7, -5.96, -0.088, -0.11, 0, 51],
      [3.82, 1.69, -7.42, -1.19, -0.12, 0, 62],
    ],
    photos: ["127320"],
  },
  {
    label: ["Garden", "庭园"],
    views: [
      [gardenX + 9.3, 1.61, gardenZ - 20.1, Math.PI / 2 - 0.21, 0.042, 0, 68],
      [gardenX + 3.73, 1.57, gardenZ - 20.8, Math.PI / 2 - 0.06, 0.015, 0, 59],
      [gardenX + 4.7, 1.6, gardenZ - 24.15, Math.PI / 2 - 0.119, 0.09, 0, 61],
      [gardenX + 9.06, 1.65, gardenZ - 16.98, 2.92 - Math.PI / 2, 0.03, 0, 69],
    ],
    photos: ["walk-8", "walk-163", "walk-158", "walk-6"],
  },
  {
    label: ["Koi pond", "锦鲤池"],
    views: [
      hillside(33.37, 1.65, 9.42, 0.35, 0.095, 68),
      hillside(31.8, 1.65, 8.62, 0.1, 0.048, 62),
      hillside(35.27, 1.64, 7.13, 1.21, 0.26, 61),
      hillside(bridge.u, 1.65, 8.96, 0, 0.12, 63),
    ],
    photos: ["walk-16", "walk-20", "walk-16", "walk-15"],
  },
  {
    label: ["Grotto", "石洞"],
    views: [
      hillside(35.44, 1.65, 3.42, 0.125, 0.02, 68),
      hillside(33.28, 1.65, 8.67, 0.019, -0.09, 62),
      hillside(terrace.lower, 1.65, 4.05, 0, -0.19, 63),
      hillside(39.09, 1.65, 5.06, 0.43, -0.294, 67),
    ],
    photos: ["walk-36", "walk-23", "walk-51", "walk-43"],
  },
  {
    label: ["Terrace", "观景台"],
    views: [
      hillside(32.38, 5.83, -8.54, -1.446, -0.09, 67),
      hillside(terrace.descent + 0.21, 5.83, -7.43, Math.PI - 0.051, 0.411, 65),
      hillside(terrace.descent, 3.36, -1.27, Math.PI - 0.13, 0.295, 63),
      hillside(terrace.upper, 3.74, -2.79, 0, -0.29, 68),
      hillside(terrace.lower, 3.17, -1.34, -0.36, 0.099, 67),
    ],
    photos: ["walk-86", "walk-139", "walk-145", "walk-77", "walk-54"],
  },
];

export function frameCamera(
  cam: T.PerspectiveCamera,
  pose: Pose,
  zoom: number,
  compound = false,
  leftGrounds = false,
) {
  const [x, y, z, yaw, pitch, orbit, lens] = pose;
  const upright = compound && cam.aspect < 0.92;
  cam.rotation.set(
    -Math.min(1.56, pitch + (upright ? 0.22 : 0)),
    yaw,
    0,
    "YXZ",
  );
  const aspect = cam.aspect;
  // Fit the projected corners from the current angle rather than guessing a distance for phones.
  const degrees = T.MathUtils.radToDeg;
  const base = orbit
    ? lens
    : Math.min(
        lens + Math.max(0, 1.25 - aspect) * 31,
        degrees(2 * Math.atan(1.65 / aspect)),
      );
  cam.fov = orbit ? base : T.MathUtils.clamp(base * zoom, 18, 104);
  let radius = 0;
  if (orbit) {
    const inv = cam.quaternion.clone().invert();
    const slope = Math.tan(T.MathUtils.degToRad(cam.fov / 2));
    const p = new T.Vector3();
    for (const px of leftGrounds
      ? [-43.2, -19.8]
      : compound
        ? [-45.6, 15.5]
        : [-9, 11])
      for (const py of [0, leftGrounds ? 8.4 : 10])
        for (const pz of leftGrounds
          ? [-17.2, 19.2]
          : compound
            ? [-17.2, 19.2]
            : [-11, 11]) {
          p.set(px - x, py - y, pz - z).applyQuaternion(inv);
          radius = Math.max(
            radius,
            p.z +
              Math.max(
                Math.abs(p.x) / (0.91 * slope * aspect),
                Math.abs(p.y) / (0.84 * slope),
              ),
          );
        }
    radius *= zoom;
  }
  cam.position
    .set(0, 0, radius)
    .applyQuaternion(cam.quaternion)
    .add(new T.Vector3(x, y, z));
  cam.updateProjectionMatrix();
  cam.updateMatrixWorld();
}

// Ground height for foot travel. Null means a wall, water, furnishing or unwalkable edge.
export function floorAt(x: number, z: number): number | null {
  const a = Math.abs(x);
  if (a < 7.17 && z < 0.58 && z > -10.68) {
    if (z < -8.64 || a > 6.48 || (a > 3.25 && z > -0.18)) return null;
    if (
      (z < -5.72 && z > -7.31 && a < 4.35) ||
      (a < 1.02 && z < -3.39 && z > -5.72)
    )
      return null;
  }
  // Garden plinth, shed and boundary.
  const along = gardenZ - z,
    across = x - gardenX;
  if (Math.abs(along - 23.24) < 1.58 && Math.abs(across - 0.68) < 0.8)
    return null;
  if (along >= 16 && along <= 27.68 && Math.abs(across) < 1.12) return null;
  if (along > 15.7 && along < 37 && across < -2.92) return null;
  if (along > 9.76 && along < 15.85 && across < 0.5) return null;
  const u = x - hillX,
    v = z - hillZ;
  const t = (bridge.v - v) / bridge.half;
  if (Math.abs(t) <= 1) {
    const lane = Math.abs(u - bridge.u);
    if (lane < 0.56) return bridgeHeight(t);
    if (lane < 0.84) return null;
  }
  if (((u - pond.u) / pond.width) ** 2 + ((v - pond.v) / pond.depth) ** 2 < 1)
    return null;
  const { height, edge, descent, run, lower, upper } = terrace;
  if (u < 27 || u > 43.48 || v < -12.1 || v > edge + run) return 0;
  if (v <= edge) {
    if (u > 40.53 || u < 27.43 || v < -11.55) return u > 41 ? 0 : null;
    if (
      Math.hypot(u - 30.12, v + 7.4) < 0.78 ||
      Math.hypot(u - 34.75, v + 6.22) < 1.33
    )
      return null;
    for (let j = 0; j < 6; j++) {
      const a = (j * Math.PI) / 3;
      const dx = u - 38.45,
        dz = v + 9.27;
      if (Math.hypot(dx - 1.77 * Math.cos(a), dz - 1.77 * Math.sin(a)) < 0.31)
        return null;
      // Timber benches span the rear facets.
      if (j >= 2) {
        const n = a + Math.PI / 6;
        if (
          Math.abs(dx * Math.cos(n) + dz * Math.sin(n) - 1.53) < 0.22 &&
          Math.abs(dz * Math.cos(n) - dx * Math.sin(n)) < 0.91
        )
          return null;
      }
    }
    return height;
  }
  if (Math.abs(u - descent) < 0.76)
    return (
      (height / 22) *
      T.MathUtils.clamp(Math.ceil((edge + run - v) / (run / 22)), 0, 22)
    );
  if (v <= -2.42 && v >= -3.28 && u > upper - 0.68 && u < lower + 0.73)
    return height / 2;
  if (Math.abs(u - upper) < 0.71 && v < -3.28)
    return (
      height / 2 +
      0.19 * T.MathUtils.clamp(Math.ceil((-3.28 - v) / 0.32), 0, 11)
    );
  if (Math.abs(u - lower) < 0.71 && v > -2.42)
    return 0.19 * T.MathUtils.clamp(Math.ceil((1.1 - v) / 0.32), 0, 11);
  if (Math.abs(u - 35) < 1.04 && v > -3.39)
    return 0.16 * T.MathUtils.clamp(Math.ceil((1.41 - v) / 0.2), 0, 3);
  if (u > 30.49 && u < 33.49 && v < 2.04) return null;
  if (v < 1.27 || Math.abs(u - descent) < 1.09) return null;
  return 0;
}
