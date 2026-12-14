"use client";
import * as T from "three";
import { grounds, grain } from "./grounds";
import { software } from "./software";
import { useEffect, useRef, useState } from "react";
import {
  Camera,
  Box,
  Plus,
  Minus,
  RotateCcw,
  Layers,
  ChevronUp,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

import { stops, frameCamera, floorAt } from "./views";
import { SwitchCamera, Play, Pause } from "lucide-react";
type Controls = {
  move: (action: string, n?: number) => void;
  dispose: () => void;
};
function createTour(
  canvas: HTMLCanvasElement,
  backup: HTMLCanvasElement,
): Controls {
  const scene = new T.Scene(),
    cam = new T.PerspectiveCamera(52, 1, 0.045, 500);
  const meshes = grounds();
  scene.add(...meshes);
  let renderer: T.WebGLRenderer | null = null;
  let fallback: ReturnType<typeof software> | undefined;
  let tested = false;
  try {
    const gl = canvas.getContext("webgl2", { antialias: true, alpha: true });
    if (gl)
      renderer = new T.WebGLRenderer({
        canvas,
        context: gl,
        alpha: true,
        antialias: true,
      });
  } catch {
    renderer = null;
  }
  backup.style.display = "none";
  canvas.style.opacity = renderer ? "1" : "0";
  const sun = new T.DirectionalLight(0xfff1d7, 2.08);
  sun.position.set(-33, 32, 21);
  sun.target.position.set(-13, 0, 0);
  scene.add(new T.HemisphereLight(0xfff8f4, 0xffceb3, 1.82), sun, sun.target);
  for (const [px, py, pz, power] of [
    [-0.72, 2.31, -6.59, 1.1],
    [0.72, 2.31, -6.59, 1.1],
    [5.88, 1.72, -7.57, 1.75],
  ]) {
    const light = new T.PointLight(0xffae4b, power, 2.4, 1.5);
    light.position.set(px, py, pz);
    scene.add(light);
  }
  const surface = renderer ? grain(meshes) : null;
  if (renderer) {
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = T.PCFSoftShadowMap;
    sun.castShadow = true;
    Object.assign(sun.shadow.camera, {
      left: -35,
      right: 35,
      bottom: -28,
      top: 28,
      near: 1,
      far: 95,
    });
    sun.shadow.camera.updateProjectionMatrix();
    const size = window.innerWidth < 740 ? 1024 : 2048;
    sun.shadow.mapSize.set(size, size);
    sun.shadow.normalBias = 0.023;
    sun.shadow.bias = -0.00012;
    renderer.shadowMap.autoUpdate = false;
    renderer.shadowMap.needsUpdate = true;
  }
  const clamp = T.MathUtils.clamp;
  let station = 0,
    angle = 0,
    magnification = 1,
    frame = 0;
  let [x, y, z, yaw, pitch, distance, fov] = stops[0].views[0];
  function queue() {
    if (!frame) frame = requestAnimationFrame(paint);
  }
  function resize() {
    const w = canvas.clientWidth,
      h = canvas.clientHeight;
    if (!w || !h) return;
    const scale = Math.min(
      window.devicePixelRatio || 1,
      renderer ? 2 : 1.5,
      Math.sqrt((renderer ? 2100000 : 720000) / (w * h)),
      3000 / Math.max(w, h),
    );
    const bw = Math.max(1, Math.round(w * scale)),
      bh = Math.max(1, Math.round(h * scale));
    if (renderer) {
      // setSize synchronises drawing buffer *and* viewport. CSS owns layout size.
      try {
        renderer.setSize(bw, bh, false);
        renderer.setViewport(0, 0, bw, bh);
        tested = false;
      } catch {
        useSoftware();
        return;
      }
    } else {
      if (backup.width !== bw) backup.width = bw;
      if (backup.height !== bh) backup.height = bh;
      if (!fallback) fallback = software(backup, meshes);
      backup.style.display = "block";
    }
    cam.aspect = w / h;
    queue();
  }
  function useSoftware() {
    canvas.style.opacity = "0";
    const prior = renderer;
    renderer = null;
    prior?.dispose();
    resize();
  }
  function paint() {
    frame = 0;
    frameCamera(
      cam,
      [x, y, z, yaw, pitch, distance, fov],
      magnification,
      station === 0 && angle === 1,
      station === 0 && angle === 3,
    );
    if (!renderer) {
      fallback?.(cam);
      return;
    }
    try {
      const gl = renderer.getContext();
      if (
        gl.isContextLost() ||
        gl.drawingBufferWidth !== canvas.width ||
        gl.drawingBufferHeight !== canvas.height
      )
        return useSoftware();
      renderer.render(scene, cam);
      // A driver can silently fail shader compilation. The initial overview always has geometry here.
      if (!tested && station === 0 && magnification === 1) {
        const pixel = new Uint8Array(4);
        gl.readPixels(
          canvas.width >> 1,
          canvas.height >> 1,
          1,
          1,
          gl.RGBA,
          gl.UNSIGNED_BYTE,
          pixel,
        );
        if (!pixel[3]) return useSoftware();
        tested = true;
      }
    } catch {
      useSoftware();
    }
  }
  const observer =
    typeof ResizeObserver === "undefined" ? null : new ResizeObserver(resize);
  observer?.observe(canvas);
  window.addEventListener("resize", resize);
  window.addEventListener("pageshow", resize);
  document.addEventListener("visibilitychange", resize);
  window.visualViewport?.addEventListener("resize", resize);
  canvas.addEventListener("webglcontextlost", useSoftware);
  function zoom(f: number) {
    magnification = clamp(
      magnification * f,
      distance ? 0.2 : 0.38,
      distance ? 1.8 : 1.45,
    );
    queue();
  }
  function move(action: string, n = 0) {
    if (action === "stop" || action === "reset" || action === "angle") {
      if (action === "stop") {
        station = n;
        angle = 0;
      }
      if (action === "angle") angle = n;
      magnification = 1;
      [x, y, z, yaw, pitch, distance, fov] = stops[station].views[angle];
    }
    if (action === "roof") {
      meshes[1].visible = !!n;
      if (renderer) renderer.shadowMap.needsUpdate = true;
    }
    if (action === "zoom") zoom(n);
    if (action === "left" || action === "right")
      yaw += (action === "left" ? 1 : -1) * 0.22;
    if (action === "forward" || action === "back") {
      if (distance) zoom(action === "forward" ? 0.87 : 1.15);
      else {
        const step = action === "forward" ? 0.55 : -0.55;
        const nx = clamp(x - Math.sin(yaw) * step, -45.15, 15.5),
          nz = clamp(z - Math.cos(yaw) * step, -19, 20.5);
        if (nx >= -15.5 && (nz < -14.5 || nz > 18)) return;
        const level = floorAt(nx, nz);
        // Check intermediate points as well so a step cannot skip over a rail.
        if (
          level !== null &&
          Math.abs(level + 1.65 - y) < 0.63 &&
          [0.25, 0.5, 0.75].every(
            (t) => floorAt(x + t * (nx - x), z + t * (nz - z)) !== null,
          )
        ) {
          x = nx;
          z = nz;
          y = level + 1.65;
        }
      }
    }
    queue();
  }
  const points = new Map<number, [number, number]>();
  const range = () => {
    const [a, b] = [...points.values()];
    return Math.hypot(a[0] - b[0], a[1] - b[1]);
  };
  canvas.onpointerdown = (e) => {
    canvas.focus({ preventScroll: true });
    canvas.setPointerCapture(e.pointerId);
    points.set(e.pointerId, [e.clientX, e.clientY]);
  };
  canvas.onpointermove = (e) => {
    const p = points.get(e.pointerId);
    if (!p) return;
    const gap = points.size === 2 ? range() : 0;
    points.set(e.pointerId, [e.clientX, e.clientY]);
    if (gap) zoom(gap / Math.max(1, range()));
    else {
      yaw -= (e.clientX - p[0]) * 0.006;
      pitch = clamp(
        pitch + (e.clientY - p[1]) * 0.005,
        distance ? 0.065 : -1.2,
        1.52,
      );
      queue();
    }
  };
  canvas.onlostpointercapture = (e) => points.delete(e.pointerId);
  canvas.onwheel = (e) => {
    e.preventDefault();
    zoom(Math.exp(clamp(e.deltaY, -120, 120) * 0.0017));
  };
  const keys: Record<string, string> = {
    w: "forward",
    s: "back",
    a: "left",
    d: "right",
    arrowleft: "left",
    arrowright: "right",
    arrowup: "forward",
    arrowdown: "back",
    r: "reset",
  };
  const key = (e: KeyboardEvent) => {
    const act = keys[e.key.toLowerCase()];
    if (
      e.target instanceof HTMLSelectElement ||
      !act ||
      e.metaKey ||
      e.altKey ||
      e.ctrlKey
    )
      return;
    e.preventDefault();
    move(act);
  };
  window.addEventListener("keydown", key);
  resize();
  move("reset");
  return {
    move,
    dispose: () => {
      observer?.disconnect();
      window.removeEventListener("resize", resize);
      window.removeEventListener("pageshow", resize);
      document.removeEventListener("visibilitychange", resize);
      window.visualViewport?.removeEventListener("resize", resize);
      canvas.removeEventListener("webglcontextlost", useSoftware);
      window.removeEventListener("keydown", key);
      cancelAnimationFrame(frame);
      meshes.forEach((m) => {
        m.geometry.dispose();
        m.material.dispose();
      });
      surface?.dispose();
      sun.shadow.dispose();
      renderer?.dispose();
      canvas.onwheel =
        canvas.onpointermove =
        canvas.onpointerdown =
        canvas.onlostpointercapture =
          null;
    },
  };
}
export default function Tour({
  zh,
  firstStop = 0,
}: {
  zh: boolean;
  firstStop?: number;
}) {
  const canvas = useRef<HTMLCanvasElement>(null),
    backup = useRef<HTMLCanvasElement>(null),
    api = useRef<Controls | null>(null);
  const [index, select] = useState(firstStop),
    [angle, setAngle] = useState(0),
    [photo, setPhoto] = useState(false),
    [playing, play] = useState(false),
    [roof, cover] = useState(true);
  const t = (a: string, b: string) => (zh ? b : a);
  useEffect(() => {
    const a = createTour(canvas.current!, backup.current!);
    api.current = a;
    if (firstStop) a.move("stop", firstStop);
    return () => a.dispose();
  }, [firstStop]);
  const act = (s: string, n = 0) => api.current?.move(s, n);
  const stop = stops[index];
  const picture = stop.photos?.[angle] ?? stop.photos?.[0];
  const hasClip = picture?.startsWith("walk-");
  function go(i: number) {
    play(false);
    select(i);
    setAngle(0);
    setPhoto(false);
    act("stop", i);
    if (i !== 0 && !roof) {
      act("roof", 1);
      cover(true);
    }
  }
  function nextAngle() {
    const next = (angle + 1) % stop.views.length;
    setAngle(next);
    act("angle", next);
    if (index === 0) {
      const visible = next !== 2;
      cover(visible);
      act("roof", visible ? 1 : 0);
    }
  }
  const choices = zh
    ? ["鸟瞰", "全宫", "俯视", "左侧庭园"]
    : ["Overview", "Full grounds", "Top view", "Left grounds"];
  return (
    <div className="tourBody">
      <div className="scene">
        <canvas
          tabIndex={0}
          ref={canvas}
          aria-label={t("Interactive temple model", "互动寺庙模型")}
        />
        <canvas className="backup" aria-hidden="true" ref={backup} />
        {photo && (
          <div className="original">
            {playing && hasClip ? (
              <video
                muted
                loop
                autoPlay
                playsInline
                poster={`/${picture}.jpg`}
                src={`/${picture}.mp4`}
                aria-label={stop.label[zh ? 1 : 0]}
                onError={() => play(false)}
              />
            ) : (
              <img src={"/" + picture + ".jpg"} alt={stop.label[zh ? 1 : 0]} />
            )}
          </div>
        )}
        <div className="modelHeading">
          {photo
            ? hasClip
              ? t("Temple walkthrough", "实景导览")
              : t("Temple photograph", "实景照片")
            : t("3D · " + stop.label[0], "3D · " + stop.label[1])}
        </div>
        {!photo && (
          <>
            <button
              className="angleSwitch"
              aria-label={t("Switch camera angle", "切换视角")}
              onClick={nextAngle}
            >
              <SwitchCamera size={19} />
              {index === 0 ? choices[angle] : t("Angle", "视角")}{" "}
              <span>
                {angle + 1}/{stop.views.length}
              </span>
            </button>
            <div className="tourTools">
              <button
                title={t("Zoom in", "放大")}
                onClick={() => act("zoom", 0.8)}
              >
                <Plus />
              </button>
              <button
                title={t("Zoom out", "缩小")}
                onClick={() => act("zoom", 1.25)}
              >
                <Minus />
              </button>
              <button
                title={t("Reset view", "重置视角")}
                onClick={() => act("reset")}
              >
                <RotateCcw />
              </button>
            </div>
            <div className="dpad">
              <button
                title={t("Turn left", "左转")}
                onClick={() => act("left")}
              >
                <ChevronLeft />
              </button>
              <div>
                <button
                  title={t("Move forward", "前进")}
                  onClick={() => act("forward")}
                >
                  <ChevronUp />
                </button>
                <button
                  title={t("Move back", "后退")}
                  onClick={() => act("back")}
                >
                  <ChevronDown />
                </button>
              </div>
              <button
                title={t("Turn right", "右转")}
                onClick={() => act("right")}
              >
                <ChevronRight />
              </button>
            </div>
          </>
        )}
        <div className="viewSwitch">
          {index === 0 && (
            <button
              onClick={() => {
                act("roof", roof ? 0 : 1);
                cover(!roof);
              }}
            >
              <Layers />
              {roof ? t("Hide roof", "隐藏屋顶") : t("Show roof", "显示屋顶")}
            </button>
          )}
          {photo && hasClip && (
            <button onClick={() => play(!playing)}>
              {playing ? <Pause /> : <Play />}
              {playing
                ? t("Still image", "查看照片")
                : t("Play clip", "播放片段")}
            </button>
          )}
          {picture && (
            <button
              onClick={() => {
                play(false);
                setPhoto(!photo);
              }}
            >
              {photo ? <Box /> : <Camera />}
              {photo
                ? t("Return to 3D", "返回模型")
                : t("Real view", "查看实景")}
            </button>
          )}
        </div>
      </div>
      <div className="tourFooter">
        <div className="mobileStops">
          <button
            aria-label={t("Previous location", "上一站")}
            onClick={() => go((index + stops.length - 1) % stops.length)}
          >
            <ChevronLeft />
          </button>
          <select
            aria-label={t("Tour location", "导览地点")}
            value={index}
            onChange={(e) => go(Number(e.target.value))}
          >
            {stops.map((s, i) => (
              <option value={i} key={i}>
                {String(i + 1).padStart(2, "0")} · {s.label[zh ? 1 : 0]}
              </option>
            ))}
          </select>
          <button
            aria-label={t("Next location", "下一站")}
            onClick={() => go((index + 1) % stops.length)}
          >
            <ChevronRight />
          </button>
        </div>
        <div className="stops">
          {stops.map((s, i) => (
            <button key={i} aria-pressed={index === i} onClick={() => go(i)}>
              {s.label[zh ? 1 : 0]}
            </button>
          ))}
        </div>
        <p>
          {photo
            ? hasClip
              ? t("From the temple walkthrough", "取自齐天宫实景影片。")
              : t("An original photograph from the temple.", "宫内实景照片。")
            : index === 0
              ? t(
                  "Drag to orbit · Pinch or scroll to zoom · Illustrative model",
                  "拖动旋转 · 双指或滚轮缩放 · 示意模型",
                )
              : t(
                  "Drag to look around · Move with arrows or WASD · Illustrative model",
                  "拖动环视 · 方向键或 WASD 行走 · 示意模型",
                )}
        </p>
      </div>
    </div>
  );
}
