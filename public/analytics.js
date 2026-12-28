(() => {
  const id = "G-J5BM62Q9G3";
  if (location.origin !== "https://about.zziny.me") return;

  const key = "zziny.analytics.v1";
  const prefix = "zzfolio";
  const readChoice = () => {
    try {
      return localStorage.getItem(key);
    } catch {
      return "no";
    }
  };
  let active = false;
  let lastPath;
  function gtag() {
    window.dataLayer.push(arguments);
  }

  function pageView() {
    if (!active || lastPath === location.pathname) return;
    lastPath = location.pathname;
    const referrer = document.referrer;
    gtag("event", "page_view", {
      send_to: id,
      page_location: location.origin + lastPath,
      page_referrer: /^https?:/.test(referrer) ? new URL(referrer).origin : "",
    });
  }

  function enable() {
    if (active) return;
    active = true;
    window["ga-disable-" + id] = false;
    window.dataLayer = window.dataLayer || [];
    window.gtag = gtag;
    gtag("consent", "default", {
      analytics_storage: "granted",
      ad_storage: "denied",
      ad_user_data: "denied",
      ad_personalization: "denied",
    });
    // Apply before Google tag initialization to prevent an automatic first hit.
    const settings = {
      send_page_view: false,
      cookie_domain: "none",
      cookie_prefix: prefix,
      allow_google_signals: false,
      allow_ad_personalization_signals: false,
      page_location: location.origin + location.pathname,
      page_referrer: "",
    };
    gtag("set", settings);
    gtag("js", new Date());
    gtag("config", id, settings);
    pageView();
    if (document.getElementById("ga-loader")) return;
    const tag = document.createElement("script");
    tag.id = "ga-loader";
    tag.async = true;
    tag.referrerPolicy = "no-referrer";
    tag.src = "https://www.googletagmanager.com/gtag/js?id=" + id;
    document.head.append(tag);
  }

  function choose(allow) {
    if (panel.open) panel.close();

    try {
      localStorage.setItem(key, allow ? "yes" : "no");
    } catch {
      return;
    }
    if (allow) return enable();
    window["ga-disable-" + id] = true;
    for (const cookie of document.cookie.split("; ")) {
      const name = cookie.split("=")[0];
      if (name.startsWith(prefix + "_ga"))
        document.cookie = name + "=; Max-Age=0; Path=/; Secure";
    }
    active = false;
    lastPath = undefined;
  }

  const panel = document.createElement("dialog");
  panel.setAttribute("aria-labelledby", "analytics-notice");
  panel.style.cssText =
    "position:fixed;inset:auto 12px 12px;margin:0 auto;max-width:400px;width:calc(100% - 24px);box-sizing:border-box;padding:14px;border:1px solid #ddd;border-radius:14px;background:white;color:#202126;box-shadow:0 5px 30px #0002;z-index:1000;font:14px/1.5 system-ui;word-break:keep-all";
  const notice = document.createElement("p");
  notice.id = "analytics-notice";
  notice.style.cssText = "margin:0 0 10px;color:inherit;font:inherit";
  const buttons = document.createElement("div");
  buttons.style.display = "flex";
  buttons.style.gap = "8px";
  const deny = document.createElement("button");
  const allow = document.createElement("button");
  for (const button of [deny, allow]) {
    button.type = "button";
    button.style.cssText =
      "flex:1;cursor:pointer;border:1px solid #ddd;border-radius:8px;padding:9px;background:#f6f7fa;color:inherit;font:inherit";
    button.onclick = () => choose(button === allow);
    buttons.append(button);
  }
  panel.append(notice, buttons);
  document.body.append(panel);
  const settings = document.querySelector("[data-analytics-settings]");
  function translate() {
    const en = document.documentElement.lang === "en";
    notice.textContent = en
      ? "Allow Google Analytics cookies to measure visits and usage? You can change this in the footer."
      : "방문과 이용 현황 분석을 위해 Google 애널리틱스 쿠키를 허용할까요? 하단에서 언제든 변경할 수 있어요.";
    deny.textContent = en ? "Decline" : "거절";
    allow.textContent = en ? "Allow" : "허용";
    if (settings)
      settings.textContent = en ? "Analytics cookies" : "분석 쿠키 설정";
  }
  translate();
  new MutationObserver(translate).observe(document.documentElement, {
    attributeFilter: ["lang"],
  });
  if (settings) {
    settings.hidden = false;
    settings.onclick = () => {
      if (!panel.open) panel.show();
      deny.focus();
    };
  }
  window.addEventListener("storage", (e) => {
    if (e.key !== key && e.key !== null) return;
    if (readChoice() !== "yes") {
      active = false;
      window["ga-disable-" + id] = true;
    }
    if (panel.open) panel.close();
  });
  const choice = readChoice();
  if (choice === "yes") enable();
  else if (!choice) panel.show();
  window.addEventListener("portfolio-navigation", pageView);
  window.addEventListener("project-view", (e) => {
    if (active)
      gtag("event", "project_view", { send_to: id, project_id: e.detail });
  });
  document.addEventListener(
    "click",
    (e) => {
      if (!active) return;
      const link = e.target.closest("a");
      if (!link) return;
      if (
        link.origin === location.origin &&
        /^\/resume-jang-hyejin(-en)?\.pdf$/.test(link.pathname)
      )
        gtag("event", "resume_download", {
          send_to: id,
          language: link.pathname.endsWith("-en.pdf") ? "en" : "ko",
        });
      else if (link.protocol === "mailto:" || link.hostname === "github.com")
        gtag("event", "contact_click", {
          send_to: id,
          channel: link.protocol === "mailto:" ? "email" : "github",
        });
    },
    true
  );
})();
