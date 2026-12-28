// A 224 × 180 pixel canvas. Integer steps keep the isometric edges crisp.
export function drawRoom(
  ctx: CanvasRenderingContext2D,
  active: string,
  night: boolean,
  frame = 6
) {
  const ink = night ? "#090d2b" : "#172454",
    blue = night ? "#536cff" : "#254af3",
    deep = night ? "#283589" : "#162fb7",
    mid = night ? "#7492f9" : "#799aff",
    ice = night ? "#6b7fc6" : "#dae7ff",
    shade = night ? "#3c498a" : "#9aafe7",
    white = night ? "#a4b8f4" : "#fff",
    gold = "#ffb735",
    lemon = "#ffed9a",
    pink = "#ff846c",
    skin = night ? "#ffc7a5" : "#ffd0ad",
    hair = night ? "#191933" : "#262441";
  const lift = [5, 3, 0, -2, -1, 0, 0][frame];
  ctx.clearRect(0, 0, 224, 180);
  function rect(x: number, y: number, w: number, h: number, c: string) {
    ctx.fillStyle = c;
    ctx.fillRect(Math.round(x), Math.round(y), w, h);
  }
  function line(x: number, y: number, u: number, v: number, c = ink, w = 1) {
    const n = Math.max(Math.abs(x - u), Math.abs(y - v), 1);
    for (let i = 0; i <= n; i++)
      rect(x + ((u - x) * i) / n, y + ((v - y) * i) / n, w, w, c);
  }
  function oval(x: number, y: number, w: number, h: number, c: string) {
    for (let i = -h; i <= h; i++) {
      const d = Math.round(w * Math.sqrt(1 - (i / (h + 0.3)) ** 2));
      rect(x - d, y + i, 2 * d + 1, 1, c);
    }
  }
  // Front corner, lengths of the two receding edges and height.
  function box(
    x: number,
    y: number,
    a: number,
    b: number,
    h: number,
    top = white,
    left = ice,
    right = shade
  ) {
    for (let i = -a; i <= b; i++) {
      const n = Math.floor(y - Math.abs(i) / 2);
      const t = Math.floor(y - (a + b) / 2 + Math.abs(i + a - b) / 2);
      rect(x + i, n, 1, h + 1, i < 0 ? left : right);
      rect(x + i, t, 1, n - t + 1, top);
      rect(x + i, n + h, 1, 1, ink);
      rect(x + i, n, 1, 1, ink);
      rect(x + i, t, 1, 1, ink);
      if (i === -a || i === 0 || i === b) rect(x + i, n, 1, h + 1, ink);
    }
  }
  function sparkle(x: number, y: number, c = blue) {
    rect(x - 3, y, 7, 1, c);
    rect(x, y - 4, 1, 9, c);
    rect(x - 1, y - 1, 3, 3, c);
  }
  function heart(x: number, y: number, c: string) {
    [6, 8, 9, 9, 8, 7, 6, 5, 4, 3, 2, 1].forEach((w, i) =>
      rect(x - w, y + i, 2 * w, 1, c)
    );
    rect(x - 1, y, 2, 2, white);
  }
  if (night) {
    // Cut a crescent out of the sky before painting the furniture.
    oval(181, 22, 11, 11, gold);
    oval(181, 21, 10, 10, lemon);
    ctx.save();
    ctx.globalCompositeOperation = "destination-out";
    oval(186, 17, 10, 10, ink);
    ctx.restore();
    for (const [x, y] of [
      [7, 59],
      [33, 17],
      [114, 12],
      [149, 34],
      [197, 39],
      [213, 78],
      [188, 141],
      [24, 132],
    ]) {
      rect(x, y, 2, 2, white);
    }
    sparkle(17, 27, lemon);
    sparkle(205, 15, mid);
    sparkle(163, 155, mid);
  }
  const grout = night ? "#495d9e" : "#cddafa";
  box(112, 164, 104, 104, 6, night ? "#374a87" : "#edf3ff", shade, mid);
  // Tiled floor and a cobalt rug.
  for (let i = 16; i < 104; i += 16) {
    line(112 - i, 163 - i / 2, 215 - i, 112 - i / 2, grout);
    line(112 + i, 163 - i / 2, 9 + i, 112 - i / 2, grout);
  }
  oval(110, 109, 76, 25, night ? "#1b285d" : "#c1d0fa");
  oval(120, 122, 51, 24, deep);
  oval(120, 121, 51, 23, blue);
  oval(120, 121, 47, 21, mid);
  oval(120, 121, 46, 20, blue);
  // Low cabinet, books and hardware.
  box(174, 87, 58, 25, 32, white, ice, shade);
  for (let i = 0; i < 3; i++) {
    const x = 120 + i * 18,
      y = 64 + i * 9;
    for (let j = 0; j < 15; j++) rect(x + j, y + Math.floor(j / 2), 1, 23, ink);
    for (let j = 1; j < 14; j += 4)
      rect(
        x + j,
        y + 3 + Math.floor(j / 2),
        3,
        19,
        [mid, white, blue, gold][(j - 1) / 4]
      );
  }
  for (let i = 0; i < 3; i++) line(176, 90 + i * 9, 197, 80 + i * 9, ink);
  for (let i = 0; i < 3; i++) line(184, 89 + i * 9, 189, 87 + i * 9, deep, 2);
  box(174, 83, 58, 25, 4, white, mid, deep);
  // Trophy
  box(135, 58, 10, 10, 4, ice, deep, ink);
  rect(132, 42, 6, 12, ink);
  rect(133, 42, 4, 11, gold);
  for (const dx of [-8, 8]) {
    oval(135 + dx, 36, 6, 6, ink);
    oval(135 + dx, 36, 5, 5, gold);
    oval(135 + dx, 36, 3, 3, white);
  }
  oval(135, 38, 9, 9, ink);
  oval(135, 38, 8, 8, gold);
  rect(126, 30, 19, 9, ink);
  rect(127, 31, 17, 9, gold);
  rect(129, 31, 3, 10, lemon);
  rect(125, 29, 21, 3, ink);
  rect(126, 30, 19, 1, lemon);
  sparkle(137, 37, white);
  // Camera
  box(176, 74, 22, 9, 3, ice, mid, deep);
  box(176, 60, 22, 9, 14, ice, hair, deep);
  box(171, 53, 8, 5, 4, white, shade, mid);
  oval(164, 62, 8, 8, ink);
  oval(164, 62, 7, 7, white);
  oval(164, 62, 6, 6, ink);
  oval(164, 62, 4, 4, blue);
  rect(162, 59, 3, 3, white);
  rect(172, 61, 2, 2, pink);
  // Desk with pedestal and drawer pulls
  for (const [x, y] of [
    [104, 43],
    [137, 58],
    [30, 77],
    [63, 93],
  ])
    box(x, y, 5, 5, 39, ice, mid, deep);
  box(62, 97, 29, 19, 32, ice, white, shade);
  for (let i = 0; i < 3; i++) {
    line(63, 100 + i * 10, 80, 92 + i * 10, ink);
    line(69, 102 + i * 10, 74, 100 + i * 10, deep, 2);
  }
  box(63, 94, 42, 84, 5, white, mid, deep);
  line(23, 73, 104, 33, ice, 2);
  if (night) {
    // Stepped bands of light on the desktop.
    oval(85, 59, 29, 11, "#90bcff");
    oval(84, 60, 21, 8, "#96ddff");
    for (let i = 0; i < 24; i++) {
      const x = 38 - Math.floor(i / 7);
      rect(x, 46 + i, 10 + i, 1, "#ffd76a55");
    }
    oval(53, 69, 20, 9, "#f4ad78");
    oval(53, 69, 16, 7, "#ffd880");
    oval(53, 69, 10, 5, lemon);
    line(43, 84, 62, 93, "#eca36c", 2);
  }
  // Monitor stand and screen
  box(83, 65, 12, 17, 3, ice, mid, deep);
  rect(78, 42, 7, 18, ink);
  rect(80, 43, 4, 16, shade);
  box(52, 26, 5, 50, 36, ice, shade, ink);
  // Project a 47 × 30 display onto the slanted monitor one column at a time.
  function screen(x: number, y: number, w: number, h: number, color: string) {
    for (let i = x; i < x + w; i++)
      rect(54 + i, 28 + y - Math.floor(i / 2), 1, h, color);
  }
  screen(0, 0, 47, 30, night ? "#101a4a" : white);
  screen(0, 0, 47, 5, night ? "#30428d" : ice);
  [pink, gold, "#32c99c"].forEach((color, i) =>
    screen(2 + i * 4, 1, 2, 2, color)
  );
  if (night) {
    screen(0, 5, 6, 25, "#1e3176");
    const syntax = ["#f395ff", "#66f2ff", "#ffe293"];
    [12, 20, 14, 8, 18, 5].forEach((length, row) => {
      const y = 7 + row * 4;
      const x = 8 + [0, 3, 6, 6, 3, 0][row];
      screen(2, y, 2, 2, mid);
      screen(x, y, length, 2, syntax[row % 3]);
      if (row < 5) screen(x + length + 2, y, 6, 2, "#b2bdff");
    });
    screen(15, 26, 2, 3, "#fff");
  } else {
    screen(15, 1, 24, 2, white);
    screen(4, 9, 17, 4, blue);
    for (let i = 0; i < 5; i++) screen(14 - i * 2, 13 + i * 2, 5, 2, blue);
    screen(4, 23, 17, 4, blue);
    screen(23, 24, 3, 3, blue);
    screen(28, 11, 15, 3, ink);
    screen(28, 16, 12, 2, shade);
    screen(28, 20, 15, 1, shade);
    screen(28, 24, 9, 3, blue);
  }
  if (active === "screen") {
    heart(78, 24 + lift, pink);
    sparkle(92, 19, white);
  }
  // Keyboard, mouse
  box(85, 81, 10, 27, 2, ice, mid, deep);
  for (let i = 0; i < 8; i++)
    for (let j = 0; j < 3; j++)
      rect(78 + i * 3 + j * 3, 75 - i * 1.5 + j * 1.5, 2, 2, blue);
  oval(74, 84, 4, 3, ink);
  oval(74, 83, 3, 2, white);
  if (night) {
    line(53, 61, 101, 37, "#74eaff");
    oval(45, 47, 7, 5, lemon);
    oval(45, 46, 5, 4, "#fffbe3");
  }
  // Angle lamp
  oval(39, 71, 8, 4, ink);
  oval(39, 70, 7, 3, blue);
  line(38, 68, 24, 48, ink, 4);
  line(24, 48, 38, 35, ink, 4);
  line(39, 68, 25, 48, mid, 2);
  line(25, 48, 39, 35, mid, 2);
  oval(26, 49, 3, 3, deep);
  oval(41, 41, 7, 7, ink);
  oval(41, 41, 6, 6, blue);
  line(34, 49, 49, 38, ink, 3);
  line(36, 49, 49, 40, active === "lamp" ? gold : lemon, 2);
  if (active === "lamp") {
    sparkle(47, 57 + lift, gold);
    sparkle(54, 50 - lift, gold);
  }
  if (active === "lamp") {
    oval(48, 64, 9, 4, night ? "#fffcea" : lemon);
  }
  // Chair and sneakers
  oval(126, 130, 22, 6, deep);
  rect(124, 112, 5, 19, ink);
  for (const x of [109, 126, 143]) {
    line(126, 128, x, 132, ink, 3);
    oval(x, 134, 3, 2, ink);
  }
  for (const [x, y] of [
    [105, 102],
    [94, 109],
  ]) {
    rect(x, y, 10, 19, ink);
    rect(x + 2, y, 6, 18, mid);
    oval(x + 1, y + 19, 8, 4, ink);
    oval(x + 1, y + 18, 7, 3, white);
    rect(x, y + 16, 2, 3, blue);
  }
  box(120, 120, 23, 27, 4, mid, deep, ink);
  box(114, 111, 21, 20, 7, blue, deep, ink);
  // Developer in an oversized hoodie
  oval(119, 96, 17, 17, ink);
  oval(119, 96, 15, 15, white);
  oval(127, 97, 9, 14, ice);
  rect(107, 92, 15, 4, blue);
  line(112, 97, 96, 85, ink, 10);
  line(112, 97, 96, 85, ice, 8);
  oval(97, 87, 6, 4, ink);
  oval(97, 86, 5, 3, skin);
  oval(120, 72, 19, 19, ink);
  oval(120, 72, 18, 18, hair);
  rect(105, 71, 35, 17, hair);
  oval(110, 75, 12, 13, ink);
  oval(110, 75, 11, 12, skin);
  oval(122, 68, 16, 13, hair);
  oval(111, 63, 10, 6, hair);
  rect(105, 74, 2, 5, ink);
  rect(101, 79, 4, 2, pink);
  rect(103, 83, 4, 1, hair);
  oval(118, 78, 3, 4, skin);
  oval(130, 83, 10, 10, hair);
  oval(137, 59, 9, 9, ink);
  oval(137, 59, 8, 8, hair);
  line(132, 57, 137, 54, night ? "#6369af" : "#545386", 2);
  line(111, 60, 119, 57, night ? "#6369af" : "#545386", 2);
  line(121, 57, 124, 57, night ? "#6369af" : "#545386", 2);
  line(129, 64, 134, 69, mid, 2);
  box(124, 101, 4, 25, 19, mid, deep, blue);
  line(127, 108, 145, 99, mid, 2);
  if (active === "zziny") {
    heart(152, 75 + lift, pink);
  }
  // Side table and ramen
  oval(68, 136, 17, 7, shade);
  rect(66, 116, 5, 19, ink);
  oval(68, 135, 10, 4, ink);
  oval(68, 135, 9, 3, mid);
  oval(68, 120, 18, 8, ink);
  oval(68, 118, 18, 8, ink);
  oval(68, 118, 17, 7, white);
  oval(68, 109, 12, 11, ink);
  oval(68, 109, 11, 10, blue);
  oval(68, 108, 13, 6, ink);
  oval(68, 108, 12, 5, white);
  if (night) {
    oval(68, 108, 11, 5, "#edf3ff");
    oval(68, 108, 9, 4, ice);
    oval(68, 109, 7, 3, white);
    oval(68, 110, 4, 1, "#edf3ff");
    line(54, 108, 82, 101, ink, 2);
    line(55, 111, 83, 104, ink, 2);
    if (active === "ramen") sparkle(60, 99 + lift, lemon);
  } else {
    oval(68, 108, 10, 4, gold);
    oval(65, 107, 4, 3, white);
    oval(65, 107, 2, 2, "#ff7926");
    rect(71, 109, 4, 2, "#24a888");
    line(71, 105, 86, 95, ink, 2);
    line(74, 106, 88, 99, ink, 2);
    if (active === "ramen")
      for (const x of [60, 66, 72]) {
        line(x, 101 - frame, x + 2, 98 - frame, mid);
        line(x + 2, 98 - frame, x, 95 - frame, mid);
      }
  }
  // Leafy floor plant
  oval(182, 123, 12, 5, shade);
  box(182, 115, 9, 9, 10, white, ice, mid);
  for (const [x, y] of [
    [169, 101],
    [183, 92],
    [195, 99],
    [190, 105],
    [175, 95],
  ]) {
    line(182, 111, x, y, ink, 2);
    oval(x, y, 4, 6, ink);
    oval(x, y, 3, 5, night ? "#269395" : "#32bfa1");
    rect(x - 2, y - 2, 2, 4, night ? "#67dcd0" : "#9af0cc");
  }
  if (night) {
    line(103, 65, 111, 59, "#86cfff", 2);
    line(111, 59, 119, 56, "#86cfff");
    line(94, 84, 99, 83, "#ffe6ba");
    line(56, 108, 59, 105, lemon);
    line(38, 75, 58, 85, "#fff1ba");
    line(9, 112, 111, 163, mid);
    line(113, 163, 215, 112, mid);
  }
  sparkle(14, 86, night ? gold : blue);
  sparkle(156, 20, night ? lemon : blue);
  sparkle(205, 63, mid);
  sparkle(46, 140, mid);
  if (active === "camera") sparkle(174, 47 + lift, gold);
  if (active === "award") {
    sparkle(121, 25 + lift, gold);
    sparkle(147, 20 - lift, gold);
  }
}
