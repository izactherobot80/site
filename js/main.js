gsap.registerPlugin(ScrollTrigger);

// Always start at the top on load, reload and back/forward navigation
ScrollTrigger.clearScrollMemory("manual");
window.scrollTo(0, 0);

// Also covers the browser's back/forward cache, which skips a normal reload
addEventListener("pageshow", (e) => {
  if (e.persisted) {
    window.scrollTo(0, 0);
    lenis.scrollTo(0, { immediate: true, force: true });
    ScrollTrigger.refresh();
  }
});

const R = "https://is.stanfield.work/img/";
const P = [
  {
    t: "BrandPulse",
    c: "AI / Brand / Metrics",
    img: "brandpulse1.jpg",
    s: "As buyers increasingly research aircraft and aviation services inside conversational AI tools rather than traditional search engines, marketing leadership lacked visibility into how multi-brand enterprise portfolio appeared in AI-generated answers. Manual spot-checking was inconsistent and too small a sample to measure true brand presence or competitive positioning across different models.",
    cr: "Project Lead, Developer & Data Analyst",
    stack: [
      "Python",
      "Multi-LLM APIs",
      "AI Evaluation Agent",
      "GitHub Copilot",
    ],
    body: `
    ## What I Owned & Built

- **Discovery & Metric Design:** Defined the core tracking framework—measuring brand mention rate, competitive share of voice, and response positioning across buyer-intent categories rather than relying on anecdotal prompts.
- **Prompt Architecture:** Built a structured benchmark set of 200 prompts per brand to capture statistically meaningful visibility across multiple LLMs.
- **Python Pipeline & Agent Development:** Built an automated Python system (accelerated with GitHub Copilot) to execute batch prompt runs across models, paired with an AI agent that parses unstructured responses, extracts brand and competitor mentions, and scores results.
- **Data Analysis & Reporting:** Synthesized processed outputs into clear report-out metrics, giving stakeholders an actionable baseline of brand visibility by model and prompt category.

## Key Outcomes

- **Scale & Repeatability:** Automated execution and scoring across **200 prompts per brand**, turning hours of manual querying into a repeatable benchmark.
- **Automated Qualitative Scoring:** Replaced manual response reading with a dedicated evaluation agent capable of consistently categorizing unstructured LLM outputs.
- **Decision-Ready Intelligence:** Delivered executive-ready share-of-voice reporting to guide content strategy and digital visibility priorities.
`,
  },
  {
    t: "UPGRADES",
    c: "Project Lead / Web",
    img: "upgrades1.jpg",
    img2: "upgrades2.jpg",
    img3: "upgrades3.jpg",
    s: "Aircraft owners and operators needed a clearer way to browse aftermarket avionics, connectivity, engine, and airframe upgrades by aircraft series and request quotes. The build required aligning multiple internal product and marketing teams around one scalable content model without letting competing feedback stall delivery.",
    cr: "Web Project Lead, Front-end Developer, Sitecore Developer & Content Migration",
    url: "https://upgrades.txtav.com",
    stack: [
      "Sitecore",
      "HTML",
      "CSS",
      "JS",
      "Marketo",
      "OneTrust",
      "GA4",
      "GTM",
      ".NET",
      "React",
    ],
    body: `
    ## What I Owned & Built

    - **Discovery & Planning:** Ran stakeholder discovery, consolidated feedback into a single backlog, and wrote user stories to lock scope early.
    - **Architecture & Wireframes:** Organized upgrade data by aircraft model and category, creating functional wireframes that handed off cleanly to visual design.
    - **CMS & Development:** Built reusable Sitecore SXA templates and renderings, wired up frontend presentation and inquiry workflows, and authored launch content directly in the CMS.
    - **Launch & Hypercare:** Led pre-launch QA and cutover, then managed post-launch hypercare to resolve early friction and establish clean authoring patterns.

    ## Key Outcomes

    - **End-to-End Ownership:** Took the initiative from initial stakeholder alignment through CMS build, content entry, and live hypercare.
    - **Scalable Publishing:** Structured modular Sitecore components so new aircraft upgrades and regional offerings can be added consistently.
    - **Clearer Conversion Paths:** Simplified how operators evaluate OEM upgrade value and submit tailored inquiry requests.
    `,
  },
  {
    t: "ASCEND",
    c: "Digital Project Lead / Web",
    img: "ascend2.jpg",
    img2: "ascend1.jpg",
    img3: "ascend3.jpg",
    s: "To unveil a brand-new, not-yet-built aircraft at a major European aviation industry event, the team needed both a pre-reveal teaser site and a high-impact product page—built from scratch in one month with minimal finalized content. The page had to debut refreshed brand styling and feel genuinely innovative while translating agency Figma comps into a compliant, consistent enterprise web experience.",
    cr: "Web Project Lead, Front-end Developer, Sitecore Developer & Content Migration",
    url: "https://cessna.txtav.com/citation/ascend",
    stack: ["Sitecore", "HTML", "CSS", "JS", "Marketo", "GA4", "GTM", ".NET"],
    body: `
    ## What I Owned & Built

    - **Agency & Stakeholder Alignment:** Coordinated across an external creative agency, internal marketing teams, and aircraft product experts to gather, structure, and approve sparse pre-launch content on a rapid cadence.
    - **Design Review & Adaptation:** Translated agency Figma designs into production code, adapting layouts as needed to uphold brand consistency, visual hierarchy, and corporate compliance standards.
    - **Interactive Feature & CMS Build:** Engineered a custom interactive experience allowing visitors to explore cabin interior and avionics features by clicking through key value propositions, alongside Sitecore templates, teaser pages, and enterprise lead-capture forms.
    - **Event-Driven Launch & Hypercare:** Delivered both the teaser site and full product reveal page on schedule for the European trade show debut, managing QA, cutover, and post-launch support.

    ## Key Outcomes

    - **Award-Winning Execution:** Won an **American Marketing Association (AMA) award** alongside the marketing team for the product launch campaign and web experience.
    - **1-Month Dual-Site Delivery:** Shipped both a lead-generating teaser experience and a custom interactive product page in four weeks despite minimal upfront content.
    - **Elevated Product Storytelling:** Replaced static spec sheets with a click-through interior and avionics showcase that reinforced brand innovation.
    `,
  },
  {
    t: "TRU",
    c: "Digital Project Lead / Web",
    img: "tru1.jpg",
    img2: "tru2.jpg",
    img3: "tru3.jpg",
    s: "Following a corporate rebrand, TRU Simulation was running on a legacy version of Drupal that had reached end-of-support—creating short deadline to migrate the entire site onto Sitecore. Alongside the platform move and visual brand alignment, critical product information lived only in offline sales brochures and needed to be re-architected into discoverable web pages.",
    cr: "Web Project Lead, Front-end Developer, Sitecore Developer & Content Migration",
    url: "https://trusimulation.com",
    stack: ["Sitecore", "HTML", "CSS", "JS", "Marketo", "GA4", "GTM", ".NET"],
    body: `
    ## What I Owned & Built

    - **Sales & Marketing Alignment:** Partnered with sales and marketing stakeholders to prioritize product lines, align messaging with the new brand identity, and keep a 4-month migration schedule on track.
    - **Sitecore & Frontend Engineering:** Built Sitecore templates and modular components alongside responsive frontend interfaces using .NET, React, HTML, CSS, and JavaScript.
    - **Marketing Tech & Compliance Integration:** Wired up Marketo lead capture, OneTrust consent management, and GA4/GTM analytics tracking for full post-launch visibility.
    - **Brochure-to-Web Content Transformation:** Deconstructed **five core product brochures** and rebuilt their technical specifications and value propositions into structured, web-native pages.
    - **Launch & Hypercare:** Managed pre-launch QA, legacy Drupal cutover, and post-launch hypercare to ensure a smooth transition with zero downtime.

    ## Key Outcomes

    - **4-Month End-of-Support Cutover:** Migrated off an unsupported Drupal instance onto enterprise Sitecore on schedule, eliminating platform security and maintenance risk.
    - **Unified Rebranded Presence:** Brought the public web experience into full alignment with TRU Simulation’s active brand identity.
    - **Unlocked Offline Sales Content:** Transformed five dense product brochures into structured, searchable web pages integrated with Marketo lead generation and GA4 tracking.
    `,
  },
  {
    t: "MCCAULEY",
    c: "Digital Project Lead / Web",
    img: "mccauley1.jpg",
    img2: "mccauley2.jpg",
    img3: "mccauley3.jpg",
    s: "McCauley needed a structured web presence and product search tool capable of handling complex propeller specifications and pricing data—such as distinguishing between Constant Speed and Fixed Pitch logic, aircraft models, OEMs, engine types, part numbers, and notes—originating from raw product spreadsheets. Delivering a smooth user experience required aligning the client, a design agency, and a backend .NET development team around clear architecture and search rules.",
    cr: "Web Project Lead, Front-end Developer, Sitecore Developer & Content Migration",
    url: "https://mccauley.txtav.com",
    stack: [
      "Sitecore",
      "HTML",
      "CSS",
      "JS",
      "Marketo",
      "GA4",
      "GTM",
      "SQL",
      ".NET",
    ],
    body: `
    ## What I Owned & Built

    - **Discovery & Site Map:** Partnered with the client to establish a clear site map covering product search, results, products, support, company, media, and contact workflows to guide layout and tool design.
    - **Search Tool Logic & Data Mapping:** Untangled complex spreadsheet product data into structured search rules and flowcharts—mapping filter dependencies and distinct lookup paths for Constant Speed and Fixed Pitch propellers, details, and pricing.
    - **Responsive Frontend Development:** Collaborated with a design agency on the comp and coded a responsive frontend using HTML, CSS, and JavaScript.
    - **CMS & Vendor Coordination:** Worked alongside a backend .NET vendor to implement the search functionality and supporting components within Sitecore.

    ## Key Outcomes

    - **Structured Complex Product Data:** Turned dense spreadsheet data and multi-branch search logic into a clear blueprint for dynamic product filtering and results.
    - **Unified Multi-Team Execution:** Bridged client requirements, agency visual direction, frontend code, and backend .NET/Sitecore development into a cohesive build.
    - **Task-Focused Navigation & Search:** Organized content and search paths so visitors could move smoothly from high-level exploration to specific propeller configurations and support resources.
    `,
  },
];
const N = P.length,
  pad2 = (n) => String(n).padStart(2, "0");
