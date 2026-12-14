import {
  hillX,
  hillZ,
  gardenX,
  gardenZ,
  pond,
  bridge as span,
  bridgeHeight,
  terrace,
} from "./wing";
import * as T from "three";
import { inscriptions } from "./lettering";
// Each part is baked into one of two vertex buffers so the roof can be lifted independently.
export function grounds() {
  // Typed buffers keep the mobile memory peak close to the actual mesh size.
  const batch = (size: number) => ({
    positions: new Float32Array(size * 9),
    colors: new Float32Array(size * 9),
    length: 0,
  });
  const base = batch(110000),
    roofs = batch(41000);
  let group = base,
    seed = 121;
  const rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  type V = [number, number, number];
  const red = 0xc83224,
    scarlet = 0xeb4032,
    deep = 0x741c12,
    gold = 0xf5ac39,
    cream = 0xffde92,
    black = 0x39251f,
    stone = 0xdac6ab,
    jade = 0x176b66,
    clay = 0xe77423;
  const colors = new Map<number, T.Color>();
  function tri(a: V, b: V, c: V, n: number) {
    let rgb = colors.get(n);
    if (!rgb) {
      rgb = new T.Color(n);
      colors.set(n, rgb);
    }
    if (group.length + 9 > group.positions.length) {
      const next = batch(Math.ceil(group.length / 6));
      next.positions.set(group.positions);
      next.colors.set(group.colors);
      group.positions = next.positions;
      group.colors = next.colors;
    }
    for (const p of [a, b, c]) {
      const i = group.length;
      group.positions.set(p, i);
      group.colors[i] = rgb.r;
      group.colors[i + 1] = rgb.g;
      group.colors[i + 2] = rgb.b;
      group.length += 3;
    }
  }
  function quad(a: V, b: V, c: V, d: V, n: number) {
    tri(a, b, c, n);
    tri(a, c, d, n);
  }
  const geometries = new Map<string, T.BufferGeometry>();
  function solid(
    type: "box" | "orb" | "cyl" | "leaf",
    x: number,
    y: number,
    z: number,
    w: number,
    h: number,
    d: number,
    c: number,
    tilt = 0,
  ) {
    // Small details have limited screen area, especially on phones.
    const small = Math.max(w, d) < 0.12;
    const key = type + (small ? "-small" : "");
    let g = geometries.get(key);
    if (!g) {
      const raw =
        type === "box"
          ? new T.BoxGeometry()
          : type === "orb"
            ? new T.SphereGeometry(1, small ? 6 : 10, small ? 4 : 7)
            : type === "cyl"
              ? new T.CylinderGeometry(1, 1, 1, small ? 6 : 14)
              : new T.DodecahedronGeometry(1);
      g = raw.index ? raw.toNonIndexed() : raw;
      geometries.set(key, g);
    }
    const p = g.attributes.position,
      cs = Math.cos(tilt),
      sn = Math.sin(tilt);
    function v(i: number): V {
      return [
        x + p.getX(i) * w * cs - p.getY(i) * h * sn,
        y + p.getY(i) * h * cs + p.getX(i) * w * sn,
        z + p.getZ(i) * d,
      ];
    }
    for (let j = 0; j < p.count; j += 3) tri(v(j), v(j + 1), v(j + 2), c);
  }
  const box = (
    x: number,
    y: number,
    z: number,
    w: number,
    h: number,
    d: number,
    c: number,
    a = 0,
  ) => solid("box", x, y, z, w, h, d, c, a);
  const cyl = (
    x: number,
    y: number,
    z: number,
    r: number,
    h: number,
    c: number,
    a = 0,
  ) => solid("cyl", x, y, z, r, h, r, c, a);
  const orb = (
    x: number,
    y: number,
    z: number,
    w: number,
    h: number,
    d: number,
    c: number,
  ) => solid("orb", x, y, z, w, h, d, c);
  // A band, diagonal or brace connecting two points, with constant depth.
  function brace(a: V, b: V, width: number, col: number) {
    const d = new T.Vector3(b[0] - a[0], b[1] - a[1], b[2] - a[2]).normalize();
    const u = d
      .clone()
      .cross(
        Math.abs(d.z) > 0.9 ? new T.Vector3(1, 0, 0) : new T.Vector3(0, 0, 1),
      )
      .normalize()
      .multiplyScalar(width / 2);
    const v = d.clone().cross(u);
    function corners(p: V) {
      return [
        [1, 1],
        [-1, 1],
        [-1, -1],
        [1, -1],
      ].map(
        ([i, j]): V => [
          p[0] + u.x * i + v.x * j,
          p[1] + u.y * i + v.y * j,
          p[2] + u.z * i + v.z * j,
        ],
      );
    }
    const start = corners(a),
      end = corners(b);
    for (let i = 0; i < 4; i++) {
      const j = (i + 1) % 4;
      quad(start[i], start[j], end[j], end[i], col);
    }
    quad(start[3], start[2], start[1], start[0], col);
    quad(end[0], end[1], end[2], end[3], col);
  }
  function roof(y: number, z: number, w: number, d: number, h: number) {
    group = roofs;
    function con(u: number, v: number, s: number): V {
      return [
        u * w * (1 - v * 0.3),
        y + h * (v ** 1.65 + 0.36 * Math.pow(u, 8) * (1 - 0.64 * v)),
        z + s * d * (1 - v),
      ];
    }
    const N = Math.floor(w * 4);
    for (const sign of [-1, 1]) {
      for (let i = -N; i < N; i++) {
        const x = i / N,
          t = (i + 1) / N;
        for (let j = 0; j < 8; j++) {
          const a = j / 8,
            b = (j + 1) / 8;
          const v1 = con(x, a, sign),
            v2 = con(t, a, sign),
            v3 = con(t, b, sign),
            v4 = con(x, b, sign);
          quad(v1, v2, v3, v4, i % 2 ? clay : 0xca5016);
          const ridge = (v: V): V => [v[0] + 0.05, v[1] + 0.055, v[2]];
          quad(v1, ridge(v1), ridge(v4), v4, 0xf8a33d);
        }
        const p = con(x, 0, sign),
          q = con(t, 0, sign);
        for (const [a, b, c] of [
          [0, 0.13, gold],
          [0.13, 0.33, deep],
          [0.33, 0.41, gold],
        ]) {
          quad(
            [p[0], p[1] - a, p[2]],
            [q[0], q[1] - a, q[2]],
            [q[0], q[1] - b, q[2]],
            [p[0], p[1] - b, p[2]],
            c,
          );
        }
      }
      for (const edge of [-1, 1])
        for (let j = 0; j < 8; j++) {
          const p = con(edge, j / 8, sign),
            q = con(edge, (j + 1) / 8, sign);
          quad(p, q, [q[0], y - 0.32, q[2]], [p[0], y - 0.32, p[2]], red);
          const high = (v: V): V => [v[0], v[1] + 0.15, v[2]];
          quad(p, q, high(q), high(p), gold);
        }
      for (const edge of [-1, 1]) {
        let [x, yy, zz] = con(edge, 0, sign);
        for (let i = 0; i < 7; i++)
          orb(
            x + edge * i * 0.1,
            yy + i * i * 0.021,
            zz + sign * i * 0.035,
            0.18 - i * 0.014,
            0.19,
            0.12,
            i < 4 ? gold : jade,
          );
      }
      box(sign * w * 0.35, y + h + 0.09, z, w * 0.71, 0.3, 0.37, deep);
      box(sign * w * 0.35, y + h + 0.26, z, w * 0.71, 0.08, 0.41, gold);
      for (let i = 0; i < 21; i++) {
        const t = i / 20,
          x = sign * w * (0.14 + 0.56 * t),
          yy = y + h + 0.36 + h * (0.19 * Math.sin(t * 7) + 0.34 * t);
        orb(x, yy, z, 0.03 * w, 0.16, 0.14, jade);
        orb(x, yy + 0.12, z, 0.09, 0.12, 0.08, gold);
        if (!i) {
          orb(x, yy + 0.14, z, 0.28, 0.29, 0.21, gold);
          orb(x, yy + 0.2, z + 0.2, 0.06, 0.06, 0.04, black);
        }
      }
    }
    orb(0, y + h + 0.66, z, 0.34, 0.37, 0.33, gold);
    group = base;
  }
  function lantern(x: number, y: number, z: number, r = 0.32) {
    cyl(x, y + r * 1.6, z, 0.017, r * 1.4, black);
    orb(x, y, z, r, r * 1.15, r, scarlet);
    for (const s of [-1, 1]) cyl(x, y + s * r, z, r * 0.58, 0.11, gold);
    cyl(x, y - r * 1.48, z, r * 0.125, 0.32, gold);
  }
  function column(x: number, z: number, h: number, r = 0.21) {
    cyl(x, h * 0.5, z, r, h, red);
    for (const y of [0.09, 0.22, h - 0.22, h - 0.09])
      cyl(x, y, z, r * (y === 0.09 ? 1.35 : 1.14), 0.13, gold);
  }
  function inscription(
    text: string,
    x: number,
    y: number,
    z: number,
    h: number,
    ink: number,
    vertical = false,
  ) {
    [...text].forEach((char, index) => {
      const shift = (index - (text.length - 1) / 2) * h * 1.13;
      const glyph = atob(inscriptions[char]);
      const point = (i: number): V => [
        x + (vertical ? 0 : shift) + ((glyph.charCodeAt(i) - 128) * h) / 252,
        y -
          (vertical ? shift : 0) +
          ((glyph.charCodeAt(i + 1) - 128) * h) / 252,
        z,
      ];
      for (let i = 0; i < glyph.length; i += 6)
        tri(point(i), point(i + 2), point(i + 4), ink);
    });
  }
  // Paving, grounds and a ring of foliage
  box(-15, -0.37, 0, 70, 0.6, 51, 0x89945c);
  box(-30.65, -0.06, 0.75, 30.3, 0.12, 40.5, 0xb9b5a9);
  for (let i = 0; i < 30; i++) {
    const z = gardenZ - 16.6 - i * 0.88;
    box(gardenX - 5.8, 0.046, z, 0.25, 0.1, 0.88, i % 2 ? 0xb62b22 : 0xe7b339);
  }
  // Tree shadows and a narrow grassy verge at the far end of the temple grounds.
  for (const x of [-46.6, 16]) box(x, -0.021, 1, 2, 0.056, 41, 0x75804c);
  box(0, -0.062, 1, 31, 0.12, 35, 0xc9b9a5);
  for (let i = -7; i <= 7; i++)
    box(i * 2, 0.001, 1, 0.017, 0.009, 35, 0xa59885);
  for (let i = -8; i <= 9; i++)
    box(0, 0.001, i * 2, 31, 0.009, 0.016, 0xa89b8b);
  for (let i = 0; i < 55; i++) {
    let x = 17 - rand() * 59,
      z = rand() * 41 - 20;
    if (i < 35) x = i % 2 ? -47.55 - rand() * 0.8 : 16.8 + (rand() - 0.5) * 2.5;
    else {
      z = i < 50 ? -18 - rand() * 3 : 21;
      if (x < -14) z += z < 0 ? -4 : 3;
    }
    if (Math.abs(x) < 8 && z > 0) continue;
    solid("leaf", x, -0.092, z, 2.45, 0.086, 1.96, 0x57643e);
    const h = 2 + rand() * 3;
    cyl(x, h / 2, z, 0.15, h, 0x674432);
    for (let j = 0; j < 8; j++) {
      let a = j * 2.4;
      solid(
        "leaf",
        x + Math.sin(a) * (x < -41 ? 0.64 : 1.4),
        h + rand() * 1.8,
        z + Math.cos(a) * 1.2,
        (1.25 + rand()) * (x < -41 ? 0.85 : 1),
        1 + rand() * 1.3,
        1.55,
        [0x44633e, 0x799348, 0x355640, 0x566f3c, 0x8e994f][
          Math.floor(rand() * 5)
        ],
      );
    }
  }
  // Main hall and tiled inner ceiling
  box(0, 0.035, -5, 14, 0.07, 11, 0x863926);
  for (let i = -6; i <= 6; i++) box(i, 0.071, -5, 0.015, 0.004, 11, 0x74331c);
  for (let i = -10; i <= 0; i++) box(0, 0.071, i, 14, 0.004, 0.016, 0x74331c);
  box(0, 0.076, -6.7, 8.5, 0.003, 1.78, 0x662c1b);
  box(0, 0.076, -4.7, 1.86, 0.003, 2.46, 0x662c1b);
  box(0, 0.076, -8.9, 11.8, 0.003, 0.56, 0x622716);
  box(0, 2, -10.4, 14, 4, 0.22, red);
  for (const s of [-1, 1]) {
    box(s * 6.9, 2, -5, 0.2, 4, 10.8, 0xe9a437);
    box(s * 5.35, 2, 0.2, 3.3, 4, 0.22, 0xe9a437);
    for (const x of [4.3, 5.35, 6.4]) {
      box(s * x, 2.05, 0.36, 0.86, 2.13, 0.16, deep);
      for (let j = -2; j <= 2; j++)
        box(s * x + j * 0.16, 2.1, 0.45, 0.045, 2, 0.055, gold);
      for (let j = -3; j <= 3; j++)
        box(s * x, 2.1 + j * 0.27, 0.45, 0.83, 0.04, 0.055, gold);
    }
    column(s * 3.63, 0.45, 4.3, 0.29);
    for (let j = 0; j < 88; j++) {
      const a = j * 0.19;
      orb(
        s * 3.63 + Math.cos(a) * 0.29,
        0.3 + j * 0.042,
        0.45 + Math.sin(a) * 0.29,
        0.062,
        0.075,
        0.062,
        j % 12 === 0 ? jade : gold,
      );
    }
  }
  group = roofs;
  box(0, 4, -5, 14.2, 0.18, 11, stone);
  for (let x = -6; x <= 6; x++) box(x, 3.9, -5, 0.024, 0.03, 11, 0x967966);
  for (let i = -10; i <= 0; i++) box(0, 3.9, i, 14, 0.03, 0.024, 0x967966);
  for (const x of [-4, -1, 2, 5])
    for (const z of [-8, -4, -1]) box(x, 3.87, z, 1.12, 0.05, 0.2, 0xfffee8);
  group = base;
  for (const s of [-1, 1]) {
    for (let j = 0; j < 7; j++) {
      box(6.76 * s, 1.97, -0.9 - j * 1.3, 0.09, 2.32, 0.93, deep);
      box(6.7 * s, 1.97, -0.9 - j * 1.3, 0.06, 2.18, 0.8, red);
      for (let k = 0; k < 4; k++)
        box(6.66 * s, 2.68 - 0.45 * k, -0.9 - j * 1.3, 0.03, 0.21, 0.21, gold);
    }
  }
  box(0, 4.2, 0.46, 14.7, 0.49, 0.55, jade);
  for (const h of [4, 4.42]) box(0, h, 0.46, 14.8, 0.07, 0.65, gold);
  for (let i = -7; i <= 7; i++)
    box(i, 4.21, 0.77, 0.21, 0.22, 0.05, gold, 0.785);
  roof(4.8, -5, 8.3, 6.8, 2.5);
  group = roofs;
  box(0, 6.64, -5, 10.3, 1.4, 6.2, deep);
  for (const s of [-1, 1])
    for (let i = -5; i <= 5; i++) box(i, 6.8, -5 + s * 3.14, 0.18, 1, 0.2, red);
  group = base;
  roof(7.49, -5, 6.3, 3.91, 1.75);
  // Canopy, red pillars and temporary awning
  group = roofs;
  // Pitched corrugated canopy, as visible at the end of the walk.
  for (const side of [-1, 1]) {
    box(4.54 * side, 4.18, 6, 9.16, 0.1, 10.6, 0x8c8981, -0.122 * side);
    for (const z of [1.2, 4.45, 7.7, 10.95]) {
      box(4.54 * side, 4.08, z, 9.16, 0.13, 0.081, 0x47312d, -0.122 * side);
      for (let i = 0; i < 9; i++) {
        const y = 4.61 - i * 0.12;
        brace([side * i, 3.51, z], [side * i, y, z], 0.04, black);
        brace([side * i, y, z], [side * (i + 1), 3.51, z], 0.052, black);
      }
    }
  }
  box(0, 4.77, 6, 0.21, 0.12, 10.65, 0x6f5141);
  for (let i = -36; i <= 36; i++)
    box(i * 0.25, 4.79 - Math.abs(i) * 0.0307, 6, 0.04, 0.045, 10.6, 0x999588);
  box(0, 3.64, 11.32, 18.27, 0.2, 0.08, black);
  box(0, 3.53, 11.32, 18.27, 0.04, 0.08, 0xac652c);
  // Shade cast by the metal canopy
  box(0.65, 0.011, 5.53, 18.32, 0.006, 9.82, 0xa3988d);
  for (let i = 0; i <= 10; i++) box(0, 3.55, 1 + i, 18.1, 0.12, 0.08, black);
  for (let i = -8; i <= 8; i += 4) box(i, 3.48, 6, 0.1, 0.16, 10.4, black);
  // Temporary red tent on the right of the hall, viewed from beneath.
  const awning = 0xb92e22,
    edge = 0x8f251f;
  for (const side of [-1, 1]) {
    const x = 12 + 3 * side;
    quad(
      [x, 3.04, 1.1],
      [12, 4.25, 1.1],
      [12, 4.25, 10.9],
      [x, 3.04, 10.9],
      awning,
    );
    box(x, 3.0, 6, 0.065, 0.06, 9.85, black);
    for (let j = 0; j < 140; j++) {
      const point = (n: number): V => [
        x,
        2.81 + 0.065 * Math.cos((n * Math.PI) / 5),
        1.1 + 0.07 * n,
      ];
      const a = point(j),
        b = point(j + 1);
      quad(a, b, [x, 3.04, b[2]], [x, 3.04, a[2]], edge);
    }
    for (let j = 0; j < 6; j++) {
      const z = 1.1 + 1.96 * j;
      brace([x, 3.01, z], [12, 4.22, z], 0.037, black);
    }
    for (const z of [1.1, 10.9]) {
      tri([12, 4.25, z], [12, 2.86, z], [x, 2.86, z], awning);
      brace([x, 2.39, z], [x - side * 0.83, 3.31, z], 0.04, black);
    }
  }
  for (const z of [1.2, 10.95]) {
    box(0, 3.22, z, 17.9, 0.055, 0.06, black);
    for (let j = -16; j < 16; j++)
      brace(
        [j * 0.54, j % 2 ? 3.22 : 3.5, z],
        [(j + 1) * 0.54, j % 2 ? 3.5 : 3.22, z],
        0.029,
        black,
      );
  }
  group = base;
  for (const x of [-8, -4, 4, 8])
    for (const z of [1.2, 10.95]) column(x, z, 3.55);
  column(-8, 6, 3.55);
  for (const z of [1.1, 10.9])
    for (const x of [9, 15]) cyl(x, 1.52, z, 0.032, 3.04, black);
  for (const x of [-6, -3, 3, 6]) lantern(x, 2.98, 1.4, 0.3);
  // Yellow chairs along the open side, with cutouts below the back rests.
  const yellow = 0xffba13;
  for (const x of [-5.6, -4.9, -2.7, -2.0, 1.2, 1.9]) {
    const z = 10.45 + rand() * 0.22;
    box(x, 0.46, z, 0.46, 0.055, 0.44, yellow);
    for (const side of [-1, 1]) {
      for (const sign of [-1, 1])
        brace(
          [x + 0.216 * side, 0.015, z + 0.21 * sign],
          [x + side * 0.18, 0.46, z + sign * 0.18],
          0.039,
          yellow,
        );
      brace(
        [x + side * 0.186, 0.46, z + 0.16],
        [x + side * 0.186, 0.88, z + 0.24],
        0.045,
        yellow,
      );
    }
    box(x, 0.82, z + 0.233, 0.42, 0.18, 0.045, yellow);
    for (let i = -1; i <= 1; i++)
      brace(
        [x + i * 0.086, 0.46, z + 0.16],
        [x + i * 0.086, 0.8, z + 0.233],
        0.021,
        yellow,
      );
  }
  // Ground offering on a circular cloth, ringed with tangerines.
  const cx = 10.17,
    cz = 5.86;
  cyl(cx, 0.031, cz, 0.68, 0.019, deep);
  cyl(cx, 0.045, cz, 0.66, 0.011, scarlet);
  for (let j = 0; j < 12; j++) {
    const a = (j * Math.PI) / 6;
    orb(
      cx + 0.575 * Math.cos(a),
      0.1,
      cz + 0.575 * Math.sin(a),
      0.059,
      0.057,
      0.059,
      0xf89923,
    );
  }
  cyl(cx, 0.066, cz, 0.25, 0.03, cream);
  solid("leaf", cx, 0.22, cz, 0.108, 0.16, 0.106, 0xd98e25);
  for (let i = 0; i < 9; i++) {
    const a = i * 2.41;
    tri(
      [cx - 0.036, 0.3, cz - 0.025],
      [cx + 0.038, 0.3, cz + 0.038],
      [cx + 0.09 * Math.cos(a), 0.43 + rand() * 0.13, cz + 0.098 * Math.sin(a)],
      i % 2 ? 0x516830 : 0x799140,
    );
  }
  // Folding red divider at the doorway.
  box(6.1, 1.07, 1.72, 2, 0.06, 0.07, deep);
  for (let j = 0; j < 2; j++) {
    const x = 5.6 + j;
    box(x, 1.23, 1.67, 0.97, 1.54, 0.043, red);
    brace([x - 0.46, 0.47, 1.704], [x + 0.46, 1.96, 1.704], 0.043, scarlet);
    box(x, 0.09, 1.68, 0.06, 0.045, 0.65, deep);
    box(x, 0.28, 1.68, 0.05, 0.4, 0.05, deep);
  }
  // Arched altar, stepped shelves and side altars
  box(0, 1.02, -10.24, 4.46, 2, 0.06, 0x4b302a);
  const arc = (a: number, r: number): V => [
    r * Math.cos(a),
    1.65 + r * 0.79 * Math.sin(a),
    -10.16,
  ];
  for (let i = 0; i < 36; i++) {
    let a = (i * Math.PI) / 36,
      b = ((i + 1) * Math.PI) / 36;
    tri([0, 1.65, -10.16], arc(a, 2.24), arc(b, 2.24), 0x4b302a);
    quad(arc(a, 2.24), arc(b, 2.24), arc(b, 2.33), arc(a, 2.33), black);
  }
  for (const s of [-1, 1]) {
    box(s * 2.285, 1.28, -10.16, 0.09, 0.75, 0.1, black);
    box(s * 2.58, 2.1, -10.19, 0.28, 1.93, 0.045, scarlet);
    for (let i = 0; i < 7; i++)
      orb(s * 2.58, 1.36 + i * 0.246, -10.15, 0.096, 0.105, 0.012, gold);
  }
  box(0, 0.56, -9.52, 11.7, 1.02, 1.37, red);
  box(0, 1.1, -9.47, 11.72, 0.12, 1.51, stone);
  box(0, 1.32, -9.79, 11.68, 0.36, 0.7, 0xd2bcb4);
  for (let j = -15; j <= 15; j++) {
    orb(
      j * 0.21,
      1.241,
      -8.94,
      0.102,
      0.06,
      0.113,
      j % 2 ? 0xe06479 : 0xd14553,
    );
    cyl(j * 0.21, 1.18, -8.94, 0.1, 0.029, jade);
  }
  box(0, 1.48, -9.81, 1.22, 0.53, 0.64, stone);
  function statue(x: number, y: number, z: number, k: number, c: number) {
    const figure = (
      u: number,
      v: number,
      w: number,
      r: number,
      h: number,
      d: number,
      col: number,
    ) => orb(x + u * k, y + v * k, z + w * k, r * k, h * k, d * k, col);
    const shade = c === black ? 0x714c2f : 0xca8e3b;
    const stand = Math.abs(x) < 1.1 || x === 34.75,
      sage = x === 0 || x === 34.75,
      halo = x === 4.21;
    const v = (a: number, b: number, d: number): V => [
      x + a * k,
      y + b * k,
      z + d * k,
    ];
    box(x, y + 0.05 * k, z, 0.66 * k, 0.1 * k, 0.48 * k, black);
    box(x, y + 0.112 * k, z, 0.628 * k, 0.032 * k, 0.45 * k, shade);
    if (halo) {
      figure(0, 1, -0.115, 0.294, 0.39, 0.045, shade);
      figure(0, 1, -0.062, 0.25, 0.335, 0.023, deep);
      for (let i = 0; i < 17; i++) {
        const a = (i * Math.PI) / 16;
        figure(
          0.282 * Math.cos(a),
          1 + 0.364 * Math.sin(a),
          -0.09,
          0.025,
          0.044,
          0.028,
          gold,
        );
      }
    }
    if (stand) {
      for (const sign of [-1, 1]) {
        const foot = v(0.15 * sign, 0.16, 0.03);
        const knee = v(
          0.18 * sign,
          sign === 1 ? 0.46 : 0.32,
          sign === 1 ? 0.16 : 0.03,
        );
        brace(foot, knee, 0.12 * k, black);
        brace(knee, v(0.086 * sign, 0.56, 0), 0.16 * k, c);
        figure(0.15 * sign, 0.16, 0.08, 0.086, 0.055, 0.138, shade);
      }
    } else {
      figure(0, 0.31, 0, 0.291, 0.194, 0.219, c);
      figure(0, 0.23, 0.07, 0.25, 0.035, 0.197, shade);
    }
    figure(0, 0.62, 0, 0.218, 0.312, 0.158, c);
    figure(0, 0.59, 0.123, 0.157, 0.181, 0.061, shade);
    figure(0, 0.625, 0.178, 0.086, 0.086, 0.017, c);
    figure(0, 0.625, 0.195, 0.04, 0.045, 0.009, shade);
    cyl(x, y + 0.459 * k, z, 0.227 * k, 0.055 * k, shade);
    for (const sign of [-1, 1]) {
      figure(0.213 * sign, 0.772, 0.007, 0.117, 0.082, 0.137, shade);
      const elbow = v(0.314 * sign, sage && sign === 1 ? 1.117 : 0.52, 0.055);
      const hand = v(
        (sage && sign === 1 ? 0.055 : stand ? 0.255 : 0.111) * sign,
        sage && sign === 1 ? 1.17 : stand ? 0.72 : 0.46,
        0.205,
      );
      brace(v(0.23 * sign, 0.751, 0.035), elbow, 0.114 * k, c);
      brace(elbow, hand, 0.092 * k, shade);
      orb(...hand, 0.05 * k, 0.055 * k, 0.06 * k, 0xab683d);
      tri(
        v(sign * 0.11, 0.47, 0.214),
        v(sign * 0.264, 0.41, 0.136),
        v(sign * 0.26, 0.152, 0.204),
        c,
      );
      brace(
        v(sign * 0.11, 0.47, 0.214),
        v(sign * 0.26, 0.152, 0.204),
        0.018 * k,
        shade,
      );
    }
    if (sage)
      brace(
        v(-0.39, 0.14, -0.04),
        v(-0.188, 0.924, 0.208),
        0.027 * k,
        0x9b5727,
      );
    figure(0, 0.962, 0, 0.156, 0.183, 0.148, black);
    figure(
      0,
      0.948,
      0.092,
      0.114,
      0.143,
      0.093,
      c === black ? 0x533321 : 0xac612f,
    );
    for (const sign of [-1, 1]) {
      figure(0.047 * sign, 0.958, 0.18, 0.023, 0.009, 0.009, black);
      figure(0.128 * sign, 0.959, 0.079, 0.031, 0.052, 0.037, shade);
    }
    if (!stand && Math.abs(x) > 2) {
      const beard = halo ? 0xd9be89 : black;
      tri(
        v(-0.09, 0.895, 0.183),
        v(0.09, 0.895, 0.183),
        v(0.003, 0.55, 0.223),
        beard,
      );
      brace(
        v(0, 0.883, 0.19),
        v(0.003, 0.563, 0.223),
        0.021 * k,
        halo ? cream : 0x52372b,
      );
    }
    cyl(x, y + 1.069 * k, z, 0.167 * k, 0.052 * k, shade);
    figure(0, 1.126, 0, 0.14, 0.095, 0.123, c);
    for (let j = -2; j <= 2; j++)
      figure(
        j * 0.056,
        1.137 + 0.018 * (2 - Math.abs(j)),
        0.109,
        0.025,
        0.063,
        0.029,
        shade,
      );
    figure(0, 1.223, 0, 0.036, 0.049, 0.044, shade);
  }
  statue(0, 1.75, -9.86, 1.05, 0xb17726);
  for (const sign of [-1, 1]) {
    const palette =
      sign > 0
        ? [black, black, deep, 0x784023, 0x143831, 0x9a5e2f, black]
        : [deep, 0x664129, black, black, red, 0x22453f, 0x986128];
    for (const [j, x] of [0.87, 1.71, 2.86, 3.48, 4.21, 4.93, 5.48].entries()) {
      const height = [
        0.92,
        0.83,
        0.55,
        0.63,
        sign > 0 ? 1.16 : 0.66,
        0.63,
        0.54,
      ][j];
      if (sign > 0 && j === 4) box(x, 1.59, -9.8, 0.83, 0.18, 0.58, black);
      statue(
        x * sign,
        sign > 0 && j === 4 ? 1.68 : 1.5,
        -9.86,
        height,
        palette[j],
      );
    }
  }
  function banner(
    x: number,
    y: number,
    z: number,
    side: number,
    color: number,
  ) {
    const top: V = [x + side * 0.15, y + 1.25, z];
    const end: V = [x + side * 0.38, y + 0.32, z + 0.12];
    const foot: V = [x + 0.045 * side, y + 0.128, z];
    brace([x, y, z], top, 0.021, 0x7f5031);
    tri(top, end, foot, color);
    brace(top, end, 0.032, gold);
    brace(end, foot, 0.026, gold);
    tri(
      [x + 0.16 * side, y + 1.08, z + 0.02],
      [x + side * 0.316, y + 0.427, z + 0.119],
      [x + side * 0.116, y + 0.335, z + 0.02],
      cream,
    );
    for (let i = 0; i < 6; i++)
      box(
        end[0] - side * 0.052 * i,
        end[1] - 0.04 - i * 0.029,
        z + 0.12 - 0.02 * i,
        0.013,
        0.129,
        0.016,
        gold,
      );
  }
  for (const side of [-1, 1]) {
    banner(4.21 + side * 0.36, 1.205, -9.23, side, side > 0 ? jade : deep);
    for (let i = 0; i < 3; i++)
      banner(
        side * (5.77 + i * 0.33),
        1.12,
        -9.8 + 0.21 * i,
        side,
        [0x8b492e, 0x782c1e, 0x162d2a][i],
      );
  }
  function table(x: number, z: number, w: number, d: number, c: number) {
    box(x, 0.93, z, w, 0.11, d, c);
    for (const s of [-1, 1])
      for (const b of [-1, 1])
        box(
          x + s * (w / 2 - 0.11),
          0.47,
          z + b * (d / 2 - 0.1),
          0.09,
          0.92,
          0.09,
          c === red ? red : 0x63777c,
        );
  }
  table(0, -6.52, 8.4, 1.42, 0x984929);
  table(0, -4.64, 1.74, 2.22, red);
  function fruit(x: number, y: number, z: number) {
    cyl(x, y, z, 0.3, 0.04, cream);
    for (let j = 0; j < 7; j++)
      orb(
        x + Math.sin(j * 2.1) * 0.132,
        y + 0.1 + Math.floor(j / 3) * 0.126,
        z + Math.cos(j * 2.1) * 0.118,
        0.09,
        0.095,
        0.09,
        0xf59717,
      );
  }
  function incense(x: number, y: number, z: number) {
    cyl(x, y + 0.05, z, 0.211, 0.1, black);
    orb(x, y + 0.2, z, 0.32, 0.2, 0.32, 0x69432a);
    cyl(x, y + 0.32, z, 0.332, 0.043, gold);
    for (let j = -3; j <= 3; j++) {
      cyl(x + j * 0.039, y + 0.56, z, 0.009, 0.52, 0xfdd993, j * 0.048);
      orb(x + j * 0.026, y + 0.82, z, 0.012, 0.016, 0.012, scarlet);
    }
  }
  // Offerings on tiled shelves, with a darker front edge below the main arch.
  box(0, 1.103, -8.701, 4.66, 0.13, 0.052, 0x332c2b);
  for (let j = -11; j <= 11; j++)
    box(j * 0.5, 1.319, -9.43, 0.008, 0.339, 0.009, 0x846c62);
  for (const x of [-5.37, -4.59, -0.46, 2.83, 3.51, 4.91])
    fruit(x, 1.181, -9.12);
  for (const x of [-3.81, 5.62]) incense(x, 1.169, -9.15);
  for (let i = 0; i < 6; i++)
    box(
      0.72,
      1.192 + i * 0.061,
      -9.02,
      0.5,
      0.06,
      0.35,
      i % 2 ? 0xe6cd80 : 0xd5752e,
    );
  // Red candles, food trays, and paper offerings.
  for (const sign of [-1, 1]) {
    const x = sign * 0.72;
    cyl(x, 1.069, -6.59, 0.194, 0.17, black);
    cyl(x, 1.633, -6.59, 0.078, 1.113, scarlet);
    orb(x, 2.263, -6.59, 0.032, 0.086, 0.036, 0xffd93b);
    orb(x, 2.224, -6.55, 0.019, 0.042, 0.019, 0xffffe3);
    for (const h of [1.169, 1.214, 2.13]) cyl(x, h, -6.59, 0.086, 0.022, gold);
    for (let j = 0; j < 5; j++)
      box(
        sign * 3.52,
        1.023 + j * 0.079,
        -6.4,
        0.83,
        0.076,
        0.52,
        [cream, 0xe5cc7b, deep, gold, red][j],
      );
    const tx = sign * 0.294;
    cyl(tx, 1.015, -4.14, 0.24, 0.06, 0xbdc3bb);
    cyl(tx, 1.052, -4.14, 0.22, 0.019, 0xad8262);
  }
  for (let j = 0; j < 3; j++)
    box(0.421, 1.035 + j * 0.102, -5.08, 0.614, 0.093, 0.48, 0xe2d3b5);
  for (let i = 0; i < 6; i++)
    for (let j = 0; j < 5; j++)
      orb(
        0.177 + 0.097 * i,
        1.305,
        -5.263 + 0.093 * j,
        0.046,
        0.072,
        0.046,
        0xb82a22,
      );
  for (let j = 0; j < 6; j++)
    box(
      -0.352,
      1.017 + j * 0.066,
      -5.18,
      0.705 - j * 0.022,
      0.062,
      0.52,
      [deep, scarlet, cream][j % 3],
    );
  for (let i = 0; i < 7; i++)
    box(
      -0.51,
      1.005 + i * 0.032,
      -3.82,
      0.395,
      0.032,
      0.118,
      i % 2 ? yellow : red,
    );
  incense(0, 1, -6.27);
  fruit(1.45, 1, -6.55);
  for (let j = 0; j < 3; j++) {
    const x = -1.39 - 0.655 * j,
      z = -6.29;
    cyl(x, 1.05, z, 0.193, 0.117, black);
    orb(x, 1.22, z, 0.259, 0.193, 0.238, 0x543627);
    cyl(x, 1.353, z, 0.263, 0.046, 0xb98838);
    cyl(x, 1.262, z, 0.259, 0.072, red);
    orb(x, 1.27, z + 0.244, 0.094, 0.083, 0.042, scarlet);
    orb(x, 1.27, z + 0.285, 0.045, 0.05, 0.015, gold);
    for (const sign of [-1, 1])
      brace(
        [x, 1.26, z + 0.271],
        [x + 0.133 * sign, 0.996, z + 0.222],
        0.048,
        scarlet,
      );
    for (let i = 0; i < 15; i++) {
      const a = i * 2.41,
        r = 0.065 + 0.012 * i;
      const high: V = [
        x + Math.cos(a) * r * 1.34,
        1.595 + 0.16 * rand(),
        z + Math.sin(a) * r * 1.34,
      ];
      const left: V = [high[0] - 0.067, high[1] - 0.105, high[2] + 0.016];
      const right: V = [high[0] + 0.067, high[1] - 0.105, high[2] - 0.016];
      tri(
        [x + 0.54 * r * Math.cos(a), 1.328, z + 0.54 * r * Math.sin(a)],
        left,
        right,
        i % 3 ? 0xd5761a : deep,
      );
      tri(high, left, right, i % 2 ? gold : cream);
    }
  }
  // Wrapped baskets with arched handles.
  for (const x of [2.324, 3.126]) {
    cyl(x, 1.082, -6.85, 0.292, 0.178, 0xac4925);
    cyl(x, 1.181, -6.85, 0.31, 0.053, 0xcc9841);
    const handle = (a: number): V => [
      x + 0.309 * Math.cos(a),
      1.16 + 0.339 * Math.sin(a),
      -6.85,
    ];
    for (let i = 0; i < 12; i++)
      brace(
        handle((i * Math.PI) / 12),
        handle(((i + 1) * Math.PI) / 12),
        0.026,
        cream,
      );
    for (let i = -1; i <= 1; i++)
      box(
        x + i * 0.151,
        1.203,
        -6.829,
        0.146,
        0.152,
        0.22,
        i === 0 ? red : 0xda9a53,
        0.25 * i,
      );
  }
  // Bronze votive lamp. Recessed golden panes on a circular drum with a pagoda cap.
  box(6, 0.51, -8.1, 1, 0.91, 0.86, deep);
  box(6, 0.96, -8.1, 1.04, 0.055, 0.93, black);
  cyl(6, 1.65, -8.1, 0.361, 1.118, 0x42231a);
  const radial = (a: number, r: number, h: number): V => [
    6 + Math.sin(a) * r,
    h,
    -8.1 + Math.cos(a) * r,
  ];
  for (let i = 0; i < 8; i++)
    for (let j = 0; j < 16; j++) {
      const a = (j * Math.PI) / 8,
        y = 1.165 + i * 0.128;
      for (const [size, col] of [
        [0.055, 0xcc7a29],
        [0.043, 0xffc63d],
        [0.022, 0xffefaf],
      ]) {
        const half = size * 2.66,
          r = 0.394 - 0.2 * size;
        quad(
          radial(a - half, r, y - size),
          radial(a + half, r, y - size),
          radial(a + half, r, y + size),
          radial(a - half, r, y + size),
          col,
        );
      }
    }
  for (const y of [1.02, 1.082, 2.15, 2.204])
    cyl(6, y, -8.1, 0.398, 0.055, y === 1.082 || y === 2.15 ? 0xc08438 : black);
  for (let i = 0; i < 8; i++) {
    const a = (i * Math.PI) / 4;
    cyl(...radial(a, 0.25, 2.39), 0.018, 0.38, black);
    const cap = (n: number): V =>
      radial((n * Math.PI) / 8, n % 2 ? 0.394 : 0.46, n % 2 ? 2.531 : 2.607);
    for (let j = 0; j < 2; j++) {
      const b = cap(2 * i + j),
        c = cap(2 * i + j + 1);
      tri(b, c, [6, 2.78, -8.1], 0x251f1f);
      brace(b, c, 0.027, black);
    }
  }
  cyl(6, 2.795, -8.1, 0.056, 0.113, black);
  orb(6, 2.87, -8.1, 0.05, 0.058, 0.05, 0xab7028);
  // With the main altar ahead, the garden is to the left (negative X).
  // The statues face the lawn. The grotto faces across it at right angles.
  const gardenStart = base.length;
  let pondStart: number;
  {
    // Garden court and arched bridge from the temple walkthrough.
    const brass = 0xe7af42,
      gleam = 0xffdb72,
      plaster = 0xfffcf3,
      jade = 0x158961,
      log = 0x975237;
    const pi = Math.PI,
      sin = Math.sin,
      cos = Math.cos;
    // Grass, alternating painted kerbs, slotted drain.
    box(20.72, 0.014, 2.87, 9.15, 0.055, 6.02, 0x819858);
    box(21.7, 0.057, 0.04, 10.7, 0.06, 2.2, 0xcecabb);
    box(21.85, 0.013, -1.92, 12, 0.059, 2, 0xb6afa0);
    for (let i = 0; i < 7; i++)
      box(
        16.18,
        0.064,
        0.2 + i * 0.92,
        0.17,
        0.12,
        0.92,
        i % 2 ? 0xeebc31 : 0xb33629,
      );
    box(20.72, 0.01, 6.18, 9.13, 0.04, 0.34, 0x544d45);
    for (let i = 0; i < 91; i++)
      box(16.25 + i * 0.1, 0.035, 6.18, 0.041, 0.025, 0.34, 0x998f83);
    for (const v of [1.46, 5.92]) {
      const x = 15.86;
      cyl(x, 0.413, v, 0.219, 0.82, 0x764634);
      cyl(x, 3.25, v, 0.021, 5.84, 0x888e82);
      cyl(x, 5.02, v, 0.047, 0.36, brass);
      tri([x, 6.12, v], [x, 5.03, v], [x + 0.94, 5.49, v - 0.15], red);
      tri(
        [x, 5.96, v + 0.015],
        [x, 5.16, v + 0.015],
        [x + 0.73, 5.49, v - 0.11],
        brass,
      );
      for (const k of [-1, 0, 1])
        orb(
          x + k * 0.13,
          0.87,
          v + 0.05,
          0.08,
          0.072,
          0.09,
          k === 0 ? 0xd3331c : cream,
        );
    }
    for (const x of [16.1, 27.51, 29.2, 33.2]) {
      cyl(x, 1.86, -1.36, 0.03, 3.65, 0x505455);
      cyl(x, 3.69, -1.36, 0.195, 0.055, 0x242c30);
      cyl(x, 3.66, -1.36, 0.16, 0.02, plaster);
    }
    const shedStart = base.length;
    // Open shed beyond the sheep, roof ridge running away from the lawn.
    for (const side of [-1, 1]) {
      const e = 12.8 + side * 3.1;
      quad(
        [12.8, 3.7, -0.14],
        [e, 2.55, -0.14],
        [e, 2.55, -7],
        [12.8, 3.7, -7],
        0x656d66,
      );
      for (let j = 0; j <= 12; j++) {
        const x = 12.8 + (side * 3.1 * j) / 12,
          y = 3.7 - (1.15 * j) / 12;
        brace([x, y, -0.14], [x, y, -7], 0.043, 0x858985);
      }
      for (const v of [-0.48, -3.4, -6.74]) {
        box(e - side * 0.26, 1.31, v, 0.13, 2.62, 0.13, 0x513c2b);
        brace([12.8, 3.65, v], [e, 2.51, v], 0.11, 0x544837);
      }
      box(e - side * 0.21, 1.1, -4.85, 0.08, 2.2, 3.75, 0x856e59);
    }
    box(12.8, 2.55, -0.44, 6, 0.16, 0.12, 0x554630);
    box(12.8, 1.32, -6.77, 5.8, 2.65, 0.15, 0x545248);
    for (const x of [11.54, 14.15]) {
      cyl(x, 0.76, -2.1, 0.8, 0.084, 0xe4d7c8);
      cyl(x, 0.38, -2.1, 0.106, 0.76, 0x544837);
      for (const d of [-1, 1]) {
        box(x + d * 0.96, 0.46, -2.1, 0.48, 0.085, 0.48, plaster);
        box(x + d * 1.18, 0.72, -2.1, 0.058, 0.56, 0.48, plaster);
        for (const t of [-1, 1])
          for (const u of [-1, 1])
            box(
              x + d * 0.96 + t * 0.2,
              0.22,
              -2.1 + 0.19 * u,
              0.056,
              0.44,
              0.056,
              plaster,
            );
      }
    }
    for (let j = shedStart + 2; j < base.length; j += 3)
      base.positions[j] += 1.28;
    box(10.24, 1.99, 1.31, 0.125, 3.96, 0.115, 0x535354);
    box(10.24, 4, 1.31, 0.81, 0.11, 0.49, 0x474846);
    for (const s of [-1, 1])
      box(10.24 + s * 0.189, 3.88, 1.36, 0.28, 0.152, 0.23, 0xe7e0d6);
    for (let j = 0; j < 12; j++)
      box(8.55 + j * 0.15, 0.74, 1.29, 0.044, 1.49, 0.065, deep);
    for (const y of [0.12, 1.34]) box(9.37, y, 1.29, 1.78, 0.066, 0.071, red);
    // Narrow boundary behind the horse, sign and willow.
    for (let i = 0; i < 26; i++) {
      const x = 16.5 + i * 0.77;
      solid(
        "leaf",
        x,
        0.6,
        -3.37,
        0.71,
        0.73 + 0.45 * rand(),
        0.4,
        i % 2 ? 0x605937 : 0x667044,
      );
    }
    // Tree crowns, trailing willow sprays over the green animal plinth.
    for (const [x, z] of [
      [18.4, -1.96],
      [23.5, -3.51],
    ]) {
      cyl(x, 1.67, z, 0.15, 3.2, 0x655039);
      for (let j = 0; j < 12; j++) {
        const a = j * 2.4,
          h = 3.25 + rand() * 1.45,
          X = x + cos(a) * (x < 20 ? 1.9 : 1.14),
          Z = z + sin(a) * 1.22;
        brace([x, 1.75, z], [X, h, Z], 0.113, 0x654e35);
        solid(
          "leaf",
          X,
          h,
          Z,
          1.06,
          x < 20 ? 0.84 : 1.41,
          1.03,
          [0x455937, 0x506a35, 0x658141, 0x638349][j % 4],
        );
        if (x < 20)
          for (let k = 0; k < 13; k++) {
            const xx = X + rand() * 1.4 - 0.7,
              zz = Z + rand() * 1.24 - 0.62;
            tri(
              [xx - 0.13, h, zz],
              [xx + 0.13, h, zz + 0.1],
              [xx + 0.1, h - 0.6 - rand() * 1.98, zz + 0.12],
              [0x789249, 0x6d883f, 0x617832][k % 3],
            );
          }
      }
    }
    solid("leaf", 18.13, 0.32, 0, 2.04, 0.8, 1.04, 0x418676);
    box(18.12, 0.46, 0.855, 2.24, 0.57, 0.132, brass);
    box(18.12, 0.46, 0.93, 2.17, 0.49, 0.036, 0xa73223);
    for (let k = 0; k < 3; k++) {
      const x = 17.12 + k * 0.94,
        h = k === 1 ? 1.53 : 1.37;
      solid(
        "leaf",
        x,
        h,
        0,
        0.45,
        0.245,
        0.227,
        [0xe6cc99, 0xc39660, 0xe8dfbf][k],
      );
      for (const s of [-1, 1]) {
        for (const t of [-1, 1])
          brace(
            [x + s * 0.27, h - 0.04, t * 0.12],
            [x + s * 0.29, h - 0.54, t * 0.17],
            0.083,
            0xbe9f6a,
          );
        brace(
          [x + 0.29, h + 0.51, s * 0.084],
          [x + 0.21, h + 0.71, s * 0.125],
          0.043,
          0x734832,
        );
      }
      brace([x + 0.27, h, 0.01], [x + 0.34, h + 0.43, 0], 0.166, 0xdcc59b);
      solid(
        "leaf",
        x + 0.42,
        h + 0.4,
        0.016,
        0.227,
        0.129,
        0.139,
        0xf1d5a4,
        -0.27,
      );
    }
    // Guanyin on an open golden lotus. Fluted robe with scalloped hem.
    const gx = 21.12;
    cyl(gx, 0.14, 0, 0.855, 0.14, plaster);
    cyl(gx, 0.347, 0, 0.656, 0.34, brass);
    for (let k = 0; k < 24; k++) {
      const a = (k * pi) / 12,
        r = k % 2 ? 0.647 : 0.592;
      const petal = (da: number, dr: number, y: number): V => [
        gx + (r + dr) * sin(a + da),
        y,
        (r + dr) * cos(a + da),
      ];
      const l = petal(-0.245, 0.073, 0.48),
        rt = petal(0.245, 0.073, 0.48),
        top = petal(0, 0.038, k % 2 ? 0.68 : 0.81),
        mid = petal(0, 0.119, 0.475),
        foot = petal(0, -0.052, 0.245);
      tri(foot, mid, l, brass);
      tri(foot, rt, mid, 0xe6a32b);
      tri(l, mid, top, gleam);
      tri(mid, rt, top, brass);
    }
    orb(gx, 0.792, 0, 0.55, 0.345, 0.53, plaster);
    const rings = [
      [0.944, 0.393],
      [1.03, 0.657],
      [1.137, 0.684],
      [1.215, 0.536],
      [1.54, 0.368],
      [1.984, 0.273],
      [2.26, 0.328],
      [2.4, 0.187],
      [2.48, 0.141],
    ];
    const pleat = (i: number, j: number): V => {
      const a = (i * pi) / 18,
        [h, r] = rings[j],
        rr = r * (1 + 0.072 * cos(a * 9));
      return [
        gx + rr * sin(a),
        h + (j === 2 || j === 1 ? 0.053 * sin(a * 6) : 0),
        rr * cos(a) * 0.875,
      ];
    };
    for (let i = 0; i < 36; i++)
      for (let j = 0; j < rings.length - 1; j++)
        quad(
          pleat(i, j),
          pleat(i + 1, j),
          pleat(i + 1, j + 1),
          pleat(i, j + 1),
          j === 1 ? 0xffedba : i % 4 === 0 ? 0xeae4df : plaster,
        );
    orb(gx, 2.666, -0.158, 0.489, 0.49, 0.08, gleam);
    orb(gx, 2.646, -0.063, 0.304, 0.401, 0.212, plaster);
    orb(gx, 2.705, 0.008, 0.225, 0.28, 0.203, 0x392833);
    orb(gx, 2.65, 0.064, 0.192, 0.241, 0.174, 0xffe2ce);
    orb(gx, 2.569, 0.235, 0.052, 0.013, 0.009, 0xc2524c);
    for (const s of [-1, 1]) {
      orb(gx + s * 0.085, 2.67, 0.213, 0.044, 0.011, 0.012, 0x57332a);
      solid(
        "orb",
        gx + s * 0.344,
        1.98,
        0.121,
        0.15,
        0.492,
        0.18,
        plaster,
        0.225 * s,
      );
      brace(
        [gx + s * 0.406, 1.91, 0.16],
        [gx + s * 0.151, 2.12 + 0.125 * s, 0.351],
        0.121,
        0xffddbd,
      );
      solid(
        "orb",
        gx + s * 0.136,
        2.163 + 0.125 * s,
        0.365,
        0.06,
        0.12,
        0.044,
        0xffddbd,
        0.41 * s,
      );
      brace([gx + s * 0.166, 2.427, 0.13], [gx, 2.164, 0.302], 0.028, gleam);
      brace(
        [gx + s * 0.25, 2.731, 0.041],
        [gx + s * 0.375, 2.106, 0.107],
        0.11,
        plaster,
      );
    }
    const signStart = base.length;
    // Basalt sign with raised letters.
    const sx = 23.24;
    solid("leaf", sx, 0.913, 0, 1.29, 1.209, 0.51, 0x383947);
    solid("leaf", sx + 0.985, 0.685, 0.04, 0.539, 0.858, 0.481, 0x424350);
    solid("leaf", sx - 0.97, 0.458, 0.023, 0.511, 0.545, 0.45, 0x353846);
    box(sx, 0.87, 0.376, 1.58, 1.51, 0.22, 0x353543);
    const ink = 0xffda44;
    box(sx - 0.457, 1.162, 0.514, 0.087, 0.454, 0.056, ink);
    for (const s of [-1, 1]) {
      box(sx - 0.457, 1.162 + s * 0.204, 0.515, 0.22, 0.059, 0.056, ink);
      orb(sx + 0.073 + s * 0.162, 1.26, 0.513, 0.206, 0.194, 0.059, 0xe53128);
    }
    tri(
      [sx - 0.28, 1.221, 0.541],
      [sx + 0.073, 0.896, 0.541],
      [sx + 0.426, 1.221, 0.541],
      0xe53128,
    );
    const letters = [
      [
        [0, 0],
        [0, 1],
        [1, 1],
        [1, 0.51],
        [0, 0.51],
      ],
      [
        [0, 0],
        [0, 1],
        [1, 1],
        [1, 0],
        [1, 0.46],
        [0, 0.46],
      ],
      [
        [0, 1],
        [0, 0],
        [1, 0],
      ],
      [
        [0, 0],
        [0, 1],
        [1, 1],
        [1, 0],
        [0, 0],
      ],
      [
        [0, 0],
        [0, 1],
        [0, 0.5],
        [1, 0.5],
        [1, 1],
        [1, 0],
      ],
    ];
    letters.forEach((line, i) => {
      const p = ([u, v]: number[]): V => [
        sx - 0.644 + i * 0.274 + u * 0.192,
        0.362 + v * 0.398,
        0.526,
      ];
      for (let j = 1; j < line.length; j++)
        brace(p(line[j - 1]), p(line[j]), 0.056, ink);
    });
    inscription("欢迎光临", sx, 1.555, 0.531, 0.166, ink);
    inscription("巴罗", sx + 0.894, 0.59, 0.556, 0.244, 0xe697bd, true);
    for (let i = signStart + 2; i < base.length; i += 3)
      base.positions[i] += 0.68;
    box(sx, 0.055, 1.11, 3.14, 0.062, 0.62, 0xcac5b7);
    inscription("泰开羊三", 18.12, 0.46, 0.982, 0.348, gleam);
    // Gold rearing horse and coins.
    const horseStart = base.length;
    const hx = 26.68;
    box(hx, 0.183, 0, 1.62, 0.215, 0.974, 0x53525c);
    for (let i = 0; i < 7; i++)
      cyl(
        hx - 0.33 + 0.19 * sin(i),
        0.3 + 0.017 * i,
        0.2 + 0.162 * cos(i),
        0.122,
        0.033,
        brass,
      );
    solid("orb", hx + 0.025, 1.225, 0, 0.66, 0.3, 0.31, brass, -0.91);
    orb(hx + 0.321, 0.873, 0, 0.364, 0.336, 0.301, 0xd69b32);
    solid("orb", hx - 0.317, 1.797, 0, 0.18, 0.46, 0.228, brass, 0.33);
    solid("orb", hx - 0.506, 2.116, 0, 0.312, 0.166, 0.182, gleam, -0.061);
    for (const s of [-1, 1]) {
      solid(
        "leaf",
        hx - 0.365,
        2.32,
        s * 0.111,
        0.064,
        0.153,
        0.046,
        brass,
        -0.39,
      );
      orb(hx - 0.541, 2.159, s * 0.17, 0.029, 0.03, 0.024, 0x302735);
      const fz = 0.177 * s,
        knee: V = [hx + 0.23 + s * 0.118, 0.558, fz],
        knuckle: V = [hx - 0.583, 1.32 + 0.19 * s, fz];
      brace([hx + 0.242, 0.905, fz], knee, 0.137, brass);
      brace(knee, [hx + 0.324 + s * 0.139, 0.326, fz], 0.093, gleam);
      brace([hx - 0.204, 1.544, fz], knuckle, 0.133, brass);
      brace(knuckle, [hx - 0.898, 1.129 + 0.193 * s, fz], 0.091, gleam);
      box(
        hx - 0.908,
        1.123 + 0.193 * s,
        fz,
        0.128,
        0.132,
        0.107,
        0xd7a03b,
        0.61,
      );
    }
    solid("leaf", hx + 0.703, 0.65, 0, 0.145, 0.464, 0.147, 0xbd8028, 0.389);
    for (let i = horseStart + 2; i < base.length; i += 3)
      base.positions[i] -= 0.85;
    box(26.63, 0.066, -0.85, 2.12, 0.084, 1.28, 0xcac8bc);
    for (let i = gardenStart; i < base.length; i += 3) {
      const along = base.positions[i];
      base.positions[i] = gardenX + base.positions[i + 2];
      base.positions[i + 2] = gardenZ - along;
    }
    pondStart = base.length;
    // Pond. Tile normals always point upwards, with short ripple highlights.
    const water = (a: number, r: number): V => [
      pond.u + pond.width * r * sin(a),
      0.087,
      pond.v + pond.depth * r * cos(a),
    ];
    for (let i = 0; i < 48; i++) {
      const a = (i * pi) / 24,
        b = ((i + 1) * pi) / 24;
      for (let j = 0; j < 6; j++) {
        const r = j / 6;
        quad(
          water(a, r),
          water(a, r + 1 / 6),
          water(b, r + 1 / 6),
          water(b, r),
          [0x264d49, 0x244848, 0x254c49, 0x29504d, 0x274e4c][
            Math.floor(rand() * 5)
          ],
        );
      }
      const [X, Y, Z] = water(a, 1);
      solid(
        "leaf",
        X,
        Y + 0.02,
        Z,
        0.311,
        0.129 + rand() * 0.098,
        0.291,
        [0x948679, 0xab9982, 0x94897d, 0xbab1a4][i % 4],
      );
    }
    for (let i = 0; i < 160; i++) {
      const [X, Y, Z] = water(rand() * pi * 2, 0.885 * Math.sqrt(rand()));
      if (i < 88) {
        const a = rand() * pi * 2,
          s = 0.65 + rand() * 0.69;
        const fish = (d: number, w: number, h = 0): V => [
          X + s * (cos(a) * d - sin(a) * w),
          Y + 0.012 + h,
          Z + s * (sin(a) * d + cos(a) * w),
        ];
        const pc = [0xec7041, 0xcd653a, 0xfbe4ce, 0xcac1ad, 0xefa04c, 0x858675][
          i % 6
        ];
        const nose = fish(0.166, 0),
          tail = fish(-0.133, 0),
          fin = fish(0.042, -0.048),
          side = fish(0.042, 0.048),
          back = fish(-0.054, 0, 0.012);
        tri(nose, fin, back, pc);
        tri(nose, back, side, pc);
        tri(side, back, tail, i % 4 === 0 ? 0xf7e6cf : pc);
        tri(tail, back, fin, pc);
        tri(tail, fish(-0.213, 0.045), fish(-0.213, -0.045), pc);
      } else
        tri(
          [X - 0.09, Y + 0.014, Z],
          [X + 0.12, Y + 0.014, Z + 0.012],
          [X, Y + 0.014, Z - 0.012],
          0x64847c,
        );
    }
    // Shallow green arch from the garden paving to the landing at the rock garden.
    const bridge = (t: number, l: number, y: number): V => [
      span.u + l * 0.68,
      bridgeHeight(t) + y,
      span.v - t * span.half,
    ];
    for (let i = 0; i < 24; i++) {
      const a = i / 12 - 1,
        b = (i + 1) / 12 - 1;
      quad(
        bridge(a, -1, 0),
        bridge(a, 1, 0),
        bridge(b, 1, 0),
        bridge(b, -1, 0),
        i % 2 ? 0x968275 : 0x9f8a79,
      );
      for (const s of [-1, 1]) {
        quad(
          bridge(a, s, -0.246),
          bridge(a, s, 0.045),
          bridge(b, s, 0.045),
          bridge(b, s, -0.246),
          jade,
        );
        if (i % 4 === 0)
          brace(bridge(a, s, 0.021), bridge(a, s, 0.941), 0.104, log);
        if (i === 23)
          brace(bridge(b, s, 0.021), bridge(b, s, 0.941), 0.104, log);
        for (const h of [0.479, 0.891])
          brace(bridge(a, s, h), bridge(b, s, h), h > 0.5 ? 0.124 : 0.079, log);
      }
    }
    for (const s of [-1, 1]) {
      quad(
        bridge(-0.152, s * 1.026, 0.05),
        bridge(-0.12, s * 1.026, -0.255),
        bridge(0.12, s * 1.026, -0.255),
        bridge(0.152, s * 1.026, 0.05),
        0xa33622,
      );
      for (let i = -1; i <= 1; i++)
        brace(
          bridge(i * 0.061, s * 1.044, -0.173),
          bridge(i * 0.061, s * 1.044, -0.028),
          0.037,
          gleam,
        );
    }
  }
  {
    // Rocky shrine, terraced walkway and hilltop pavilion.
    const top = terrace.height,
      wood = 0x80503a,
      ochre = 0xe8bc50,
      cement = 0xc6bcaa;
    const rocks = [0x725c54, 0x796159, 0x594a49, 0x91776c, 0x746761, 0x674c46];
    function outcrop(
      x: number,
      y: number,
      z: number,
      w: number,
      h: number,
      d: number,
    ) {
      // Staggered irregular rings with a weathered, slightly projecting lip.
      const rings: V[][] = [];
      for (let i = 0; i < 5; i++) {
        const ring: V[] = [];
        for (let j = 0; j < 10; j++) {
          const a = ((j + rand() * 0.38) * Math.PI) / 5,
            r = [0.72, 1, 0.94, 0.68, 0.17][i] * (0.88 + 0.2 * rand());
          ring.push([
            x + w * r * Math.cos(a),
            y + h * ([-1, -0.38, 0.22, 0.76, 0.95][i] + 0.16 * rand()),
            z + d * r * Math.sin(a),
          ]);
        }
        rings.push(ring);
        if (i)
          for (let j = 0; j < 10; j++) {
            const k = (j + 1) % 10,
              prev = rings[i - 1];
            quad(
              prev[k],
              prev[j],
              ring[j],
              ring[k],
              rocks[Math.floor(rand() * rocks.length)],
            );
          }
      }
      for (let j = 0; j < 10; j++)
        tri(rings[4][j], rings[4][(j + 1) % 10], [x, y + h, z], 0x918178);
    }
    box(34, 2.04, -9.4, 14, 4.08, 5.2, 0x725d55);
    box(34, 4.13, -9.4, 14, 0.1, 5.2, cement);
    box(31.43, 1.65, -4.05, 4.2, 3.3, 5.7, 0x675457);
    box(35, 1.85, -6, 5.94, 3.7, 3.1, 0x6e5650);
    for (let i = 0; i < 5; i++) {
      outcrop(30.35 + i * 1.38, 1.83, -5.65, 1.16, 2.34, 1.94);
      if (i < 3) outcrop(30.25 + i * 1.19, 1.39, -2.75, 1.03, 2.26, 2.44);
    }
    for (const [x, y, z, w, h, d] of [
      [29.85, 0.89, -0.27, 0.61, 1.54, 1.31],
      [30.1, 1.97, -0.64, 0.97, 1.98, 1.37],
      [31, 0.65, 0.17, 1.41, 1.36, 1.26],
      [32.18, 0.7, 0.05, 1.12, 1.03, 1.31],
      [33.14, 1.36, -0.65, 0.76, 1.87, 1.52],
      [36.98, 1.31, -1.31, 0.87, 1.76, 2.14],
      [37.2, 1.52, -3.53, 0.9, 1.84, 1.55],
      [32.7, 2.15, -4.14, 1.46, 1.58, 1.32],
    ])
      outcrop(x, y, z, w, h, d);

    // Recessed vaulted passage and red/yellow semicircular steps.
    for (let i = 0; i < 3; i++) {
      const r = 1.73 - 0.2 * i,
        h = 0.16 * (i + 1);
      for (let j = 0; j < 16; j++) {
        const edge = (k: number, y: number): V => [
          35 - r * Math.cos((k * Math.PI) / 16),
          y,
          -0.32 + r * Math.sin((k * Math.PI) / 16),
        ];
        quad(
          edge(j, h - 0.16),
          edge(j + 1, h - 0.16),
          edge(j + 1, h),
          edge(j, h),
          i % 2 ? red : ochre,
        );
        tri(edge(j, h), edge(j + 1, h), [35, h, -0.32], cement);
      }
    }
    box(35, 0.24, -2.41, 3.1, 0.48, 4.2, cement);
    for (const x of [33.48, 36.52])
      box(x, 1.16, -2.38, 0.66, 2.32, 4.13, 0x87756b);
    for (let j = 0; j < 18; j++) {
      const edge = (k: number, z: number, outer = false): V => {
        const a = (k * Math.PI) / 18;
        return [
          35 - (outer ? 1.83 : 1.19) * Math.cos(a),
          2.12 + (outer ? 1.48 : 1.08) * Math.sin(a),
          z,
        ];
      };
      quad(
        edge(j, -0.32),
        edge(j + 1, -0.32),
        edge(j + 1, -4.56),
        edge(j, -4.56),
        rocks[j % 6],
      );
      quad(
        edge(j, -0.32),
        edge(j, -0.32, true),
        edge(j + 1, -0.32, true),
        edge(j + 1, -0.32),
        0xb09a85,
      );
      quad(
        edge(j, -0.32, true),
        edge(j, -4.56, true),
        edge(j + 1, -4.56, true),
        edge(j + 1, -0.32, true),
        rocks[(j + 2) % 6],
      );
    }
    // Painted bamboo by the arch.
    for (const s of [-1, 1])
      for (let t = 0; t < 2; t++) {
        const x = 35 + s * (1.45 + t * 0.22),
          z = -0.288 + t * 0.007;
        brace([x, 0.25, z], [x - s * 0.1, 2.21, z], 0.036, 0x49604a);
        for (let i = 0; i < 6; i++) {
          const y = 0.51 + i * 0.255,
            f = i % 2 ? 1 : -1,
            a = x - s * 0.05 * y;
          tri(
            [a, y, z + 0.03],
            [a + f * 0.21, y + 0.33, z + 0.03],
            [a + 0.08 * f, y + 0.21, z + 0.04],
            0x427855,
          );
        }
      }
    box(35, 0.7, -4.03, 1.89, 0.44, 0.67, 0x665446);
    box(35, 0.945, -4.03, 1.97, 0.055, 0.71, ochre);
    statue(35, 0.972, -4.06, 0.93, 0xb17d35);
    for (const x of [34.3, 35.7]) {
      cyl(x, 1.18, -3.87, 0.05, 0.42, red);
      orb(x, 1.44, -3.87, 0.032, 0.072, 0.035, cream);
    }
    // Guardian on a gilded ledge above the pond.
    solid("leaf", 31, 1.95, 0.04, 1.04, 0.25, 0.68, ochre);
    const fur = 0xd88a3f,
      stripe = 0x38241d;
    orb(31, 2.69, 0.06, 0.73, 0.35, 0.31, fur);
    for (const side of [-1, 1])
      for (const end of [-1, 1]) {
        const x = 31 + end * 0.46 + side * 0.055,
          z = 0.06 + side * 0.19;
        solid("orb", x, 2.42, z, 0.135, 0.34, 0.132, fur, end * 0.11);
        orb(x - 0.06, 2.178, z, 0.156, 0.086, 0.123, cream);
        for (let i = 0; i < 3; i++)
          cyl(x, 2.31 + 0.095 * i, z, 0.141, 0.033, stripe);
      }
    for (let i = 0; i < 9; i++) {
      const x = 30.47 + i * 0.13,
        y = 2.7 + 0.35 * Math.sqrt(1 - ((x - 31) / 0.73) ** 2);
      for (const s of [-1, 1]) {
        const a: V = [x - 0.04, y, 0.06],
          b: V = [x + 0.05, y, 0.06],
          c: V = [x + 0.067, y - 0.124, 0.06 + s * 0.27],
          d: V = [x - 0.023, y - 0.124, 0.06 + s * 0.27];
        quad(a, b, c, d, stripe);
        tri(c, d, [x - 0.024, 2.56 + (i % 2) * 0.1, 0.06 + s * 0.32], stripe);
      }
    }
    orb(30.39, 2.74, 0.23, 0.31, 0.31, 0.29, fur);
    for (const s of [-1, 1]) {
      orb(30.39 + s * 0.193, 2.955, 0.22, 0.092, 0.102, 0.065, stripe);
      orb(30.39 + s * 0.075, 2.655, 0.492, 0.103, 0.074, 0.071, 0xffebc4);
      orb(30.39 + s * 0.113, 2.798, 0.497, 0.036, 0.023, 0.021, stripe);
      for (let i = 0; i < 3; i++)
        tri(
          [30.39 + s * 0.224, 2.7 + i * 0.071, 0.439],
          [30.39 + s * 0.261, 2.75 + i * 0.071, 0.406],
          [30.39 + s * 0.139, 2.72 + i * 0.071, 0.494],
          stripe,
        );
    }
    orb(30.39, 2.707, 0.548, 0.051, 0.031, 0.033, stripe);
    for (let i = 0; i < 9; i++) {
      const tail = (n: number): V => [
        31.58 + 0.41 * Math.sin(n * 0.32),
        2.73 - 0.095 * n,
        0.1 + n * 0.04,
      ];
      brace(tail(i), tail(i + 1), 0.08, i % 2 ? fur : stripe);
    }
    // Auspicious red cartouche on the stone.
    function disk(x: number, y: number, z: number, r: number, col: number) {
      const p = (n: number): V => [
        x + r * Math.cos((n * Math.PI) / 16),
        y + r * Math.sin((n * Math.PI) / 16),
        z,
      ];
      for (let i = 0; i < 32; i++) tri([x, y, z], p(i), p(i + 1), col);
    }
    disk(31, 1.16, 1.49, 0.482, ochre);
    disk(31, 1.16, 1.494, 0.46, 0xb93829);

    // Gold animal beside the pool and the small projecting rock at the waterline.
    box(30.94, 0.152, 1.69, 0.65, 0.295, 0.47, 0x916345);
    solid("orb", 30.94, 0.492, 1.69, 0.315, 0.212, 0.181, ochre, -0.24);
    orb(30.714, 0.619, 1.71, 0.156, 0.149, 0.152, cream);
    for (const side of [-1, 1]) {
      orb(30.78, 0.759, 1.71 + side * 0.093, 0.072, 0.082, 0.041, ochre);
      orb(30.68, 0.686, 1.71 + side * 0.131, 0.024, 0.028, 0.018, black);
      orb(31.04, 0.386, 1.69 + side * 0.15, 0.171, 0.084, 0.079, ochre);
    }
    outcrop(32.32, 0.286, 1.17, 1.05, 0.615, 0.82);
    outcrop(32.41, 0.21, 1.51, 0.71, 0.2, 0.45);
    box(32.52, 0.57, 1.91, 0.837, 0.387, 0.048, red);
    for (const [i, n] of [10, 14, 8].entries())
      for (let k = 0; k < n; k++)
        box(
          32.53 + (k - n / 2) * 0.048,
          0.675 - i * 0.104,
          1.939,
          0.029,
          0.056 + Math.sin(i + k) * 0.012,
          0.009,
          cream,
        );
    // Two flights of painted steps and a small landing.
    function rail(
      x: number,
      z: number,
      y: number,
      X: number,
      Z: number,
      Y: number,
      n: number,
    ) {
      for (const h of [0.44, 0.88])
        brace([x, y + h, z], [X, Y + h, Z], 0.083, wood);
      for (let i = 0; i <= n; i++) {
        const t = i / n;
        cyl(
          x + t * (X - x),
          y + 0.45 + t * (Y - y),
          z + t * (Z - z),
          0.065,
          0.98,
          wood,
        );
      }
    }
    const { lower, upper, descent, edge, run } = terrace;
    for (let flight = 0; flight < 2; flight++) {
      const stair = flight ? upper : lower,
        rails = [stair - 0.88, stair + 0.88],
        z = 1.1 - flight * 4.38,
        y = flight * 2.09;
      for (let i = 0; i < 11; i++) {
        const h = y + (i + 1) * 0.19,
          p = z - 0.16 - i * 0.32;
        box(stair, h / 2 - 0.018, p, 1.87, h - 0.036, 0.32, 0x65534a);
        box(
          stair,
          h - 0.104,
          p + 0.161,
          1.87,
          0.174,
          0.012,
          i % 2 ? red : ochre,
        );
        box(stair, h - 0.019, p, 1.88, 0.038, 0.332, cement);
      }
      for (const x of rails) rail(x, z, y + 0.14, x, z - 3.52, y + 2.14, 3);
    }

    // The painted stairs are offset at the moon landing. Keep a level
    // cross path between the two flights, alongside the rabbit plinth.
    box(40.26, 1.045, -2.85, 6.32, 2.09, 0.86, 0x9e7f69);
    box(41.37, 1.045, -3.96, 4.1, 2.09, 1.36, 0x81695d);
    box(42.55, 1.045, -0.895, 1.74, 2.09, 3.05, 0x72544d);
    box(41.59, 1.1, -5.11, 4, 0.37, 0.14, 0xa79568);
    box(41.59, 1.6, -4.77, 4, 3.2, 0.2, 0xe6cd96);
    for (let j = 0; j < 13; j++)
      box(39.94 + j * 0.28, 3.54, -4.77, 0.055, 0.68, 0.06, black);
    box(41.59, 3.87, -4.77, 4, 0.095, 0.1, black);
    rail(upper - 0.88, -2.44, 2.09, lower - 0.88, -2.44, 2.09, 3);
    rail(upper + 0.88, -3.26, 2.09, 39.3, -3.26, 2.09, 1);
    // Plain concrete route down to the horse, with timber rails.
    for (let i = 0; i < 22; i++) {
      const step = run / 22,
        h = ((i + 1) * top) / 22,
        v = edge + run - step * (i + 0.5);
      box(descent, h / 2, v, 1.9, h, step, 0xa79c8a);
      box(
        descent,
        h - 0.02,
        v,
        1.94,
        0.04,
        step + 0.018,
        i % 3 ? 0xccc5b5 : 0xbfb9ac,
      );
    }
    for (const side of [-1, 1]) {
      const x = descent + 0.9 * side;
      rail(x, edge + run, 0.12, x, edge, top + 0.06, 8);
    }
    rail(descent + 0.9, -6.91, top, upper - 0.88, -6.91, top, 6);
    rail(upper + 0.88, -6.91, top, 40.8, -6.91, top, 2);
    rail(27.2, -6.91, top, 27.2, -11.8, top, 3);
    rail(27.2, -11.8, top, 40.8, -11.8, top, 8);
    rail(40.8, -11.8, top, 40.8, -6.91, top, 3);
    for (const x of [27.25, 32.12, 40.73]) {
      cyl(x, top + 1.78, -11.74, 0.034, 3.56, 0x464d50);
      cyl(x, top + 3.56, -11.74, 0.255, 0.052, 0x313637);
      cyl(x, top + 3.525, -11.74, 0.21, 0.021, cream);
    }
    // Rock facing on the exposed side of the lower flight.
    for (let i = 0; i < 4; i++) {
      outcrop(42.61, 0.91, 0.82 - i * 0.93, 0.87, 1.1, 0.71);
      outcrop(42.56, 0.32, 1.12 - i * 0.93, 0.86, 0.5, 0.65);
    }
    box(42.57, 2.086, -0.51, 1.69, 0.071, 3.36, cement);
    const pigStart = base.length;
    // Lucky pig on the pond side of the concrete descent.
    const pig = 29.52;
    cyl(pig, 0.48, 0.91, 0.47, 0.96, 0xc89446);
    orb(pig, 1.43, 0.91, 0.38, 0.54, 0.29, red);
    orb(pig, 1.92, 0.91, 0.32, 0.3, 0.28, 0xeeb083);
    orb(pig, 1.88, 1.165, 0.151, 0.094, 0.061, 0xf69179);
    cyl(pig, 2.17, 0.91, 0.239, 0.07, black);
    orb(pig, 2.21, 0.91, 0.153, 0.103, 0.149, black);
    for (const side of [-1, 1]) {
      orb(pig + 0.28 * side, 2.02, 0.9, 0.12, 0.139, 0.06, 0xe89c75);
      orb(pig + 0.12 * side, 1.99, 1.17, 0.027, 0.032, 0.022, black);
      orb(pig + 0.06 * side, 1.89, 1.222, 0.019, 0.022, 0.013, black);
      orb(pig + 0.31 * side, 1.49, 1.089, 0.13, 0.19, 0.12, ochre);
    }
    for (let i = pigStart + 2; i < base.length; i += 3)
      base.positions[i] -= 0.56;
    // The carved gold snake and coin cascade sit to the right of the cave.
    for (let i = 0; i < 4; i++)
      outcrop(
        37.95 + i * 0.37,
        1.1,
        -0.28 - i * 0.57,
        0.98,
        1.12 + i * 0.16,
        1.14,
      );
    for (let j = 0; j < 10; j++) {
      const x = 38.96 - j * 0.19,
        h = 0.24 + j * 0.263,
        v = 1.13 - j * 0.125;
      solid("leaf", x, h, v, 0.39, 0.21, 0.49, j % 2 ? ochre : gold);
      cyl(x, h + 0.16, v + 0.145, 0.17, 0.048, cream);
    }
    const cobraStart = base.length;
    for (let i = 0; i < 3; i++)
      orb(37.9, 2.1 + i * 0.14, 0.18, 0.43 - 0.06 * i, 0.14, 0.3, 0xb2893e);
    solid("orb", 37.86, 2.68, 0.13, 0.246, 0.49, 0.143, 0x9f793e, 0.23);
    orb(37.73, 3.07, 0.27, 0.213, 0.12, 0.211, ochre);
    for (let i = 0; i < 6; i++)
      brace(
        [37.78, 2.5 + i * 0.074, 0.27],
        [38.01 - i * 0.03, 2.5 + i * 0.074, 0.27],
        0.027,
        cream,
      );
    for (let i = cobraStart + 2; i < base.length; i += 3)
      base.positions[i] += 0.53;
    // Moon and rabbit side by side on the intermediate landing.
    box(42.48, 2.34, -3.89, 0.73, 0.51, 0.69, ochre);
    orb(42.48, 2.82, -3.86, 0.225, 0.27, 0.21, 0xebe0c6);
    orb(42.48, 3.12, -3.81, 0.173, 0.169, 0.153, 0xebe0c6);
    for (const sign of [-1, 1]) {
      solid(
        "orb",
        42.48 + sign * 0.09,
        3.37,
        -3.82,
        0.062,
        0.184,
        0.044,
        0xeee6d2,
        -sign * 0.28,
      );
      orb(42.48 + sign * 0.073, 3.14, -3.68, 0.019, 0.021, 0.018, black);
    }
    // Crescent moon sculpture on the landing.
    box(41.05, 2.28, -3.9, 0.88, 0.4, 0.76, 0xb55240);
    function moon(i: number, inner: boolean): V {
      const a = Math.PI * (i / 16 - 0.5);
      return [
        40.9 + (inner ? 0.38 : 0.63) * Math.cos(a),
        3.22 + 0.76 * Math.sin(a),
        -4.03,
      ];
    }
    for (let i = 0; i < 16; i++)
      quad(
        moon(i, false),
        moon(i + 1, false),
        moon(i + 1, true),
        moon(i, true),
        ochre,
      );
    solid("leaf", 41.15, 3, -3.82, 0.28, 0.66, 0.23, 0x34859e);
    orb(41.15, 3.57, -3.82, 0.132, 0.176, 0.125, 0xebc997);
    solid("leaf", 41.15, 3.4, -3.72, 0.089, 0.236, 0.124, 0xf3eede);
    for (const s of [-1, 1])
      brace(
        [41.15 + s * 0.11, 3.34, -3.82],
        [41.15 + s * 0.23, 3.1, -3.63],
        0.148,
        cream,
      );
    for (const [x, y, z] of [
      [30.12, top, -7.4],
      [39.9, top, -10.83],
      [30.06, 3.45, -3.31],
      [32.17, 2.86, -2.18],
    ]) {
      cyl(x, y + 0.76, z, 0.084, 1.58, wood);
      for (let j = 0; j < 4; j++) {
        const s = j % 2 ? 1 : -1;
        brace(
          [x, y + j * 0.31 + 0.5, z],
          [x + s * 0.28, y + 0.79 + j * 0.31, z],
          0.064,
          wood,
        );
        solid(
          "leaf",
          x + s * 0.24,
          y + 0.84 + j * 0.31,
          z,
          0.55 - j * 0.046,
          0.266,
          0.49,
          j % 2 ? 0x39613c : 0x456b33,
        );
      }
    }

    // Cloud base with the Great Sage above the shrine.
    cyl(34.75, 4.03, -6.22, 1.17, 0.59, 0xc9b487);
    for (let j = 0; j < 9; j++) {
      const a = (j * Math.PI * 2) / 9;
      orb(
        34.75 + 0.73 * Math.cos(a),
        4.38,
        -6.22 + 0.73 * Math.sin(a),
        0.375,
        0.195,
        0.35,
        j % 2 ? 0x80bace : 0xc3e2eb,
      );
    }
    statue(34.75, 4.39, -6.22, 1.82, 0xbd3c26);
    for (const side of [-1, 1]) {
      for (let i = 0; i < 13; i++) {
        const plume = (n: number): V => [
          34.75 + side * (0.12 + n * 0.091),
          6.54 + 0.18 * n - 0.01 * n * n,
          -6.27 - n * 0.061,
        ];
        brace(plume(i), plume(i + 1), 0.028, i % 2 ? black : ochre);
      }
    }
    // Six-sided pavilion with upturned tiled eaves.
    const point = (n: number, r: number, h: number): V => [
      38.45 + Math.cos((n * Math.PI) / 3) * r,
      top + h,
      -9.27 + Math.sin((n * Math.PI) / 3) * r,
    ];
    for (let j = 0; j < 6; j++) {
      cyl(...point(j, 1.77, 1.31), 0.135, 2.62, red);
      for (const h of [0.11, 2.41])
        cyl(...point(j, 1.77, h), 0.165, 0.125, ochre);
      brace(point(j, 1.77, 2.56), point(j + 1, 1.77, 2.56), 0.208, deep);
      if (j > 1)
        brace(point(j, 1.77, 0.42), point(j + 1, 1.77, 0.42), 0.25, 0x925342);
      const tile = (u: number, t: number): V => {
        const r = 2.49 * (1 - t),
          h = 2.72 + 1.4 * t * t + 0.22 * Math.pow(2 * u - 1, 4) * (1 - t),
          a = point(j, r, h),
          b = point(j + 1, r, h);
        return [a[0] * (1 - u) + b[0] * u, a[1], a[2] * (1 - u) + b[2] * u];
      };
      for (let k = 0; k < 12; k++) {
        const a = k / 12,
          b = (k + 1) / 12;
        for (let i = 0; i < 4; i++) {
          const p = i / 4,
            q = (i + 1) / 4;
          quad(
            tile(a, p),
            tile(a, q),
            tile(b, q),
            tile(b, p),
            k % 2 ? 0x28405c : 0x324d6b,
          );
          if (k === 0) brace(tile(a, p), tile(a, q), 0.096, 0x1b324b);
        }
        brace(tile(a, 0), tile(b, 0), 0.097, 0x293a52);
      }
      tri(
        point(j, 2.29, 2.66),
        point(j + 1, 2.29, 2.66),
        [38.45, top + 2.66, -9.27],
        stone,
      );
    }
    cyl(38.45, top + 4.1, -9.27, 0.105, 0.32, 0x293a52);
    orb(38.45, top + 4.29, -9.27, 0.112, 0.139, 0.112, ochre);
    box(38.45, top + 2.31, -7.69, 1.31, 0.45, 0.104, ochre);
    box(38.45, top + 2.31, -7.625, 1.24, 0.4, 0.04, deep);
    for (const x of [29.25, 33.21, 36.7]) {
      cyl(x, top + 0.21, -11.21, 0.29, 0.42, jade);
      cyl(x, top + 0.44, -11.21, 0.446, 0.068, stone);
      disk(x, top + 0.58, -11.68, 0.443, ochre);
      box(x, top + 0.58, -11.666, 0.19, 0.19, 0.044, wood);
      for (let i = 0; i < 28; i++) {
        const rim = (j: number): V => [
          x + 0.406 * Math.sin((j * Math.PI) / 14),
          top + 0.58 + 0.406 * Math.cos((j * Math.PI) / 14),
          -11.666,
        ];
        brace(rim(i), rim(i + 1), 0.018, deep);
      }
    }
  }
  inscription("佛缘", 31, 1.16, 1.51, 0.334, cream, true);
  // Shallow stone apron joining the end of the arch to the shrine steps.
  box(32.42, 0.024, 2.31, 6.12, 0.052, 1.04, 0xcbc5b7);
  // Small clipped trees along the crown of the hill.
  for (const [u, y, v] of [
    [31.26, 3.68, -5.25],
    [32.91, 3.51, -3.57],
    [36.38, 3.55, -5.51],
    [29.31, 1.42, -1.86],
  ]) {
    cyl(u, y + 0.64, v, 0.067, 1.38, 0x76533b);
    for (let k = 0; k < 4; k++) {
      const dx = (k % 2 ? 1 : -1) * 0.21;
      brace(
        [u, y + 0.19 + k * 0.285, v],
        [u + dx, y + 0.41 + k * 0.285, v],
        0.066,
        0x76533b,
      );
      solid(
        "leaf",
        u + dx,
        y + 0.48 + k * 0.285,
        v,
        0.458 - 0.041 * k,
        0.21,
        0.32,
        k % 2 ? 0x476129 : 0x325732,
      );
    }
  }
  // The pond, grotto and both stairways share the same forward axis as the hall.
  const pos = base.positions;
  for (let i = pondStart; i < base.length; i += 3) {
    pos[i] += hillX;
    pos[i + 2] += hillZ;
  }
  function build(buffer: typeof base) {
    const geo = new T.BufferGeometry();
    geo.setAttribute(
      "position",
      new T.BufferAttribute(buffer.positions.subarray(0, buffer.length), 3),
    );
    geo.setAttribute(
      "color",
      new T.BufferAttribute(buffer.colors.subarray(0, buffer.length), 3),
    );
    geo.computeVertexNormals();
    const mesh = new T.Mesh(
      geo,
      new T.MeshLambertMaterial({ vertexColors: true, side: T.DoubleSide }),
    );
    mesh.castShadow = mesh.receiveShadow = true;
    // Indirect light falls off deeper under the rock overhang.
    const { position, color } = geo.attributes;
    for (let i = 0; i < position.count; i++) {
      const x = position.getX(i),
        z = position.getZ(i),
        y = position.getY(i);
      if (
        x - hillX > 33.55 &&
        x - hillX < 36.45 &&
        z - hillZ < -0.3 &&
        z - hillZ > -4.6 &&
        y < 3.28
      ) {
        const k = Math.max(0.18, 1 + (z - hillZ + 0.3) * 0.52);
        color.setXYZ(
          i,
          color.getX(i) * k,
          color.getY(i) * k,
          color.getZ(i) * k,
        );
      }
    }
    return mesh;
  }
  return [build(base), build(roofs)];
}
// Low contrast, seamless surface grain. It is generated locally and needs no remote assets.
export function grain(
  meshes: T.Mesh<T.BufferGeometry, T.MeshLambertMaterial>[],
) {
  const size = 256,
    data = new Uint8Array(size * size * 4);
  let seed = 70849;
  const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const field = new Float32Array(size * size);
  for (let cell = 1; cell <= 64; cell *= 2) {
    const n = size / cell;
    const corners = Float32Array.from({ length: n * n }, () => random() - 0.5);
    const sample = (x: number, y: number) => corners[(y % n) * n + (x % n)];
    for (let y = 0; y < size; y++)
      for (let x = 0; x < size; x++) {
        const a = Math.floor(x / cell),
          b = Math.floor(y / cell),
          u = x / cell - a,
          v = y / cell - b;
        field[x + size * y] +=
          ((sample(a, b) * (1 - u) + sample(a + 1, b) * u) * (1 - v) +
            (sample(a, b + 1) * (1 - u) + sample(a + 1, b + 1) * u) * v) *
          (cell === 1 ? 36 : 22);
      }
  }
  for (let i = 0; i < field.length; i++) {
    const v = Math.min(255, Math.round(230 + field[i]));
    data.set([v, v, v, 255], 4 * i);
  }
  const tex = new T.DataTexture(data, size, size);
  tex.wrapS = tex.wrapT = T.RepeatWrapping;
  tex.magFilter = T.LinearFilter;
  tex.minFilter = T.LinearMipmapLinearFilter;
  tex.generateMipmaps = true;
  tex.needsUpdate = true;
  for (const mesh of meshes) {
    const { position: p, normal: n } = mesh.geometry.attributes;
    const uv = new Float32Array(p.count * 2);
    for (let i = 0; i < p.count; i++) {
      const x = Math.abs(n.getX(i)),
        y = Math.abs(n.getY(i)),
        z = Math.abs(n.getZ(i));
      uv[2 * i] = (x > y && x > z ? p.getZ(i) : p.getX(i)) * 0.37;
      uv[2 * i + 1] = (y > x && y > z ? p.getZ(i) : p.getY(i)) * 0.37;
    }
    mesh.geometry.setAttribute("uv", new T.BufferAttribute(uv, 2));
    mesh.material.map = tex;
    mesh.material.color.setScalar(1.1);
  }
  return tex;
}
