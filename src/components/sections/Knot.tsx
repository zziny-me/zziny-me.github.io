"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { MousePointer2 } from "lucide-react";

// One continuous strip around a trefoil. Each pair joins adjacent rings.
const rings = 720;
const sides = 48;
const vertex = `#version 300 es
uniform vec2 angle;
out vec3 normal;
out vec3 tangent;
out float phase;
out float depth;

void main() {
  int pairIndex = gl_VertexID / 2;
  float ring = float(pairIndex / ${sides + 1} + gl_VertexID % 2);
  float t = ring * 6.2831853 / ${rings}.0;
  float v = float(pairIndex % ${sides + 1}) * 6.2831853 / ${sides}.0;
  vec3 center = vec3(sin(t)+2.*sin(2.*t), -cos(t)+2.*cos(2.*t), -sin(3.*t));
  vec3 T = normalize(vec3(cos(t)+4.*cos(2.*t), sin(t)-4.*sin(2.*t), -3.*cos(3.*t)));
  vec3 B = normalize(cross(T, vec3(0.,0.,1.)));
  vec3 N = B*cos(v) + cross(T,B)*sin(v);
  phase = t*156.;
  vec3 p = center + N*(.738 + .009*cos(phase));

  vec2 c = cos(angle), s = sin(angle);
  mat3 base = mat3(.961,.276,0., -.276,.961,0., 0.,0.,1.);
  mat3 yaw = mat3(c.x,0.,-s.x, 0.,1.,0., s.x,0.,c.x);
  mat3 pitch = mat3(1.,0.,0., 0.,c.y,-s.y, 0.,s.y,c.y);
  mat3 rotation = pitch*yaw*base;
  normal = rotation*N;
  tangent = rotation*T;
  p = rotation*p;
  depth = p.z;
  gl_Position = vec4(p.x/4.32, -p.y/4.4, -p.z/4., 1.);
}`;

const fragment = `#version 300 es
precision highp float;
in vec3 normal;
in vec3 tangent;
in float phase;
in float depth;
out vec4 color;
void main() {
  float ridge = sin(phase)*.18*(1.-smoothstep(1.,3.,fwidth(phase)));
  vec3 n = normalize(normal + ridge*tangent);
  vec3 light = normalize(vec3(-.45,-.85,.52));
  float diffuse = max(0.,dot(n,light));
  float gloss = pow(max(0.,dot(n,normalize(light+vec3(0.,0.,1.)))),22.);
  float rim = pow(1.-max(n.z,0.),2.);
  float bounce = pow(max(0.,dot(n,normalize(vec3(-.3,.85,.38)))),12.);
  vec3 blue = mix(vec3(.018,.046,.48),vec3(.115,.29,1.),diffuse);
  blue += vec3(.43,.46,.28)*(gloss+.6*bounce+.36*rim);
  color = vec4(blue*clamp(.96+.105*depth,.74,1.12),1.);
}`;

function renderer(canvas: HTMLCanvasElement) {
  const gl = canvas.getContext("webgl2", { antialias: true, alpha: true });
  if (!gl) return;
  const program = gl.createProgram();
  if (!program) return;
  for (const [kind, source] of [[gl.VERTEX_SHADER, vertex], [gl.FRAGMENT_SHADER, fragment]] as const) {
    const shader = gl.createShader(kind);
    if (!shader) {
      gl.deleteProgram(program);
      return;
    }
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
    gl.deleteShader(shader);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    gl.deleteProgram(program);
    return;
  }
  gl.useProgram(program);
  gl.enable(gl.DEPTH_TEST);
  const angle = gl.getUniformLocation(program, "angle");
  return {
    draw(x: number, y: number) {
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
      gl.uniform2f(angle, x, y);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, rings * (sides + 1) * 2);
    },
    dispose() {
      gl.useProgram(null);
      gl.deleteProgram(program);
    },
  };
}

export function Knot() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current!;
    const area = canvas.parentElement!;
    const motion = matchMedia("(any-hover: hover) and (prefers-reduced-motion: no-preference)");
    let scene: ReturnType<typeof renderer>;
    let frame = 0, last = 0;
    let x = 0, y = 0, targetX = 0, targetY = 0;

    function tick(now: number) {
      frame = 0;
      if (!scene) return;
      const weight = 1 - Math.exp(-Math.min(48, now - last) / 125);
      last = now;
      x += (targetX - x) * weight;
      y += (targetY - y) * weight;
      const settled = Math.hypot(targetX - x, targetY - y) < .002;
      if (settled) {
        x = targetX;
        y = targetY;
      } else frame = requestAnimationFrame(tick);
      scene.draw(x, y);
    }
    function aim(a: number, b: number) {
      targetX = a;
      targetY = b;
      if (!frame) {
        last = performance.now();
        frame = requestAnimationFrame(tick);
      }
    }
    const badge = area.querySelector("span")!;
    function move(e: PointerEvent) {
      if (!motion.matches || e.pointerType !== "mouse") return;
      const box = area.getBoundingClientRect();
      const flip = e.clientX + badge.offsetWidth + 32 > document.documentElement.clientWidth;
      area.dataset.tracking = flip ? "left" : "right";
      badge.style.setProperty("--pointer-x", (e.clientX - box.left) + "px");
      badge.style.setProperty("--pointer-y", (e.clientY - box.top) + "px");
      if (!scene) return;
      aim(((e.clientX - box.left) / box.width - .5) * 5.4,
          ((e.clientY - box.top) / box.height - .5) * 4.2);
    }
    function reset() {
      delete area.dataset.tracking;
      if (scene) aim(0, 0);
    }
    function resize() {
      if (!scene) return;
      const scale = Math.min(devicePixelRatio, 2);
      canvas.width = Math.round(canvas.clientWidth * scale);
      canvas.height = Math.round(canvas.clientHeight * scale);
      scene.draw(x, y);
    }
    function stop() {
      delete area.dataset.tracking;
      cancelAnimationFrame(frame);
      frame = x = y = targetX = targetY = 0;
      scene?.dispose();
      scene = undefined;
      area.removeAttribute("data-live");
    }
    function setup() {
      stop();
      if (!motion.matches) return;
      scene = renderer(canvas);
      if (!scene) return;
      resize();
      area.dataset.live = "true";
    }
    function lost(e: Event) {
      e.preventDefault();
      stop();
    }
    const observer = new ResizeObserver(resize);
    observer.observe(area);
    motion.addEventListener("change", setup);
    canvas.addEventListener("webglcontextlost", lost);
    canvas.addEventListener("webglcontextrestored", setup);
    area.addEventListener("pointermove", move);
    area.addEventListener("pointerleave", reset);
    window.addEventListener("blur", reset);
    window.addEventListener("scroll", reset);
    window.addEventListener("resize", reset);
    area.addEventListener("pointercancel", reset);
    setup();
    return () => {
      stop();
      observer.disconnect();
      motion.removeEventListener("change", setup);
      canvas.removeEventListener("webglcontextlost", lost);
      canvas.removeEventListener("webglcontextrestored", setup);
      area.removeEventListener("pointermove", move);
      area.removeEventListener("pointerleave", reset);
      window.removeEventListener("blur", reset);
      window.removeEventListener("scroll", reset);
      window.removeEventListener("resize", reset);
      area.removeEventListener("pointercancel", reset);
    };
  }, []);

  return (
    <div className="sculpture" aria-hidden="true">
      <Image priority src="/assets/knot.png" width={1004} height={1025} alt="" />
      <canvas ref={ref} />
      <span>
        <MousePointer2 size={34} fill="currentColor" stroke="white" />
        zziny
      </span>
    </div>
  );
}