const $ = (s) => document.querySelector(s);
const stage = $("#stage");

/* ---------- Build slides ---------- */
const slides = P.map((p, i) => {
  const el = document.createElement("section");
  el.className = "slide";
  const chars = [...p.t].map((ch) => `<span class="ch">${ch}</span>`).join("");
  el.innerHTML = `<div class="media"><img src="${R + p.img}" alt="${p.t}" onerror="this.remove()"></div>
    <h2 class="title" data-cursor="View"><span class="w">${chars}</span></h2>
    <div class="meta"><span class="m"><span>${p.c}</span></span></div>
    <div class="num"><span>${pad2(i + 1)} / ${pad2(N)}</span></div>
    <div class="ref"><div class="ref-in" data-cursor="View"><div class="ref-img"><img src="${R + p.img}" alt="" onerror="this.remove()"></div>
      <div class="ref-cap"><b>Ref. ${pad2(i + 1)}</b><span>${p.t}</span></div></div></div>`;
  stage.insertBefore(el, $("#counter"));
  return el;
});
$("#counter").innerHTML = P.map(() => "<i></i>").join("");
const ticks = [...document.querySelectorAll("#counter i")];
const q = (el, s) => el.querySelectorAll(s);
$("#track").style.height = N * 100 + "vh";

/* ---------- Lenis (main) + GSAP ticker ---------- */
const lenis = new Lenis({
  lerp: 0.085,
  wheelMultiplier: 0.9,
  smoothWheel: true,
});
lenis.on("scroll", ScrollTrigger.update);
gsap.ticker.add((t) => lenis.raf(t * 1000));
gsap.ticker.lagSmoothing(0);
lenis.stop();
window.scrollTo(0, 0);

