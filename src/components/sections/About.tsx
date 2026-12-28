"use client";

import { useEffect, useRef, useState } from "react";
import { useTheme } from "next-themes";
import { useLanguage } from "@/components/language-provider";
import { drawRoom } from "./pixel-room";
import styles from "./about.module.css";

const objects = [
  [
    "lamp",
    30,
    47,
    "스탠드",
    "Lamp",
    "한참 막혔던 문제가 탁 풀리는 순간이 제일 짜릿해요.",
    "Nothing beats the moment a tricky problem finally clicks.",
  ],
  [
    "screen",
    76,
    32,
    "모니터",
    "Monitor",
    "머릿속에 그린 화면이 예쁘게 나올 때가 좋아요.",
    "I love seeing a design come to life just as I pictured it.",
  ],
  [
    "award",
    135,
    38,
    "트로피",
    "Trophy",
    "친구들과 서로를 축하해 주려고 ‘상줘!’를 만들었어요.",
    "I built Sangjwo! so my friends and I could celebrate each other.",
  ],
  [
    "camera",
    168,
    61,
    "카메라",
    "Camera",
    "리뷰 블로그에 올릴 영상을 GIF로 바꾸다 지니툴을 만들었어요.",
    "Converting clips for my review blog inspired zziny tools.",
  ],
  [
    "zziny",
    120,
    79,
    "찌니",
    "zziny",
    "동료들이 저를 표현할 때 자주 쓰는 말은 ‘열정적’이에요.",
    "My coworkers often describe me as passionate.",
  ],
  [
    "ramen",
    67,
    110,
    "라멘",
    "Ramen",
    "개발하지 않을 때는 맛있는 걸 먹으러 다녀요.",
    "Off the clock, I’m usually looking for something good to eat.",
  ],
] as const;

export function About() {
  const night = useTheme().resolvedTheme === "dark";
  const ko = useLanguage().language === "ko";
  const canvas = useRef<HTMLCanvasElement>(null);
  const [selected, setSelected] = useState<number | null>(null);
  const [hover, setHover] = useState<number | null>(null);
  const index = hover ?? selected;
  const current = index === null ? null : objects[index];
  useEffect(() => {
    const ctx = canvas.current?.getContext("2d");
    if (!ctx) return;
    if (
      !current ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      drawRoom(ctx, current?.[0] ?? "", night);
      return;
    }
    let frame = 0;
    drawRoom(ctx, current[0], night, frame);
    const timer = window.setInterval(() => {
      drawRoom(ctx, current[0], night, ++frame);
      if (frame === 6) window.clearInterval(timer);
    }, 90);
    return () => window.clearInterval(timer);
  }, [current, night]);

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="container pb-16 sm:pb-24"
    >
      <div className="border-t border-foreground/15 pt-5">
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-muted-foreground">
          05 — About me
        </p>
      </div>
      <div className={styles.layout}>
        <div className={styles.copy}>
          <h2 id="about-heading">
            {ko ? "불편하면 만들어 보고," : "I build to fix things."}
            <br />
            {ko ? "재밌어도 만들어 봅니다" : "I build for fun, too"}
            <span>.</span>
          </h2>
          <p>
            {ko
              ? "한참 고민하던 문제가 어느 순간 탁 풀릴 때,\n머릿속에 그리던 화면이 예쁘게 구현됐을 때 가장 즐겁습니다."
              : "My favorite moments are when a stubborn problem finally clicks or a page looks just the way I imagined it."}
          </p>
          <p>
            {ko
              ? "리뷰 블로그를 쓰다가 영상 변환 도구를 만들고,\n친구들과 한 해를 마무리하다 서로에게 상을 줄 수 있는 사이트를 만들었습니다."
              : "Writing reviews led me to build a video converter. A year-end chat with friends led me to make a site where we could give each other awards."}
          </p>
          <p>
            {ko
              ? "동료들은 저를 열정적인 사람이라고 합니다.\n개발하지 않을 때는 맛있는 걸 먹으러 다닙니다."
              : "My teammates often call me passionate. Away from the keyboard, I’m usually out looking for good food."}
          </p>
        </div>
        <div
          className={styles.room}
          role="group"
          aria-label={ko ? "찌니의 작업실" : "zziny’s workspace"}
          onKeyDown={(e) => {
            if (e.key === "Escape") {
              setSelected(null);
              setHover(null);
            }
          }}
        >
          <div className={styles.scene}>
            <canvas width="224" height="180" ref={canvas} aria-hidden="true" />
            {objects.map(([id, x, y, label, en], i) => (
              <button
                key={id}
                type="button"
                aria-label={
                  night && id === "ramen"
                    ? ko
                      ? "빈 그릇"
                      : "Empty bowl"
                    : ko
                      ? label
                      : en
                }
                aria-pressed={selected === i}
                data-active={index === i}
                style={{
                  left: (x / 224) * 100 + "%",
                  top: (y / 180) * 100 + "%",
                }}
                onPointerEnter={(e) => {
                  if (e.pointerType === "mouse") setHover(i);
                }}
                onPointerLeave={() => setHover(null)}
                onFocus={(e) => {
                  if (e.target.matches(":focus-visible")) setHover(i);
                }}
                onBlur={() => setHover(null)}
                onClick={() => {
                  setHover(null);
                  setSelected(selected === i ? null : i);
                }}
              >
                <span aria-hidden="true">+</span>
              </button>
            ))}
          </div>
          <p className={styles.note} aria-live="polite" aria-atomic="true">
            {current
              ? current[ko ? 5 : 6]
              : ko
                ? "작업실의 + 버튼을 눌러보세요."
                : "Select a + to explore my workspace."}
          </p>
        </div>
      </div>
    </section>
  );
}
