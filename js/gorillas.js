/* =====================================================================
   3. DOS OVERLAY — JAVASCRIPT  (copy this block into your site)
   Modules: Config · Terminal engine · Shell · Gorillas · Triggers
   Events:  window 'dos:open' / 'dos:close'  (e.g. call lenis.stop()/start())
   API:     window.DOS.open() / .close() / .toggle()
   ===================================================================== */
(() => {
  "use strict";

  /* ---------- Config: edit me ---------- */
  const CFG = {
    prompt: "C:\\PORTFOLIO>",
    cursor: "█", // swap for '_' for a classic underscore cursor
    resumeUrl: "isaac-stanfield-resume.pdf",
    listing: [
      ["ABOUT", "TXT", 512],
      ["PROJECTS", "TXT", 1024],
      ["CONTACT", "TXT", 256],
      ["RESUME", "PDF", 48213],
      ["GORILLA", "BAS", 9216],
    ],
    files: {
      "about.txt": [
        "Hi! I am <YOUR NAME>, an interactive designer.",
        "I craft original web experiences built on motion, creative layouts and minimalism.",
      ],
      "projects.txt": [
        "01 Aurora    - Web / Motion",
        "02 Lumen     - Identity / Web",
        "03 Halcyon   - Web / Editorial",
        "04 Meridian  - Web / 3D",
        "05 Obsidian  - Photo / Film",
        "06 Solstice  - Product / Web",
      ],
      "contact.txt": [
        "EMAIL: hello@studio.example",
        "Type RESUME to open my resume.",
      ],
    },
  };

  /* ---------- Terminal engine ---------- */
  const $ = (s) => document.querySelector(s);
  const dos = $("#dos"),
    out = $("#dos-out"),
    lineEl = $("#dos-line"),
    inp = $("#dos-input"),
    screenEl = $("#dos-screen"),
    gameBox = $("#dos-game"),
    cv = $("#dos-cv"),
    gin = [$("#gin0"), $("#gin1")];
  const esc = (s) =>
    String(s).replace(
      /[&<>]/g,
      (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;" })[c],
    );
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  let isOpen = false,
    session = 0,
    reading = null,
    gameActive = false,
    lastFocus = null;
  const hist = [];
  let hi = 0;

  const print = (t = "", cls) => {
    out.insertAdjacentHTML(
      "beforeend",
      (cls ? `<span class="${cls}">${esc(t)}</span>` : esc(t)) + "\n",
    );
    screenEl.scrollTop = screenEl.scrollHeight;
  };
  const clearScreen = () => {
    out.innerHTML = "";
  };

  /* Reads one line. Resolves with the text; rejects ('CLOSE'|'ABORT') if cancelled.
   keep:true leaves the finished line in `el` (used for in-game prompts). */
  function readLine(
    prompt,
    { el = lineEl, keep = false, max = 60, history = false } = {},
  ) {
    return new Promise((resolve, reject) => {
      inp.value = "";
      inp.maxLength = max;
      hi = hist.length;
      const draw = (cursor = true) => {
        el.innerHTML =
          esc(prompt) +
          esc(inp.value) +
          (cursor ? `<span class="blk">${CFG.cursor}</span>` : "");
        screenEl.scrollTop = screenEl.scrollHeight;
      };
      reading = {
        draw,
        history,
        submit() {
          const v = inp.value;
          reading = null;
          if (keep) draw(false);
          else {
            print(prompt + v);
            el.innerHTML = "";
          }
          resolve(v);
        },
        cancel(why) {
          reading = null;
          el.innerHTML = "";
          reject(why);
        },
      };
      draw();
      inp.focus();
    });
  }
  inp.addEventListener("input", () => reading && reading.draw());
  inp.addEventListener("blur", () => {
    if (isOpen) setTimeout(() => inp.focus(), 0);
  });
  dos.addEventListener("pointerdown", () => inp.focus());

  function openDos() {
    if (isOpen) return;
    isOpen = true;
    lastFocus = document.activeElement;
    dos.classList.add("open");
    dos.setAttribute("aria-hidden", "false");
    document.documentElement.classList.add("dos-open");
    window.dispatchEvent(new CustomEvent("dos:open"));
    inp.focus();
    boot();
  }
  function closeDos() {
    if (!isOpen) return;
    isOpen = false;
    session++;
    gameActive = false;
    reading && reading.cancel("CLOSE");
    dos.classList.remove("open");
    dos.setAttribute("aria-hidden", "true");
    document.documentElement.classList.remove("dos-open");
    window.dispatchEvent(new CustomEvent("dos:close"));
    lastFocus && lastFocus.focus && lastFocus.focus();
  }

  async function boot() {
    const me = ++session;
    clearScreen();
    gameBox.hidden = true;
    screenEl.hidden = false;
    for (const l of [
      "MS-DOS Version 5.00",
      "(C)Copyright Microsoft Corp 1981-1991.",
      "",
    ]) {
      print(l);
      await sleep(l ? 280 : 150);
      if (me !== session) return;
    }
    shell(me);
  }

  /* ---------- Shell ---------- */
  async function shell(me) {
    while (me === session) {
      let c;
      try {
        c = await readLine(CFG.prompt, { history: true, max: 80 });
      } catch {
        return;
      }
      c = c.trim();
      if (c) hist.push(c);
      await run(c);
    }
  }
  async function run(c) {
    if (!c) return;
    const [raw, ...rest] = c.split(/\s+/),
      cmd = raw.toLowerCase(),
      arg = rest.join(" ").toLowerCase();
    switch (cmd) {
      case "help":
      case "?":
        [
          "DIR       List files",
          "TYPE <file>  Show a text file (about.txt, projects.txt, contact.txt)",
          "RESUME    Open my resume",
          "GORILLA   Play GORILLA.BAS",
          "CLS       Clear the screen",
          "VER  DATE  TIME  MEM",
          "EXIT      Return to the website",
        ].forEach((l) => print(l));
        break;
      case "dir":
      case "ls": {
        print(" Volume in drive C is PORTFOLIO");
        print(" Directory of C:\\PORTFOLIO");
        print();
        let total = 0;
        CFG.listing.forEach(([n, e, s]) => {
          total += s;
          print(
            `${n.padEnd(9)}${e.padEnd(4)}${String(s).padStart(10)}  04-07-91  12:00a`,
          );
        });
        print(
          `${String(CFG.listing.length).padStart(9)} file(s)${String(total).padStart(11)} bytes`,
        );
        print(`${"1,474,560".padStart(29)} bytes free`);
        break;
      }
      case "type":
      case "cat": {
        const f = CFG.files[arg];
        f
          ? f.forEach((l) => print(l))
          : print(
              arg
                ? "File not found - " + arg.toUpperCase()
                : "Required parameter missing",
            );
        break;
      }
      case "cls":
      case "clear":
        clearScreen();
        break;
      case "ver":
        print("MS-DOS Version 5.00");
        break;
      case "date":
        print("Current date is " + new Date().toDateString());
        break;
      case "time":
        print("Current time is " + new Date().toLocaleTimeString());
        break;
      case "echo":
        print(rest.join(" "));
        break;
      case "mem":
        print("655360 bytes total conventional memory");
        print("Plenty of room for a gorilla.");
        break;
      case "cd":
      case "cd..":
        print("Invalid directory");
        break;
      case "exit":
      case "quit":
        closeDos();
        break;
      case "resume":
      case "resume.pdf":
        print("Opening RESUME.PDF...");
        window.open(CFG.resumeUrl, "_blank", "noopener");
        break;
      case "gorilla":
      case "gorilla.bas":
      case "qbasic":
        await gorillas();
        break;
      default:
        print("Bad command or file name");
    }
  }

  /* ---------- Gorillas (clone of the 1991 QBasic classic) ---------- */
  const W = 640,
    H = 350,
    SUN = { x: W / 2, y: 26 };
  const c2 = cv.getContext("2d");
  c2.imageSmoothingEnabled = false;
  const skyCv = document.createElement("canvas");
  skyCv.width = W;
  skyCv.height = H; // buildings live here (alpha = solid)
  const sc = skyCv.getContext("2d", { willReadFrequently: true });
  const rnd = (a, b) => a + Math.random() * (b - a);
  const circ = (ctx, x, y, r) => {
    ctx.beginPath();
    ctx.arc(x, y, r, 0, 7);
    ctx.fill();
  };
  const tick = () =>
    new Promise((r) => requestAnimationFrame(r)).then(() => {
      if (abort || !isOpen) throw "ABORT";
    });
  let G = null,
    abort = false;

  async function askNum(prompt, el, lo, hi) {
    for (;;) {
      const n = parseFloat(await readLine(prompt, { el, keep: true, max: 6 }));
      if (!isNaN(n) && n >= lo && n <= hi) return n;
    }
  }
  async function askDef(p, d, lo, hi) {
    for (;;) {
      const v = (await readLine(p, { max: 6 })).trim();
      if (v === "") return d;
      const n = parseFloat(v);
      if (n >= lo && n <= hi) return n;
      print(`Please enter a number from ${lo} to ${hi}.`);
    }
  }

  async function gorillas() {
    gameActive = true;
    abort = false;
    try {
      clearScreen();
      [
        "",
        "            G O R I L L A S   (PORTFOLIO EDITION)",
        "",
        " Your mission: hit the other gorilla with an exploding banana by",
        " choosing the ANGLE and VELOCITY of your throw. Allow for gravity,",
        " the city skyline, and the wind (the red arrow at the bottom;",
        " longer arrow = stronger wind).",
        "",
        " Player 1 throws right, Player 2 throws left. ESC quits to DOS.",
        "",
      ].forEach((l) => print(l, l.includes("G O R") ? "hi" : ""));
      await readLine("Press ENTER to continue...");
      clearScreen();
      const n1 =
        (
          await readLine("Name of Player 1 (Default = 'Player 1'): ", {
            max: 10,
          })
        ).trim() || "Player 1";
      const n2 =
        (
          await readLine("Name of Player 2 (Default = 'Player 2'): ", {
            max: 10,
          })
        ).trim() || "Player 2";
      const pts = await askDef(
        "Play to how many total points (Default = 3)? ",
        3,
        1,
        20,
      );
      const grav = await askDef(
        "Gravity in Meters/Sec (Earth = 9.8)? ",
        9.8,
        1,
        50,
      );

      screenEl.hidden = true;
      gameBox.hidden = false;
      G = {
        p: [
          { name: n1, score: 0 },
          { name: n2, score: 0 },
        ],
        grav,
        wind: 0,
      };
      let starter = 1;
      while (G.p[0].score < pts && G.p[1].score < pts) {
        newRound();
        starter = 1 - starter;
        let turn = starter;
        render();
        await sleep(500);
        for (;;) {
          const el = gin[turn];
          el.innerHTML = "<div></div><div></div>";
          const ang = await askNum("Angle: ", el.children[0], 0, 360);
          const vel = await askNum("Velocity: ", el.children[1], 1, 300);
          el.innerHTML = "";
          const r = await fly(turn, ang, vel);
          if (r) {
            G.p[r.winner].score++;
            await victory(r.winner);
            break;
          }
          turn = 1 - turn;
        }
      }
      const w = G.p[0].score > G.p[1].score ? G.p[0] : G.p[1];
      render({ over: true });
      await sleep(2200);
      gameBox.hidden = true;
      screenEl.hidden = false;
      clearScreen();
      print(`GAME OVER!  ${w.name} wins.`, "hi");
      print(
        `${G.p[0].name}: ${G.p[0].score}   ${G.p[1].name}: ${G.p[1].score}`,
      );
      print();
    } catch (e) {
      if (e !== "ABORT" && e !== "CLOSE") throw e;
      if (isOpen) {
        clearScreen();
        print("Break.");
      }
    } finally {
      gameActive = false;
      gameBox.hidden = true;
      screenEl.hidden = false;
      gin.forEach((g) => (g.innerHTML = ""));
    }
  }

  /* City: random skyline with a slope pattern; gorillas sit on buildings 2–3 from each edge */
  function newRound() {
    sc.clearRect(0, 0, W, H);
    const mode = Math.floor(Math.random() * 6),
      cols = ["#aa0000", "#00aaaa", "#aaaaaa"],
      bs = [];
    let x = 0,
      prev = -1;
    while (x < W) {
      let w = Math.round(rnd(40, 70));
      if (W - x < w + 40) w = W - x;
      const t = x / W,
        base = [
          60 + t * 120,
          180 - t * 120,
          60 + Math.abs(t - 0.5) * 240,
          180 - Math.abs(t - 0.5) * 240,
          110,
          110,
        ][mode];
      const h = Math.round(Math.max(50, Math.min(200, base + rnd(-35, 35))));
      let ci;
      do {
        ci = Math.floor(Math.random() * 3);
      } while (ci === prev);
      prev = ci;
      sc.fillStyle = cols[ci];
      sc.fillRect(x, H - h, w, h);
      for (let wx = x + 4; wx + 4 <= x + w - 3; wx += 10)
        for (let wy = H - h + 5; wy + 7 < H - 6; wy += 13) {
          sc.fillStyle = Math.random() < 0.65 ? "#ffff55" : "#555555";
          sc.fillRect(wx, wy, 4, 7);
        }
      bs.push({ x, w, h });
      x += w;
    }
    const i0 = 1 + (Math.random() < 0.5 ? 0 : 1),
      i1 = bs.length - 2 - (Math.random() < 0.5 ? 0 : 1);
    [i0, i1].forEach((bi, k) => {
      const b = bs[bi],
        p = G.p[k];
      p.x = Math.round(b.x + b.w / 2);
      p.y = H - b.h;
      p.arm = 0;
      p.dead = false;
    });
    let w = Math.round(rnd(-5, 5));
    if (Math.random() > 0.9) w += Math.sign(w || 1) * Math.round(rnd(0, 5));
    G.wind = w;
  }

  /* Throw: x = x0+vx·t+½(wind/5)t², y = y0−(vy·t−½g·t²). Player 2 mirrors the angle. */
  async function fly(pl, angle, vel) {
    const g = G.p[pl],
      a = ((pl ? 180 - angle : angle) * Math.PI) / 180,
      vx = vel * Math.cos(a),
      vy = vel * Math.sin(a);
    g.arm = pl ? 1 : 2;
    render();
    await sleep(160);
    g.arm = 0;
    render();
    await sleep(60);
    const x0 = g.x + (pl ? -13 : 13),
      y0 = g.y - 36;
    let t = 0,
      f = 0,
      shock = false,
      x = x0,
      y = y0;
    for (;;) {
      for (let s = 0; s < 3; s++) {
        t += 0.03;
        x = x0 + vx * t + 0.5 * (G.wind / 5) * t * t;
        y = y0 - (vy * t - 0.5 * G.grav * t * t);
        if (x < -20 || x > W + 20 || y > H + 10 || t > 150) return null;
        shock = Math.hypot(x - SUN.x, y - SUN.y) < 18;
        for (let j = 0; j < 2; j++) {
          const o = G.p[j];
          if (
            !o.dead &&
            (j !== pl || t > 0.7) &&
            Math.abs(x - o.x) < 15 &&
            y > o.y - 34 &&
            y < o.y
          ) {
            await explode(x, y, 40, j);
            return { winner: 1 - j };
          }
        }
        if (
          x >= 0 &&
          x < W &&
          y >= 0 &&
          y < H &&
          sc.getImageData(x | 0, y | 0, 1, 1).data[3] > 0
        ) {
          await explode(x, y, 24);
          return null;
        }
      }
      render({ ban: [x, y, f >> 1], shock });
      f++;
      await tick();
    }
  }
  async function explode(x, y, R, j) {
    const fx = (r) => (ctx) => {
      ctx.fillStyle = "#ff5555";
      circ(ctx, x, y, r);
      ctx.fillStyle = "#ffaa00";
      circ(ctx, x, y, r * 0.7);
      ctx.fillStyle = "#ffff55";
      circ(ctx, x, y, r * 0.4);
    };
    for (let r = 2; r <= R; r += R / 12) {
      render({ fx: fx(r) });
      await tick();
    }
    if (j !== undefined) G.p[j].dead = true;
    sc.globalCompositeOperation = "destination-out";
    circ(sc, x, y, R * (j === undefined ? 0.9 : 0.7));
    sc.globalCompositeOperation = "source-over";
    for (let r = R; r > 0; r -= R / 8) {
      render({ fx: fx(r) });
      await tick();
    }
    render();
    await sleep(250);
  }
  async function victory(w) {
    for (let i = 0; i < 10; i++) {
      G.p[w].arm = i % 2 ? 1 : 2;
      render();
      await sleep(170);
    }
    G.p[w].arm = 0;
    render();
    await sleep(500);
  }

  /* Drawing */
  function render(o = {}) {
    const c = c2;
    c.fillStyle = "#0000aa";
    c.fillRect(0, 0, W, H);
    drawSun(c, o.shock);
    c.drawImage(skyCv, 0, 0);
    G.p.forEach((p) => {
      if (!p.dead) drawGorilla(c, p.x, p.y, p.arm);
    });
    drawWind(c);
    drawScore(c);
    if (o.ban) {
      const [x, y, r] = o.ban;
      c.save();
      c.translate(x | 0, y | 0);
      c.rotate((r * Math.PI) / 2);
      c.strokeStyle = "#ffff55";
      c.lineWidth = 3;
      c.beginPath();
      c.arc(0, 0, 5, 0.2 * Math.PI, 1.1 * Math.PI);
      c.stroke();
      c.restore();
    }
    if (o.fx) o.fx(c);
    if (o.over) {
      c.fillStyle = "#000";
      c.fillRect(W / 2 - 110, H / 2 - 22, 220, 44);
      c.fillStyle = "#fff";
      c.font = "28px VT323,monospace";
      c.textAlign = "center";
      c.textBaseline = "middle";
      c.fillText("G A M E   O V E R !", W / 2, H / 2);
    }
  }
  function drawSun(c, shock) {
    const { x, y } = SUN;
    c.fillStyle = c.strokeStyle = "#ffff55";
    c.lineWidth = 2;
    for (let i = 0; i < 8; i++) {
      const a = (i * Math.PI) / 4;
      c.beginPath();
      c.moveTo(x + Math.cos(a) * 15, y + Math.sin(a) * 15);
      c.lineTo(x + Math.cos(a) * 22, y + Math.sin(a) * 22);
      c.stroke();
    }
    circ(c, x, y, 11);
    c.fillStyle = "#000";
    c.fillRect(x - 5, y - 4, 3, 3);
    c.fillRect(x + 2, y - 4, 3, 3);
    if (shock) {
      c.beginPath();
      c.ellipse(x, y + 5, 3, 4, 0, 0, 7);
      c.fill();
    } else {
      c.strokeStyle = "#000";
      c.lineWidth = 1.5;
      c.beginPath();
      c.arc(x, y + 1, 6, 0.15 * Math.PI, 0.85 * Math.PI);
      c.stroke();
    }
  }
  function drawGorilla(c, x, y, arm) {
    const B = "#ffaa55",
      D = "#aa5500",
      L = "#ffd9a8",
      R = (a, b, w, h, col) => {
        c.fillStyle = col;
        c.fillRect(x + a, y + b, w, h);
      };
    R(-8, -8, 6, 8, D);
    R(2, -8, 6, 8, D); // legs
    R(-10, -22, 20, 15, B);
    R(-6, -20, 12, 9, L); // torso + chest
    R(-6, -32, 12, 10, B);
    R(-4, -30, 8, 6, L);
    R(-3, -29, 2, 2, "#000");
    R(1, -29, 2, 2, "#000"); // head
    arm === 1 || arm === 3
      ? (R(-15, -38, 4, 18, D), R(-15, -41, 4, 4, B))
      : R(-15, -22, 4, 14, D); // left arm
    arm === 2 || arm === 3
      ? (R(11, -38, 4, 18, D), R(11, -41, 4, 4, B))
      : R(11, -22, 4, 14, D); // right arm
  }
  function drawWind(c) {
    const L = G.wind * 5;
    if (!L) return;
    const y = H - 24,
      x = W / 2,
      d = Math.sign(L);
    c.strokeStyle = "#ff5555";
    c.lineWidth = 2;
    c.beginPath();
    c.moveTo(x, y);
    c.lineTo(x + L, y);
    c.moveTo(x + L, y);
    c.lineTo(x + L - d * 6, y - 4);
    c.moveTo(x + L, y);
    c.lineTo(x + L - d * 6, y + 4);
    c.stroke();
  }
  function drawScore(c) {
    const s = `${G.p[0].name}>${G.p[0].score}<  SCORE  >${G.p[1].score}<${G.p[1].name}`;
    c.font = "16px VT323,'Courier New',monospace";
    c.textAlign = "center";
    c.textBaseline = "middle";
    const w = c.measureText(s).width + 12;
    c.fillStyle = "#000";
    c.fillRect(W / 2 - w / 2, H - 16, w, 16);
    c.fillStyle = "#aaa";
    c.fillText(s, W / 2, H - 8);
  }

  /* ---------- Triggers & global keys ---------- */
  let typed = "",
    lastKey = 0;
  window.addEventListener(
    "keydown",
    (e) => {
      if (isOpen) {
        // terminal captures everything
        e.stopPropagation();
        const k = e.key;
        if (k === "Escape") {
          e.preventDefault();
          if (gameActive) {
            abort = true;
            reading && reading.cancel("ABORT");
          } else closeDos();
          return;
        }
        if (k === "~" || e.code === "Backquote") {
          e.preventDefault();
          closeDos();
          return;
        }
        if (k === "Enter") {
          e.preventDefault();
          reading && reading.submit();
          return;
        }
        if (k === "Tab") {
          e.preventDefault();
          return;
        }
        if (
          (k === "ArrowUp" || k === "ArrowDown") &&
          reading &&
          reading.history
        ) {
          e.preventDefault();
          hi = Math.max(
            0,
            Math.min(hist.length, hi + (k === "ArrowUp" ? -1 : 1)),
          );
          inp.value = hist[hi] || "";
          reading.draw();
          return;
        }
        if (document.activeElement !== inp) inp.focus();
        return;
      }
      const t = e.target;
      if (
        t &&
        t.closest &&
        t.closest(
          'input,textarea,select,[contenteditable=""],[contenteditable="true"]',
        )
      )
        return;
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      if (e.key === "~" || e.code === "Backquote") {
        e.preventDefault();
        openDos();
        return;
      }
      if (e.key.length === 1) {
        // secret word: "dir"
        const now = Date.now();
        if (now - lastKey > 1500) typed = "";
        lastKey = now;
        typed = (typed + e.key.toLowerCase()).slice(-3);
        if (typed === "dir") {
          typed = "";
          openDos();
        }
      }
    },
    true,
  );

  window.DOS = {
    open: openDos,
    close: closeDos,
    toggle: () => (isOpen ? closeDos() : openDos()),
  };
})();

/* ===== Site hooks: pause Lenis while the terminal is open, wire footer buttons ===== */
let dosResume = null;
addEventListener("dos:open", () => {
  dosResume = { m: !lenis.isStopped, p: !!plenis && !plenis.isStopped };
  lenis.stop();
  plenis && plenis.stop();
});
addEventListener("dos:close", () => {
  if (!dosResume) return;
  if (dosResume.m) lenis.start();
  if (plenis && dosResume.p) plenis.start();
  dosResume = null;
});
document
  .getElementById("tildeBtn")
  .addEventListener("click", () => window.DOS.open());
document
  .getElementById("toTop")
  .addEventListener("click", () => lenis.scrollTo(0, { duration: 1.8 }));