/* ---------- Loader ---------- */
const imgs = P.map(
  (p) =>
    new Promise((r) => {
      const i = new Image();
      i.onload = i.onerror = r;
      i.src = R + p.img;
    }),
);
const prog = { v: 0 };
let loaded = 0;
imgs.forEach((p) =>
  p.then(() => {
    loaded++;
    gsap.to(prog, {
      v: (loaded / N) * 100,
      duration: 0.8,
      ease: "power2.out",
      overwrite: true,
      onUpdate: paint,
    });
  }),
);
function paint() {
  $("#pct").textContent = pad2(Math.round(prog.v)) + "%";
  gsap.set(".loader .bar", { scaleX: prog.v / 100 });
}
Promise.race([Promise.all(imgs), new Promise((r) => setTimeout(r, 6000))]).then(
  () => {
    gsap.to(prog, {
      v: 100,
      duration: 0.6,
      ease: "power2.out",
      onUpdate: paint,
      onComplete: intro,
    });
  },
);

/* ---------- Intro (hero) ---------- */
function intro() {
  const s0 = slides[0];
  gsap.set("header,.resume", { autoAlpha: 0 });
  gsap.set(".h-title .ln>span", { yPercent: 115 });
  gsap.set(".h-row>*", { y: 30, autoAlpha: 0 });
  gsap.set(q(s0, ".ch"), { yPercent: 115 });
  gsap.set([...q(s0, ".meta .m span"), ...q(s0, ".num span")], {
    yPercent: 115,
  });
  gsap.set(q(s0, ".ref"), { autoAlpha: 0 });
  gsap.set("#stage .counter,#stage .cta,#stage .hint", { autoAlpha: 0 });
  const hv = $("#hv");
  hv && hv.play && hv.play().catch(() => {});
  gsap
    .timeline()
    .to("#loader", {
      clipPath: "inset(0 0 100% 0)",
      duration: 1.1,
      ease: "expo.inOut",
    })
    .fromTo(
      "#hv",
      { scale: 1.35 },
      { scale: 1, duration: 2.2, ease: "expo.out" },
      "<.1",
    )
    .to(
      ".h-title .ln>span",
      { yPercent: 0, duration: 1.3, stagger: 0.12, ease: "expo.out" },
      "<.4",
    )
    .to(
      ".h-row>*",
      { y: 0, autoAlpha: 1, duration: 1, stagger: 0.1, ease: "expo.out" },
      "<.5",
    )
    .to("header,.resume", { autoAlpha: 1, duration: 0.8 }, "<")
    .add(() => {
      lenis.start();
      build();
    }, 1.3);
}

