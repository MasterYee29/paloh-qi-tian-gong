import * as T from "three";
// Project a static sun-depth map onto the ground plane. Rebuild only on roof changes.
function sunMap(parts: { p: T.TypedArray; m: T.Mesh }[]) {
  const w = 1280,
    h = 928,
    shadow = new Float32Array(w * h);
  for (const { p, m } of parts)
    if (m.visible) {
      for (let i = 0; i < p.length; i += 9) {
        const ay = p[i + 1],
          by = p[i + 4],
          cy = p[i + 7];
        if (Math.max(ay, by, cy) < 0.05) continue;
        const a = (p[i] + ay * 0.625) * 18 + 840,
          b = (p[i + 2] - ay * 0.65625) * 18 + 519,
          c = (p[i + 3] + by * 0.625) * 18 + 840,
          d = (p[i + 5] - by * 0.65625) * 18 + 519,
          e = (p[i + 6] + cy * 0.625) * 18 + 840,
          f = (p[i + 8] - cy * 0.65625) * 18 + 519;
        const l = Math.max(0, Math.ceil(Math.min(a, c, e))),
          r = Math.min(w - 1, Math.floor(Math.max(a, c, e))),
          u = Math.max(0, Math.ceil(Math.min(b, d, f))),
          v = Math.min(h - 1, Math.floor(Math.max(b, d, f)));
        const det = (d - f) * (a - e) + (e - c) * (b - f);
        if (l > r || u > v || Math.abs(det) < 0.0001) continue;
        const du = (d - f) / det,
          dv = (f - b) / det;
        for (let row = u; row <= v; row++) {
          let k = du * (l - e) + ((e - c) * (row - f)) / det,
            j = dv * (l - e) + ((a - e) * (row - f)) / det,
            idx = row * w + l;
          for (let col = l; col <= r; col++, idx++, k += du, j += dv)
            if (k >= 0 && j >= 0 && k + j <= 1)
              shadow[idx] = Math.max(
                shadow[idx],
                cy + k * (ay - cy) + j * (by - cy),
              );
        }
      }
    }
  return shadow;
}

