"use client";

import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import styles from "./StudioDemo.module.css";

const themes = { folio: "Daybreak", orbit: "Orbit", desk: "Cloud OS" } as const;
type Theme = keyof typeof themes;
const themeIds = Object.keys(themes) as Theme[];

const descriptions = {
  folio: {
    ko: "일출로 시작해 일몰로 끝나는 한 페이지를 잡지처럼 구성했습니다. 목차에서 제목에 마우스를 올리면 작품 이미지가 따라오고, 제목을 누르면 그 자리에서 작업 이야기가 펼쳐집니다.",
    en: "I laid out a one-page magazine that opens at sunrise and closes at sunset. Hover over a title to see the artwork follow your pointer, or select it to unfold the story in place.",
  },
  orbit: {
    ko: "터미널에 명령어를 입력하거나 메뉴를 고르면 녹색 점들이 모양을 바꿉니다. 자기소개는 구, 경력은 나선, 프로젝트는 정육면체로 표현했습니다.",
    en: "Type a command or pick a menu item to reshape the green dots. I gave each section its own shape — a sphere for About, a helix for Experience and a cube for Projects.",
  },
  desk: {
    ko: "픽셀 아트 바탕화면에 작업과 소개를 아이콘으로 배치했습니다. PC에서는 창을 옮기거나 작업표시줄에 접어 둘 수 있고, 모바일에서는 한 번에 한 창씩 보여줍니다.",
    en: "I turned projects and profile sections into icons on a pixel art desktop. Move windows around or minimize them to the taskbar on a computer. On a phone, one window fills the workspace at a time.",
  },
};

function Artwork({ theme }: { theme: Theme }) {
  if (theme === "folio")
    return (
      <svg
        aria-hidden="true"
        viewBox="0 0 500 150"
        className={styles.hills}
        preserveAspectRatio="none"
      >
        <circle cx="250" cy="93" r="75" fill="#f74c25" />
        <path
          fill="#d2bfaa"
          d="M0 88 60 62 103 75 165 102 222 85 267 92 347 53 391 60 472 23 500 19V150H0Z"
        />
        <path
          fill="#907e70"
          d="M0 62 40 73 84 68 128 85 187 87 273 120 370 95 428 82 500 89V150H0Z"
        />
        <path
          fill="#39302b"
          d="M0 119 67 98 110 107 218 139 277 116 318 118 405 82 432 87 500 60V150H0Z"
        />
      </svg>
    );
  if (theme === "orbit")
    return (
      <svg
        aria-hidden="true"
        viewBox="-110 -110 220 220"
        className={styles.ring}
      >
        {Array.from({ length: 72 }, (_, i) => (
          <ellipse
            key={i}
            rx="26"
            ry="38"
            cx="65"
            transform={`rotate(${i * 5})`}
            fill="none"
            stroke="currentColor"
            strokeWidth=".95"
            strokeDasharray="1 2"
          />
        ))}
      </svg>
    );
  return (
    <svg
      aria-hidden="true"
      className={styles.flower}
      viewBox="0 0 18 18"
      fill="#ffaccd"
      stroke="#251f49"
      strokeWidth="1.1"
    >
      <path d="M7 1h4v4h2V4h4v5h-4v2h2v5h-5v-3H8v3H3v-5h2V9H1V4h4v1h2Z" />
      <path fill="#ffda64" d="M5 5h8v7H5Z" />
      <path d="M7.5 7v1.5m3-1.5v1.5M8 10h2" />
    </svg>
  );
}

function TemplateGuide({ ko }: { ko: boolean }) {
  return (
    <section className="cs-story-section">
      <h2>
        {ko
          ? "같은 내용, 세 가지 다른 경험"
          : "One portfolio, three ways to explore it"}
      </h2>
      <ul className={styles.guide}>
        {themeIds.map((key) => (
          <li key={key}>
            <a
              href={`https://studio.zziny.me/templates/${key}${ko ? "" : "-en"}.html`}
              target="_blank"
              rel="noopener noreferrer"
            >
              <div
                aria-hidden="true"
                className={`${styles.preview} ${styles.thumb}`}
                data-theme-name={key}
              >
                <Artwork theme={key} />
              </div>
              <div className={styles.description}>
                <h3>
                  {themes[key]}
                  <ArrowUpRight aria-hidden size={17} />
                  <span className="sr-only">
                    {ko
                      ? " 템플릿 새 탭에서 열기"
                      : " — Open template in a new tab"}
                  </span>
                </h3>
                <p>{descriptions[key][ko ? "ko" : "en"]}</p>
              </div>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function StudioDemo({ ko }: { ko: boolean }) {
  const [theme, setTheme] = useState<Theme>("folio");
  const [name, setName] = useState("Alex Morgan");
  const [role, setRole] = useState("Product Designer");
  const display = name.trim() || (ko ? "이름" : "Name");
  const [first, ...last] = display.split(/\s+/);
  return (
    <>
      <section
        className={styles.demo}
        aria-label={ko ? "미니 에디터" : "Mini editor"}
      >
        <div className={styles.top}>
          <strong>{ko ? "미니 에디터" : "Mini editor"}</strong>
          <a
            href={`https://studio.zziny.me/editor/?template=${theme}&lang=${ko ? "ko" : "en"}`}
            target="_blank"
            rel="noopener noreferrer"
          >
            {ko ? "실제 에디터 열기" : "Open full editor"}{" "}
            <ArrowUpRight size={15} aria-hidden />
          </a>
        </div>
        <div
          className={styles.options}
          role="group"
          aria-label={ko ? "템플릿" : "Template"}
        >
          {themeIds.map((key) => (
            <button
              key={key}
              aria-pressed={theme === key}
              onClick={() => setTheme(key)}
            >
              {themes[key]}
            </button>
          ))}
        </div>
        <div className={styles.body}>
          <div className={styles.inputs}>
            <label>
              {ko ? "이름" : "Name"}
              <input
                value={name}
                maxLength={24}
                onChange={(e) => setName(e.target.value)}
                autoComplete="off"
              />
            </label>
            <label>
              {ko ? "직무" : "Role"}
              <input
                value={role}
                maxLength={32}
                onChange={(e) => setRole(e.target.value)}
                autoComplete="off"
              />
            </label>
            <p>
              {ko
                ? "이름과 직무를 바꾸고 세 가지 디자인을 비교해 보세요. 입력한 내용은 저장되지 않아요."
                : "Edit the fields and compare all three designs. This demo doesn’t save your input."}
            </p>
          </div>
          <div key={theme} className={styles.preview} data-theme-name={theme}>
            <Artwork theme={theme} />
            <div className={styles.copy}>
              <span>{role}</span>
              <strong
                style={{
                  fontSize:
                    display.length > 18
                      ? "4.6cqw"
                      : display.length > 12
                        ? "6cqw"
                        : undefined,
                }}
              >
                {theme === "desk" ? "Hi, I’m " : ""}
                {first}
                {last.length > 0 && (
                  <>
                    {" "}
                    <i>{last.join(" ")}</i>
                  </>
                )}
                {theme === "desk" ? "!" : ""}
              </strong>
            </div>
          </div>
        </div>
      </section>
      <TemplateGuide ko={ko} />
    </>
  );
}