/* ---------- Scroll-driven: hero parallax, slide entrance, transitions ---------- */
let cur = 0;
function build() {
  const H = {
    trigger: "#hero",
    start: "top top",
    end: "bottom top",
    scrub: true,
  };
  gsap.to(".h-media", { yPercent: 12, ease: "none", scrollTrigger: H });
  gsap.to(".h-title", {
    yPercent: -18,
    opacity: 0.15,
    ease: "none",
    scrollTrigger: H,
  });
  gsap.to(".h-row", {
    opacity: 0,
    ease: "none",
    scrollTrigger: { ...H, start: "15% top" },
  });

  // first slide enters when the project section reaches the viewport
  ScrollTrigger.create({
    trigger: "#track",
    start: "top 65%",
    once: true,
    onEnter: () => {
      const s0 = slides[0];
      gsap
        .timeline()
        .to(q(s0, ".ch"), {
          yPercent: 0,
          duration: 1.2,
          stagger: 0.05,
          ease: "expo.out",
        })
        .to(
          [...q(s0, ".meta .m span"), ...q(s0, ".num span")],
          { yPercent: 0, duration: 1, ease: "expo.out" },
          "<.2",
        )
        .fromTo(
          q(s0, ".ref"),
          { yPercent: 15, autoAlpha: 0 },
          { yPercent: 0, autoAlpha: 1, duration: 1.2, ease: "expo.out" },
          "<",
        )
        .to(
          "#stage .counter,#stage .cta,#stage .hint",
          { autoAlpha: 1, duration: 0.8, stagger: 0.1 },
          "<.2",
        );
      ticks[0].classList.add("on");
    },
  });

  const SNAP_THRESHOLD = 0.6; // tweak: 0.5 = nearest, 0.7 = needs a longer scroll
  const tl = gsap.timeline({
    defaults: { ease: "none" },
    scrollTrigger: {
      trigger: "#track",
      start: "top top",
      end: "bottom bottom",
      scrub: 0.5,
      snap: {
        // Commit to the next slide only after scrolling past SNAP_THRESHOLD of the gap
        // (0.5 = nearest slide, higher = slides advance later). Otherwise fall back.
        snapTo: (v, self) => {
          const p = v * (N - 1),
            base = Math.floor(p),
            frac = p - base;
          const t =
            self && self.direction < 0
              ? frac < 1 - SNAP_THRESHOLD
                ? base
                : base + 1
              : frac > SNAP_THRESHOLD
                ? base + 1
                : base;
          return Math.min(N - 1, t) / (N - 1);
        },
        duration: { min: 0.35, max: 0.9 },
        ease: "power3.inOut",
        delay: 0.12,
      },
      onUpdate: (self) => {
        const i = Math.round(self.progress * (N - 1));
        if (i !== cur) {
          cur = i;
          ticks.forEach((t, k) => t.classList.toggle("on", k <= i));
        }
      },
    },
  });
  const X = { immediateRender: false };
  for (let i = 1; i < N; i++) {
    const a = slides[i - 1],
      b = slides[i],
      at = i - 1,
      E = "power2.inOut";
    tl.fromTo(
      b,
      { clipPath: "inset(100% 0% 0% 0%)" },
      { clipPath: "inset(0% 0% 0% 0%)", duration: 1, ease: E },
      at,
    )
      .fromTo(
        q(b, ".media img"),
        { scale: 1.35, yPercent: 8 },
        { scale: 1, yPercent: 0, duration: 1, ease: E },
        at,
      )
      .to(
        q(a, ".media img"),
        { yPercent: -10, scale: 1.05, duration: 1, ease: E },
        at,
      )
      .fromTo(
        q(a, ".ch"),
        { yPercent: 0 },
        {
          yPercent: -115,
          stagger: 0.03,
          duration: 0.45,
          ease: "power2.in",
          ...X,
        },
        at,
      )
      .fromTo(
        q(a, ".meta .m span,.num span"),
        { yPercent: 0 },
        { yPercent: -115, duration: 0.4, ease: "power2.in", ...X },
        at,
      )
      .fromTo(
        q(a, ".ref"),
        { yPercent: 0, autoAlpha: 1 },
        {
          yPercent: -20,
          autoAlpha: 0,
          duration: 0.4,
          ease: "power2.in",
          ...X,
        },
        at,
      )
      .fromTo(
        q(b, ".ch"),
        { yPercent: 115 },
        { yPercent: 0, stagger: 0.04, duration: 0.5, ease: "power2.out" },
        at + 0.5,
      )
      .fromTo(
        q(b, ".meta .m span,.num span"),
        { yPercent: 115 },
        { yPercent: 0, duration: 0.45, ease: "power2.out" },
        at + 0.55,
      )
      .fromTo(
        q(b, ".ref"),
        { yPercent: 25, autoAlpha: 0 },
        { yPercent: 0, autoAlpha: 1, duration: 0.5, ease: "power2.out" },
        at + 0.5,
      );
  }
  ScrollTrigger.refresh();
}