// Depth-buffered triangle rasterizer for browsers without WebGL 2.
export function software(canvas: HTMLCanvasElement, meshes: T.Mesh[]) {
  const ctx = canvas.getContext("2d")!;
  const sun = new T.Vector3(-0.45, 0.78, 0.51).normalize();
  const parts = meshes.map((m) => {
    const { color, normal, position } = m.geometry.attributes;
    const rgb = new Uint32Array(position.count / 3);
    const n = new T.Vector3(),
      c = new T.Color();
    for (let i = 0; i < position.count; i += 3) {
      n.fromBufferAttribute(normal, i);
      c.fromBufferAttribute(color, i)
        .multiplyScalar(0.5 + 0.7 * Math.max(0, sun.dot(n)))
        .convertLinearToSRGB();
      rgb[i / 3] =
        (255 << 24) |
        (Math.min(255, 255 * c.b) << 16) |
        (Math.min(255, 255 * c.g) << 8) |
        Math.min(255, 255 * c.r);
    }
    return { p: position.array, rgb, m };
  });
  let shadow: Float32Array, roof: boolean;
  let previousW = 0,
    previousH = 0,
    frame: ImageData,
    depth: Float32Array;
  function draw(camera: T.PerspectiveCamera) {
    const w = canvas.width,
      h = canvas.height;
    if (w !== previousW || h !== previousH) {
      frame = ctx.createImageData(w, h);
      depth = new Float32Array(w * h);
      previousW = w;
      previousH = h;
    }
    depth.fill(0);
    const pixels = new Uint32Array(frame.data.buffer);
    pixels.fill(0);
    camera.updateMatrixWorld();
    const e = camera.matrixWorldInverse.elements,
      f = h / 2 / Math.tan((Math.PI * camera.fov) / 360);
    const vx = (x: number, y: number, z: number) =>
      e[0] * x + e[4] * y + e[8] * z + e[12];
    const vy = (x: number, y: number, z: number) =>
      e[1] * x + e[5] * y + e[9] * z + e[13];
    const vz = (x: number, y: number, z: number) =>
      -e[2] * x - e[6] * y - e[10] * z - e[14];
    function raster(
      ax: number,
      ay: number,
      az: number,
      bx: number,
      by: number,
      bz: number,
      cx: number,
      cy: number,
      cz: number,
      col: number,
    ) {
      const min = 0.06;
      if (az < min && bz < min && cz < min) return;
      if (az < min || bz < min || cz < min) {
        const poly: number[][] = [];
        const vs = [
          [ax, ay, az],
          [bx, by, bz],
          [cx, cy, cz],
        ];
        for (let i = 0; i < 3; i++) {
          const v = vs[i],
            q = vs[(i + 1) % 3];
          if (v[2] >= min) poly.push(v);
          if (v[2] < min !== q[2] < min) {
            const r = (min - v[2]) / (q[2] - v[2]);
            poly.push([
              v[0] + r * (q[0] - v[0]),
              v[1] + r * (q[1] - v[1]),
              min,
            ]);
          }
        }
        for (let j = 2; j < poly.length; j++) {
          const a = poly[0],
            b = poly[j - 1],
            c = poly[j];
          raster(a[0], a[1], a[2], b[0], b[1], b[2], c[0], c[1], c[2], col);
        }
        return;
      }
      az = 1 / az;
      bz = 1 / bz;
      cz = 1 / cz;
      ax = w / 2 + ax * f * az;
      bx = w / 2 + bx * f * bz;
      cx = w / 2 + cx * f * cz;
      ay = h / 2 - ay * f * az;
      by = h / 2 - by * f * bz;
      cy = h / 2 - cy * f * cz;
      const l = Math.max(0, Math.ceil(Math.min(ax, bx, cx))),
        r = Math.min(w - 1, Math.floor(Math.max(ax, bx, cx)));
      const t = Math.max(0, Math.ceil(Math.min(ay, by, cy))),
        b = Math.min(h - 1, Math.floor(Math.max(ay, by, cy)));
      if (r < l || b < t) return;
      const area = (by - cy) * (ax - cx) + (cx - bx) * (ay - cy);
      if (Math.abs(area) < 0.0001) return;
      const u = (by - cy) / area,
        v = (cx - bx) / area,
        k = (cy - ay) / area,
        g = (ax - cx) / area;
      for (let y = t; y <= b; y++) {
        let a = u * (l - cx) + v * (y - cy),
          d = k * (l - cx) + g * (y - cy);
        for (let x = l; x <= r; x++, a += u, d += k) {
          if (a < 0 || d < 0 || a + d > 1) continue;
          const z = cz + (az - cz) * a + (bz - cz) * d,
            j = y * w + x;
          if (z > depth[j]) {
            depth[j] = z;
            pixels[j] = col;
          }
        }
      }
    }
    for (const { p, rgb, m } of parts)
      if (m.visible)
        for (let i = 0; i < p.length; i += 9) {
          const a = p[i],
            b = p[i + 1],
            c = p[i + 2],
            d = p[i + 3],
            g = p[i + 4],
            j = p[i + 5],
            k = p[i + 6],
            l = p[i + 7],
            s = p[i + 8];
          const az = vz(a, b, c),
            bz = vz(d, g, j),
            cz = vz(k, l, s);
          if (az < 0.06 && bz < 0.06 && cz < 0.06) continue;
          raster(
            vx(a, b, c),
            vy(a, b, c),
            az,
            vx(d, g, j),
            vy(d, g, j),
            bz,
            vx(k, l, s),
            vy(k, l, s),
            cz,
            rgb[i / 9],
          );
        }
    if (!shadow || roof !== meshes[1].visible) {
      shadow = sunMap(parts);
      roof = meshes[1].visible;
    }
    const world = camera.matrixWorld.elements;
    // Crease shading from symmetric depth samples, cancelling smooth slopes.
    const radius = Math.max(3, Math.round(w * 0.007));
    for (let j = 0; j < h; j++)
      for (let i = 0; i < w; i++) {
        const q = j * w + i,
          z = depth[q];
        if (!z) continue;
        let occ = 0;
        for (
          let k = 1;
          k <= radius && k <= i && k <= j && k < w - i && k < h - j;
          k *= 3
        ) {
          const a = depth[q + k],
            b = depth[q - k],
            c = depth[q + w * k],
            d = depth[q - w * k];
          const f = 0.02 * z * k;
          if (a + b > 2 * z + f && Math.abs(a - b) < 0.34 * z) occ += 0.097;
          if (c + d > 2 * z + f && Math.abs(c - d) < 0.34 * z) occ += 0.097;
        }
        const dx = (i - w / 2) / f,
          dy = (h / 2 - j) / f;
        const py = world[13] + (world[1] * dx + world[5] * dy - world[9]) / z;
        const px = world[12] + (world[0] * dx + world[4] * dy - world[8]) / z;
        const pz = world[14] + (world[2] * dx + world[6] * dy - world[10]) / z;
        const X = (px + 0.625 * py) * 18 + 840,
          Y = (pz - 0.65625 * py) * 18 + 519;
        const sample = Math.floor(X) + 1280 * Math.floor(Y);
        const u = X - Math.floor(X),
          v = Y - Math.floor(Y),
          limit = py + 0.115;
        const o =
          ((shadow[sample] > limit ? 1 - u : 0) +
            (shadow[sample + 1] > limit ? u : 0)) *
            (1 - v) +
          ((shadow[sample + 1280] > limit ? 1 - u : 0) +
            (shadow[sample + 1281] > limit ? u : 0)) *
            v;
        const grain =
          ((Math.imul((px * 83) | 0, 1134499) ^
            Math.imul((pz * 83) | 0, 323773) ^
            Math.imul((py * 83) | 0, 939227)) &
            63) /
          63;
        occ = Math.min(0.6, occ + o * 0.195 + grain * 0.044);
        if (occ > 0) {
          const p = pixels[q],
            v = 1 - occ;
          pixels[q] =
            (255 << 24) |
            ((((p >> 16) & 255) * v) << 16) |
            ((((p >> 8) & 255) * v) << 8) |
            ((p & 255) * v);
        }
      }
    ctx.putImageData(frame, 0, 0);
  }
  return draw;
}
