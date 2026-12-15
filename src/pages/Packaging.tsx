import { useEffect, useRef, useState } from "react";
import { Minus, Plus, RotateCcw } from "lucide-react";
import "./packaging.css";

const path = import.meta.env.BASE_URL + "rsvp/";
const labels = ["Front", "Right", "Back", "Left", "Top", "Bottom"];
const modes = ["Assembled box", "Explore the artwork", "Dieline"];
const start = { yaw: -32, pitch: -15, zoom: 1 };
const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));
const rad = Math.PI / 180;
// Registration marks in the two supplied flat exports, measured in pixels.
// Each column runs between folds, excluding the narrow glue tab.
const prints = [
  {
    src: "carton.png",
    x: [99, 496, 881, 1285, 1676],
    y: [362, 874],
    ends: [109, 236, 1005, 1100],
  },
  {
    src: "net.png",
    x: [31, 134, 241, 348, 455],
    y: [97, 222],
    ends: [17, 58, 262, 300],
  },
];
function draw(
  canvas: HTMLCanvasElement,
  source: HTMLImageElement,
  variant: number,
  face: number,
) {
  const ctx = canvas.getContext("2d")!;
  const { x, y, ends } = prints[variant];
  const w = (canvas.width = 396),
    h = (canvas.height = face < 4 ? 510 : 396);
  ctx.fillStyle = "#faf3db";
  ctx.fillRect(0, 0, w, h);
  // Keep the print scale uniform, trimming only bleed at the folds.
  function panel(
    col: number,
    top: number,
    bottom: number,
    width: number,
    height: number,
  ) {
    const sw = x[col + 1] - x[col] - 2,
      sh = bottom - top;
    const scale = Math.max(width / sw, height / sh);
    ctx.drawImage(
      source,
      x[col] + 1 + (sw - width / scale) / 2,
      top + (sh - height / scale) / 2,
      width / scale,
      height / scale,
      0,
      0,
      width,
      height,
    );
  }
  if (face < 4) {
    panel((face + 2) % 4, y[0], y[1], w, h);
    return;
  }
  const top = face === 4;
  const front = top ? y[0] - ends[0] : ends[3] - y[1];
  const back = top ? y[0] - ends[1] : ends[2] - y[1];
  // Fold the shorter side flaps under the two printed end panels.
  for (const side of [-1, 1]) {
    ctx.save();
    ctx.translate(w / 2, h / 2);
    ctx.rotate((side * (top ? 1 : -1) * Math.PI) / 2);
    ctx.translate(-w / 2, -h / 2 + (top ? h - back : 0));
    panel(
      side === 1 ? 3 : 1,
      top ? ends[1] : y[1],
      top ? y[0] : ends[2],
      w,
      back,
    );
    ctx.restore();
  }
  for (const isFront of [false, true]) {
    ctx.save();
    const depth =
      Math.ceil((h * (isFront ? front : back)) / (front + back)) + 1;
    if (!isFront) {
      ctx.translate(w, h);
      ctx.rotate(Math.PI);
    }
    ctx.translate(0, top ? h - depth : 0);
    ctx.shadowColor = "#34261b55";
    ctx.shadowBlur = 4;
    panel(
      isFront ? 2 : 0,
      top ? ends[isFront ? 0 : 1] : y[1],
      top ? y[0] : ends[isFront ? 3 : 2],
      w,
      depth,
    );
    ctx.fillStyle = "#fff8ea99";
    ctx.fillRect(0, top ? 0 : depth - 1, w, 1);
    ctx.restore();
  }
}
type Point = { x: number; y: number };
export default function Packaging() {
  const [variant, change] = useState(0),
    [mode, switchMode] = useState(0),
    [face, select] = useState(-1);
  const area = useRef<HTMLDivElement>(null),
    solid = useRef<HTMLDivElement>(null),
    flat = useRef<HTMLCanvasElement>(null);
  const pose = useRef({ ...start }),
    frame = useRef(0),
    points = useRef(new Map<number, Point>());
  const fit = useRef(1);
  const [print, setPrint] = useState<HTMLImageElement>();
  const [nearby, setNearby] = useState(false);
  const speed = useRef({ x: 0, y: 0, time: 0 });
  const src = path + prints[variant].src;
  const reduced = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
  function render() {
    const el = solid.current;
    if (!el) return;
    const { yaw, pitch, zoom } = pose.current;
    el.style.transform =
      "scale3d(" +
      [zoom, zoom, zoom] +
      ") rotateX(" +
      pitch +
      "deg) rotateY(" +
      yaw +
      "deg)";
    // Match the shadow to the lowest projected corner as the carton tilts.
    const sy = Math.sin(yaw * rad),
      cy = Math.cos(yaw * rad),
      sp = Math.sin(pitch * rad),
      cp = Math.cos(pitch * rad);
    const scale = fit.current * zoom;
    let bottom = 0;
    for (const x of [-198, 198])
      for (const z of [-198, 198])
        for (const y of [-255, 255]) {
          const depth = z * cy - x * sy;
          bottom = Math.max(
            bottom,
            (scale * (y * cp - depth * sp)) /
              (1 - (scale * (depth * cp + y * sp)) / 1600),
          );
        }
    const board = area.current!;
    board.style.setProperty("--floor", bottom + "px");
    board.style.setProperty("--spread", scale * 640 + "px");
    const light = -0.33 * Math.cos(pitch * rad) + 0.76 * Math.sin(pitch * rad);
    const depth = 0.76 * Math.cos(pitch * rad) + 0.33 * Math.sin(pitch * rad);
    Array.from(el.children).forEach((node, i) => {
      const angle = (yaw + i * 90) * rad;
      const dot =
        i < 4
          ? depth * Math.cos(angle) - 0.44 * Math.sin(angle)
          : i === 4
            ? -light
            : light;
      (node as HTMLElement).style.setProperty(
        "--shade",
        String(clamp(0.24 - 0.23 * dot, 0.01, 0.42)),
      );
    });
  }
  useEffect(() => {
    const el = area.current!;
    const observer = new ResizeObserver(() => {
      fit.current = Math.min(el.clientWidth / 740, el.clientHeight / 875);
      el.style.setProperty("--fit", String(fit.current));
      render();
    });
    const onApproach = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setNearby(true);
          onApproach.disconnect();
        }
      },
      { rootMargin: "900px" },
    );
    onApproach.observe(el);
    observer.observe(el);
    render();
    return () => {
      onApproach.disconnect();
      observer.disconnect();
      cancelAnimationFrame(frame.current);
    };
  }, []);
  useEffect(() => {
    if (!nearby) return;
    const img = new Image();
    img.onload = () => setPrint(img);
    img.src = src;
    return () => {
      img.onload = null;
    };
  }, [nearby, src]);
  useEffect(() => {
    if (print?.getAttribute("src") !== src) return;
    solid.current
      ?.querySelectorAll("canvas")
      .forEach((c, i) => draw(c, print, variant, i));
  }, [print, src, variant]);
  useEffect(() => {
    if (flat.current && print?.getAttribute("src") === src)
      draw(flat.current, print, variant, Math.max(0, face));
  }, [print, src, variant, face, mode]);
  function stop() {
    cancelAnimationFrame(frame.current);
  }
  function orient(index: number) {
    stop();
    select(index);
    const from = { ...pose.current };
    const to =
      index < 0
        ? start
        : {
            yaw: index < 4 ? -90 * index : 0,
            pitch: index < 4 ? 0 : index === 4 ? -90 : 90,
            zoom: 1.15,
          };
    const delta = ((((to.yaw - from.yaw) % 360) + 540) % 360) - 180;
    const begin = performance.now();
    function tick(now: number) {
      const t = reduced() ? 1 : 1 - (1 - Math.min(1, (now - begin) / 430)) ** 3;
      pose.current = {
        yaw: from.yaw + t * delta,
        pitch: from.pitch + t * (to.pitch - from.pitch),
        zoom: from.zoom + t * (to.zoom - from.zoom),
      };
      render();
      if (t < 1) frame.current = requestAnimationFrame(tick);
    }
    tick(begin);
  }
  function zoom(factor: number) {
    stop();
    pose.current.zoom = clamp(pose.current.zoom * factor, 0.75, 1.85);
    render();
  }
  function move(dx: number, dy: number) {
    const p = pose.current;
    p.yaw += dx;
    p.pitch = clamp(p.pitch + dy, -90, 90);
    render();
  }
  function distance() {
    const [a, b] = Array.from(points.current.values());
    return Math.max(1, Math.hypot(a.x - b.x, a.y - b.y));
  }
  function release(id: number) {
    if (!points.current.delete(id) || points.current.size || reduced()) return;
    const v = speed.current;
    let last = performance.now();
    if (last - v.time > 85) return;
    function coast(now: number) {
      const dt = clamp(now - last, 0, 35);
      last = now;
      const decay = Math.exp(-dt / 170);
      v.x *= decay;
      v.y *= decay;
      move(v.x * dt, v.y * dt);
      if (Math.hypot(v.x, v.y) > 0.006)
        frame.current = requestAnimationFrame(coast);
    }
    frame.current = requestAnimationFrame(coast);
  }
  function options(
    items: string[],
    chosen: number,
    action: (i: number) => void,
    name: string,
  ) {
    return (
      <div className="packOptions" role="group" aria-label={name}>
        {items.map((item, i) => (
          <button
            key={item}
            aria-pressed={i === chosen}
            onClick={() => action(i)}
          >
            {item}
          </button>
        ))}
      </div>
    );
  }
  return (
    <div className="pack">
      {options(
        modes,
        mode,
        (n) => {
          switchMode(n);
          if (n === 1 && face < 0) orient(0);
        },
        "Presentation",
      )}
      <div className="packBoard">
        <div ref={area} className="packView" data-mode={mode}>
          <div
            className="packTouch"
            role="group"
            aria-label="Rotate carton with arrow keys, plus or minus to zoom, Home to reset"
            tabIndex={mode === 0 ? 0 : -1}
            onKeyDown={(e) => {
              const keys: Record<string, () => void> = {
                ArrowLeft: () => move(-10, 0),
                ArrowRight: () => move(10, 0),
                ArrowUp: () => move(0, 10),
                ArrowDown: () => move(0, -10),
                "+": () => zoom(1.15),
                "=": () => zoom(1.15),
                "-": () => zoom(1 / 1.15),
                Home: () => orient(-1),
              };
              if (Object.hasOwn(keys, e.key)) {
                e.preventDefault();
                stop();
                select(-1);
                keys[e.key]();
              }
            }}
            onPointerDown={(e) => {
              stop();
              e.currentTarget.setPointerCapture(e.pointerId);
              points.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
              speed.current = { x: 0, y: 0, time: performance.now() };
            }}
            onPointerMove={(e) => {
              const prev = points.current.get(e.pointerId);
              if (!prev) return;
              const pinch = points.current.size === 2;
              const d = pinch ? distance() : 1;
              points.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
              if (pinch) {
                speed.current.x = 0;
                speed.current.y = 0;
                zoom(distance() / d);
                return;
              }
              const dx = (e.clientX - prev.x) * 0.48,
                dy = (prev.y - e.clientY) * 0.38;
              const time = performance.now(),
                dt = Math.max(10, time - speed.current.time);
              speed.current = {
                x: clamp(dx / dt, -0.35, 0.35),
                y: clamp(dy / dt, -0.2, 0.2),
                time,
              };
              select(-1);
              move(dx, dy);
            }}
            onLostPointerCapture={(e) => release(e.pointerId)}
          >
            <div className="packFit">
              <div className="packSolid" ref={solid}>
                {labels.map((label, i) => (
                  <div
                    key={label}
                    style={{
                      height: i < 4 ? 511 : 397,
                      transform:
                        i < 4
                          ? "rotateY(" + i * 90 + "deg) translateZ(198px)"
                          : "rotateX(" +
                            (i === 4 ? 90 : -90) +
                            "deg) translateZ(255px)",
                    }}
                  >
                    <canvas aria-label={label} />
                  </div>
                ))}
              </div>
            </div>
          </div>
          {mode === 1 && (
            <canvas
              ref={flat}
              aria-label={labels[Math.max(0, face)] + " artwork"}
            />
          )}
          {mode === 2 && (
            <a href={src} target="_blank" rel="noreferrer">
              <img src={src} alt="Original flat artwork and folding tabs" />
            </a>
          )}
        </div>
        <aside>
          <span className="eyebrow">Digital packaging concept</span>
          <h3>
            {
              ["Turn the carton", labels[Math.max(0, face)], "The flat layout"][
                mode
              ]
            }
          </h3>
          <p>
            {
              [
                "Drag to turn and tilt. Pinch or use the controls to zoom.",
                "The same landscape wraps around the four sides. The folds bring the sky and meadow together at the ends.",
                "The portrait sits between the longest flaps. Open the print to inspect the original artwork.",
              ][mode]
            }
          </p>
          {mode === 0 && (
            <div className="packTools">
              <button aria-label="Zoom out" onClick={() => zoom(1 / 1.17)}>
                <Minus />
              </button>
              <button aria-label="Zoom in" onClick={() => zoom(1.17)}>
                <Plus />
              </button>
              <button onClick={() => orient(-1)}>
                <RotateCcw /> Reset
              </button>
            </div>
          )}
          {mode !== 2 ? (
            options(labels, face, orient, "Inspect face")
          ) : (
            <a className="wrLink" href={src} target="_blank" rel="noreferrer">
              Full resolution ↗
            </a>
          )}
          {options(
            ["Sunset", "Spring meadow"],
            variant,
            change,
            "Print variation",
          )}
        </aside>
      </div>
    </div>
  );
}
