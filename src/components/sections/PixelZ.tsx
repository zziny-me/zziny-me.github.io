import { useEffect, useRef } from "react";
import { MousePointer2 } from "lucide-react";

export function PixelZ() {
  const canvas = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const node = canvas.current!;
    const ctx = node.getContext("2d");
    if (!ctx) return;
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    const dots: Array<
      Record<"x" | "y" | "dx" | "dy" | "size" | "seed", number>
    > = [];
    for (let row = 0; row < 32; row++) {
      for (let col = 0; col < 34; col++) {
        const x = col + (row - 16) * 0.16;
        const edge = Math.min(
          x - 3,
          30 - x,
          Math.max(7 - row, row - 24, 6 - Math.abs(x + row * 1.08 - 33))
        );
        const seed = Math.sin(col * 436 + row * 175) ** 2;
        if (edge < -3 || (edge < 0 && seed < 0.84 - edge * 0.05)) continue;
        dots.push({
          x: 54 + col * 18,
          y: 32 + row * 18,
          dx: 0,
          dy: 0,
          size: edge < 0 ? 7 : 16,
          seed,
        });
      }
    }
    let px = -500,
      py = -500,
      frame = 0;
    const draw = () => {
      ctx.clearRect(0, 0, 720, 640);
      let moving = false;
      for (const d of dots) {
        const x = d.x - px,
          y = d.y - py;
        const force = Math.max(0, 1 - Math.hypot(x, y) / 173);
        const push = motion.matches ? 0 : force ** 2 * (2 + d.seed * 5);
        d.dx += (x * push - d.dx) * 0.2;
        d.dy += (y * push - d.dy) * 0.2;
        if (Math.abs(x * push - d.dx) + Math.abs(y * push - d.dy) > 0.05)
          moving = true;
        else {
          d.dx = x * push;
          d.dy = y * push;
        }
        ctx.fillStyle =
          force > 0.15
            ? "#729aff"
            : d.size < 10
              ? "#90adff"
              : d.seed > 0.91
                ? "#365bff"
                : "#123eff";
        ctx.fillRect(d.x + d.dx, d.y + d.dy, d.size, d.size);
      }
      frame = moving ? requestAnimationFrame(draw) : 0;
    };
    let timer = 0;
    function move(e?: PointerEvent) {
      if (e && !e.isPrimary) return;
      clearTimeout(timer);
      const box = node.getBoundingClientRect();
      px = e ? ((e.clientX - box.left) * 720) / box.width : -500;
      py = e ? ((e.clientY - box.top) * 640) / box.height : -500;
      if (e && !motion.matches) {
        node.parentElement!.style.setProperty(
          "--x",
          e.clientX - box.left + "px"
        );
        node.parentElement!.style.setProperty(
          "--y",
          e.clientY - box.top + "px"
        );
        node.dataset.tracking = e.pointerType;
      } else {
        delete node.dataset.tracking;
      }
      if (!frame) frame = requestAnimationFrame(draw);
    }
    const reset = (e: PointerEvent) => {
      if (!e.isPrimary || (e.type === "pointerup" && e.pointerType === "mouse"))
        return;
      clearTimeout(timer);
      if (e.pointerType === "touch" && e.type !== "pointercancel")
        timer = window.setTimeout(() => move(), 340);
      else move();
    };
    const stop = () => move();
    window.addEventListener("blur", stop);
    draw();
    node.addEventListener("pointerup", reset);
    node.addEventListener("pointermove", move);
    node.addEventListener("pointerdown", move);
    node.addEventListener("pointerleave", reset);
    node.addEventListener("pointercancel", reset);
    return () => {
      clearTimeout(timer);
      cancelAnimationFrame(frame);
      window.removeEventListener("blur", stop);
      node.removeEventListener("pointerup", reset);
      node.removeEventListener("pointermove", move);
      node.removeEventListener("pointerdown", move);
      node.removeEventListener("pointerleave", reset);
      node.removeEventListener("pointercancel", reset);
    };
  }, []);
  return (
    <div className="pixel-z" aria-hidden="true">
      <canvas ref={canvas} width="720" height="640" />
      <span>
        <MousePointer2 fill="currentColor" stroke="white" />
        zziny
      </span>
    </div>
  );
}