/* ---------- Panel (case study / info) with its own Lenis ---------- */
const panel = $("#panel"),
  inner = $("#inner"),
  crumbs = $("#crumbs"),
  closeBtn = $("#close"),
  ppct = $("#ppct");
let plenis = null,
  isOpen = false,
  wheelAcc = 0;

function openPanel(html, crumbHTML) {
  if (isOpen) return;
  isOpen = true;
  inner.innerHTML = html;
  crumbs.innerHTML = crumbHTML;
  lenis.stop();
  gsap.set(panel, { visibility: "visible" });
  panel.scrollTop = 0;
  plenis = new Lenis({ wrapper: panel, content: inner, lerp: 0.09 });
  plenis.on("scroll", (e) => {
    ScrollTrigger.update();
    ppct.textContent =
      pad2(Math.round(Math.min(1, e.progress || 0) * 100)) + "%";
  });
  const tick = (t) => plenis && plenis.raf(t * 1000);
  panel._tick = tick;
  gsap.ticker.add(tick);
  [crumbs, closeBtn, ppct].forEach((e) => e.classList.add("on"));
  gsap
    .timeline()
    .to(panel, {
      clipPath: "inset(0% 0 0 0)",
      duration: 1.1,
      ease: "expo.inOut",
    })
    .from(
      panel.querySelectorAll(".p-hero h2"),
      { yPercent: 100, opacity: 0, duration: 1.1, ease: "expo.out" },
      "-=.4",
    )
    .from(
      panel.querySelectorAll(".p-hero img"),
      { scale: 1.3, duration: 1.8, ease: "expo.out" },
      "<",
    );
  // parallax + reveals inside the panel
  panel.querySelectorAll(".p-hero img").forEach((im) =>
    gsap.to(im, {
      yPercent: 12,
      ease: "none",
      scrollTrigger: {
        scroller: panel,
        trigger: im.parentNode,
        start: "top top",
        end: "bottom top",
        scrub: true,
      },
    }),
  );
  panel
    .querySelectorAll(".p-body .lbl,.p-body .txt,.p-shots .s,.p-end>*")
    .forEach((el) =>
      gsap.from(el, {
        y: 60,
        opacity: 0,
        duration: 1,
        ease: "expo.out",
        scrollTrigger: { scroller: panel, trigger: el, start: "top 90%" },
      }),
    );
  panel.querySelectorAll(".p-shots img").forEach((im) =>
    gsap.fromTo(
      im,
      { scale: 1.05 },
      {
        scale: 1,
        ease: "none",
        scrollTrigger: {
          scroller: panel,
          trigger: im.parentNode,
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      },
    ),
  );
  ScrollTrigger.refresh();
  wheelAcc = 0;
  panel.addEventListener("wheel", onPanelWheel, { passive: true });
}
function onPanelWheel(e) {
  if (!plenis) return;
  const atTop = panel.scrollTop <= 2,
    atEnd = panel.scrollTop >= panel.scrollHeight - panel.clientHeight - 2;
  if ((atTop && e.deltaY < 0) || (atEnd && e.deltaY > 0)) {
    wheelAcc += Math.abs(e.deltaY);
    if (wheelAcc > 260) closePanel();
  } else wheelAcc = 0;
}
function closePanel() {
  if (!isOpen) return;
  isOpen = false;
  panel.removeEventListener("wheel", onPanelWheel);
  [crumbs, closeBtn, ppct].forEach((e) => e.classList.remove("on"));
  gsap.to(panel, {
    clipPath: "inset(100% 0 0 0)",
    duration: 0.9,
    ease: "expo.inOut",
    onComplete: () => {
      gsap.set(panel, { visibility: "hidden" });
      ScrollTrigger.getAll()
        .filter((s) => s.scroller === panel)
        .forEach((s) => s.kill());
      gsap.ticker.remove(panel._tick);
      plenis && plenis.destroy();
      plenis = null;
      inner.innerHTML = "";
      lenis.start();
      ScrollTrigger.refresh();
    },
  });
}

/* ---------- Case-study body: per-project Markdown ----------
   Give any project a `body` string (Markdown subset):
     ## Heading            -> left-hand label of a new row
     - **Lead-in:** text   -> bullet (bold lead-in supported)
     plain line            -> paragraph
     inline: **bold**  *italic*  `code`  [text](https://link)
   Projects without a `body` fall back to DEFAULT_BODY. */
const DEFAULT_BODY = ` `;
const escHTML = (s) =>
  s.replace(
    /[&<>"]/g,
    (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c],
  );
const mdInline = (s) =>
  escHTML(s) // escape first, so content can never inject HTML
    .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
    .replace(/(^|[^*])\*(?!\s)(.+?)\*(?!\*)/g, "$1<em>$2</em>")
    .replace(/`(.+?)`/g, "<code>$1</code>")
    .replace(
      /\[([^\]]+)\]\((https?:\/\/[^)\s]+)\)/g,
      '<a href="$2" target="_blank" rel="noopener">$1</a>',
    );
function mdRows(src = "") {
  const rows = [];
  let row = null;
  for (const raw of src.split(/\r?\n/)) {
    const l = raw.trim();
    if (!l) continue;
    const h = l.match(/^#{1,3}\s+(.*)/);
    if (h) {
      row = { title: h[1], items: [] };
      rows.push(row);
      continue;
    }
    if (!row) {
      row = { title: "", items: [] };
      rows.push(row);
    }
    const b = l.match(/^[-*]\s+(.*)/);
    row.items.push(b ? { li: b[1] } : { p: l });
  }
  return rows
    .map((r) => {
      let html = "",
        list = [];
      const flush = () => {
        if (list.length) {
          html += `<ul class="p-list">${list.join("")}</ul>`;
          list = [];
        }
      };
      r.items.forEach((it) =>
        it.li !== undefined
          ? list.push(`<li>${mdInline(it.li)}</li>`)
          : (flush(), (html += `<p>${mdInline(it.p)}</p>`)),
      );
      flush();
      return `<div class="row"><div class="lbl">${mdInline(r.title)}</div><div class="txt md">${html}</div></div>`;
    })
    .join("\n    ");
}

/* Only allow http(s) links for the "Visit site" button */
const safeUrl = (u) => (/^https?:\/\//i.test(u || "") ? escHTML(u) : "");
const stackRow = (st) =>
  Array.isArray(st) && st.length
    ? `<div class="row"><div class="lbl">Tech Stack</div><div class="txt sm"><ul class="p-stack">${st.map((t) => `<li>${escHTML(String(t))}</li>`).join("")}</ul></div></div>`
    : "";
const visitBtn = (u) =>
  safeUrl(u)
    ? `<a class="cta" href="${safeUrl(u)}" target="_blank" rel="noopener">Visit site
    <svg viewBox="0 0 14 14" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M2 12 12 2M4 2h8v8"/></svg></a>`
    : "";

/* Optional supporting image tile; returns "" when the file name is missing/blank.
   If an image fails to load, its tile (and the grid, if empty) is removed. */
const shotTile = (file, pos) =>
  file && String(file).trim()
    ? `<div class="s"><img src="${escHTML(R + String(file).trim())}" alt=""${pos ? ` style="object-position:${pos}"` : ""} onerror="const w=this.closest('.p-shots');this.closest('.s').remove();if(!w.children.length)w.remove()"></div>`
    : "";

function caseHTML(p, i) {
  const mainImage = R + p.img;
  // Supporting images are optional: a tile is only rendered when img2 / img3 is set
  const shots = shotTile(p.img2) + shotTile(p.img3, "50% 0%");
  return `<div class="p-hero"><img src="${mainImage}" alt="" onerror="this.remove()"><h2>${p.t}</h2></div>
  <div class="p-body">
    <div class="row"><div class="lbl">Summary</div><div class="txt">${p.s}</div></div>
    <div class="row"><div class="lbl">Category</div><div class="txt sm">${p.c}</div></div>
    <div class="row"><div class="lbl">Credits</div><div class="txt sm">${p.cr}</div></div>
    ${stackRow(p.stack)}
    ${mdRows(p.body || DEFAULT_BODY)}
  </div>
  ${shots ? `<div class="p-shots">${shots}</div>` : ""}
  <div class="p-end">${visitBtn(p.url)}
    <small>Scroll down to close</small></div>`;
}

function openCase(i) {
  const p = P[i];
  openPanel(
    caseHTML(p, i),
    `<a href="#" data-close>index</a><span>/</span><span>${p.t}</span>`,
  );
}
$("#open").addEventListener("click", (e) => {
  e.preventDefault();
  openCase(cur);
});
stage.addEventListener("click", (e) => {
  if (e.target.closest(".title,.ref-in"))
    openCase(slides.indexOf(e.target.closest(".slide")));
});
$("#infoBtn").addEventListener("click", () =>
  openPanel(
    `<div class="p-hero" style="height:70vh"><h2>Info</h2></div>
<div class="p-body">
  <div class="row"><div class="lbl">About</div><div class="txt">I combine digital strategy, end-to-end project leadership, and interactive design with hands-on frontend, CMS, and backend development to take web experiences from initial concept and wireframes through launch and analytics. Backed by over a decade of creative and technical work—from enterprise CMS builds and marketing automation to patent-awarded UI design—I help teams turn complex ideas and data into clear, high-performing digital products.</div></div>
  <div class="row"><div class="lbl">Services</div><div class="txt sm">Digital Strategy · Interaction design · Creative development</div></div>
  <div class="row"><div class="lbl">Abilities</div><div class="txt sm">HTML · CSS · JavaScript · React · Node · C# · PHP · Photoshop · Illustrator · InDesign · Premiere · After Effects · Sitecore · WordPress · SQL · Marketing Automation &amp; Analytics</div></div>
  <div class="row"><div class="lbl">Certs</div><div class="txt sm">Certified Sitecore Developer · MA Interactive Design</div></div>
  <div class="row"><div class="lbl">Patents</div><div class="txt sm">
    User interface for an aircraft (Patent #10,042,456)<br>
    Adjustable synthetic vision (Patent #9,950,807)<br>
    Adjustable synthetic vision (Patent #9,428,056)<br>
    Awareness enhancing display for aircraft (Patent #9,672,745)<br>
    Warning display for a touch screen panel in aircraft (Patent #D768,557)
  </div></div>
  <div class="row"><div class="lbl">Contact</div><div class="txt sm">is.stanfield80@gmail.com</div></div>
</div>
<div class="p-end"><small>Scroll down to close</small></div>`,
    `<a href="#" data-close>index</a><span>/</span><span>Info</span>`,
  ),
);
closeBtn.addEventListener("click", closePanel);
crumbs.addEventListener("click", (e) => {
  if (e.target.closest("[data-close]")) {
    e.preventDefault();
    closePanel();
  }
});
$("#logo").addEventListener("click", (e) => {
  e.preventDefault();
  if (isOpen) closePanel();
  else lenis.scrollTo(0, { duration: 1.6 });
});
addEventListener("keydown", (e) => {
  if (e.key === "Escape") closePanel();
});
/* ---------- SVG displacement filters (distortion) ---------- */
const NS = "http://www.w3.org/2000/svg";
function mkFilter(id, freq) {
  const fl = document.createElementNS(NS, "filter");
  fl.setAttribute("id", id);
  fl.setAttribute("color-interpolation-filters", "sRGB");
  const t = document.createElementNS(NS, "feTurbulence");
  t.setAttribute("type", "fractalNoise");
  t.setAttribute("baseFrequency", freq);
  t.setAttribute("numOctaves", "2");
  t.setAttribute("result", "n");
  const d = document.createElementNS(NS, "feDisplacementMap");
  d.setAttribute("in", "SourceGraphic");
  d.setAttribute("in2", "n");
  d.setAttribute("scale", "0");
  d.setAttribute("xChannelSelector", "R");
  d.setAttribute("yChannelSelector", "G");
  fl.append(t, d);
  $("#defs").append(fl);
  return { t, d };
}

/* ---------- Custom cursor + hover distortion (fine pointers only) ---------- */
const fine = matchMedia("(hover:hover) and (pointer:fine)").matches;
if (fine) {
  document.documentElement.classList.add("fine");
  const ring = $("#cur"),
    dot = $("#dot");
  let shown = false;
  gsap.set([ring, dot], {
    xPercent: -50,
    yPercent: -50,
    x: innerWidth / 2,
    y: innerHeight / 2,
  });
  const rx = gsap.quickTo(ring, "x", { duration: 0.55, ease: "power3" }),
    ry = gsap.quickTo(ring, "y", { duration: 0.55, ease: "power3" });
  const dx = gsap.quickTo(dot, "x", { duration: 0.1 }),
    dy = gsap.quickTo(dot, "y", { duration: 0.1 });
  addEventListener("pointermove", (e) => {
    rx(e.clientX);
    ry(e.clientY);
    dx(e.clientX);
    dy(e.clientY);
    if (!shown) {
      shown = true;
      gsap.to([ring, dot], { opacity: 1, duration: 0.3 });
    }
  });
  document.documentElement.addEventListener("pointerleave", () => {
    shown = false;
    gsap.to([ring, dot], { opacity: 0, duration: 0.3 });
  });
  let mode = "";
  document.addEventListener("pointerover", (e) => {
    const t = e.target.closest("[data-cursor],a,button");
    const m = !t ? "" : t.dataset.cursor ? "view" : "link",
      lab = (t && t.dataset.cursor) || "";
    if (m === mode && ring.textContent === lab) return;
    mode = m;
    ring.className = "cur" + (m ? " " + m : "");
    ring.textContent = lab;
    const size =
      m === "view" ? (lab.length > 5 ? 96 : 84) : m === "link" ? 52 : 18;
    gsap.to(ring, {
      width: size,
      height: size,
      duration: 0.6,
      ease: "expo.out",
    });
    gsap.to(dot, { scale: m ? 0 : 1, duration: 0.3 });
  });

  // reference thumbnails: liquid ripple on hover
  slides.forEach((sl, i) => {
    const img = sl.querySelector(".ref-img img"),
      wrap = sl.querySelector(".ref-in");
    if (!img || !wrap) return;
    const f = mkFilter("fR" + i, "0.01 0.02"),
      v = { s: 0 };
    let tw;
    const apply = () => {
      f.d.setAttribute("scale", v.s.toFixed(1));
      f.t.setAttribute(
        "baseFrequency",
        `${(0.008 + v.s * 0.0004).toFixed(4)} ${(0.016 + v.s * 0.0006).toFixed(4)}`,
      );
    };
    wrap.addEventListener("pointerenter", () => {
      tw && tw.kill();
      img.style.filter = `url(#fR${i})`;
      tw = gsap
        .timeline({ onUpdate: apply })
        .to(v, { s: 70, duration: 0.35, ease: "power2.out" })
        .to(v, { s: 14, duration: 1.1, ease: "power3.out" });
    });
    wrap.addEventListener("pointerleave", () => {
      tw && tw.kill();
      tw = gsap.to(v, {
        s: 0,
        duration: 0.9,
        ease: "power3.out",
        onUpdate: apply,
        onComplete: () => {
          img.style.filter = "";
        },
      });
    });
    // subtle mouse parallax on the card
    const qx = gsap.quickTo(wrap, "x", { duration: 0.9, ease: "power3" }),
      qy = gsap.quickTo(wrap, "y", { duration: 0.9, ease: "power3" });
    addEventListener("pointermove", (e) => {
      qx((e.clientX / innerWidth - 0.5) * -26);
      qy((e.clientY / innerHeight - 0.5) * -26);
    });
  });

  // fullscreen project image: distortion driven by pointer speed
  const mf = mkFilter("fMain", "0.005 0.011");
  let tgt = 0,
    val = 0,
    last = null,
    px = 0,
    py = 0;
  addEventListener("pointermove", (e) => {
    tgt = Math.min(tgt + Math.hypot(e.clientX - px, e.clientY - py) * 0.5, 38);
    px = e.clientX;
    py = e.clientY;
  });
  gsap.ticker.add(() => {
    tgt *= 0.92;
    val += (tgt - val) * 0.14;
    const r = $("#track").getBoundingClientRect();
    const on =
      !isOpen && r.top < innerHeight * 0.4 && r.bottom > innerHeight * 0.6;
    const el = on ? slides[cur].querySelector(".media img") : null;
    if (last && last !== el) {
      last.style.filter = "";
      last = null;
    }
    if (el && val > 1) {
      el.style.filter = "url(#fMain)";
      mf.d.setAttribute("scale", val.toFixed(1));
      last = el;
    } else if (last) {
      last.style.filter = "";
      last = null;
    }
  });
}

addEventListener("resize", () => ScrollTrigger.refresh());

document.addEventListener("DOMContentLoaded", function () {
  document.getElementById("year").textContent = new Date().getFullYear();
});
