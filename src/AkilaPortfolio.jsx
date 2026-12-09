import { useState, useEffect, useRef } from "react";

const reduced = () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function useInView(threshold = 0.15) {
  const ref = useRef(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (!("IntersectionObserver" in window)) { setSeen(true); return; }
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setSeen(true); io.disconnect(); } }, { threshold });
    io.observe(el);
    return () => io.disconnect();
  }, [threshold]);
  return [ref, seen];
}

function Reveal({ as: Tag = "div", className = "", delay = 0, children, ...rest }) {
  const [ref, seen] = useInView();
  const { style, ...other } = rest;
  return <Tag ref={ref} className={`rv ${seen ? "in" : ""} ${className}`} style={{ "--d": delay, ...style }} {...other}>{children}</Tag>;
}

const PHRASES = ["React.js interfaces", "Node.js APIs", "AI agents", "multi-tenant SaaS"];

const PROFILE = {
  name: "Akila R",
  role: "Full-Stack Developer who builds with AI",
  intro:
    "I’m a Software Engineer with 2+ years of experience in React.js, Node.js and PostgreSQL. I build multi-tenant SaaS platforms, AI agents and fast, traceable backend APIs.",
  email: "akilar1829@gmail.com",
  linkedin: "https://linkedin.com/in/akila-r-28b14b359",
  github: "https://github.com/Akila1806",
  location: "Kovilpatti, Tamil Nadu",
};

const SKILLS = [
  ["Languages", "JavaScript, TypeScript, Python (Basics)"],
  ["Frontend", "React.js"],
  ["Backend", "Node.js, REST API design, WebSocket"],
  ["Databases", "PostgreSQL, MongoDB"],
  ["AI", "AI agents, LLMs, MCP tools, Claude, Google Gemini 2.5 Flash, prompt engineering"],
  ["Tools", "Git, Azure DevOps, VS Code, Agile"],
];

const ROLES = [
  {
    title: "Software Engineer",
    when: "Sep 2025 – Present",
    points: [
      "Promoted to full-time Software Engineer ahead of schedule based on consistent performance.",
      "Developing an offline Vendor Portal for the B2B Platform: vendors not on Shopify or WooCommerce upload product, discount and order-status data through Excel files (up to 10 MB), which are processed, stored and shown to clients.",
      "Built an RPA automation that fetches vendors’ Excel files from email at vendor-configured schedules, processes them and publishes the updated products.",
    ],
  },
  {
    title: "Software Engineer Trainee",
    when: "Sep 2024 – Aug 2025",
    points: ["Delivered the payroll SaaS and the AI-agent school system below while learning the production stack."],
  },
];

const PROJECTS = [
  {
    name: "Jewellery Shop Payroll Calculator",
    kind: "Multi-tenant SaaS",
    stack: ["React.js", "Node.js", "PostgreSQL", "Gemini 2.5 Flash"],
    summary: "Payroll for jewellery shops, with tenant-wise data isolation and an AI chatbot.",
    points: [
      "Onboarded 10+ jewellery shop clients (5+ currently active tenants); processing time cut by 70%.",
      "3-tier role-based access control (Super Admin, Tenant Admin, Employee) with secure tenant isolation.",
      "Automated pay slips for 50+ employees per tenant, available on Employee dashboards after each payroll cycle.",
      "Multilingual chatbot with a voice assistant on Google Gemini 2.5 Flash; payroll HR queries down 40%.",
    ],
  },
  {
    name: "AI-Agent School Management System",
    kind: "AI agent",
    stack: ["React.js", "Node.js", "PostgreSQL", "LLM", "MCP tools"],
    summary: "School records with an AI agent that imports Excel data and answers questions about it.",
    points: [
      "Clean Architecture; supports 500+ student records.",
      "Indexed PostgreSQL queries with consistent sub-300ms API responses under load.",
      "Middleware for audit logging, structured error logging and centralized error handling.",
      "AI agent automates Excel import and querying; manual data entry time down 60%.",
    ],
  },
  {
    name: "B2B Platform",
    kind: "Ordering platform",
    stack: ["React.js", "Node.js", "PostgreSQL"],
    summary: "Admins onboard vendors (Shopify, WooCommerce and offline) and clients order from them.",
    points: [
      "Led frontend and backend work and the full data migration; page load performance up 30%.",
      "Admin and Client modules: vendor onboarding, product sync, orders with budget and discount settings, reorders, and management of clients, their clinics and users.",
      "PostgreSQL indexing for sub-300ms APIs, plus audit and error logging middleware.",
    ],
  },
  {
    name: "Future Bull",
    kind: "Market dashboard",
    stack: ["TypeScript"],
    summary: "Stock market analytics dashboard showing Nifty levels and market activity.",
    points: [
      "Rebuilt the entire UI to be fully mobile responsive; reported UI bugs down 25%.",
      "Built the Activities, FII Data, FAO Participants, Trading Activities, Net Summary, History and Daily Change pages.",
    ],
  },
  {
    name: "Praxis",
    kind: "Web and mobile app",
    stack: ["React.js", "REST APIs"],
    summary: "Patients upload health reports and the key details are extracted and displayed.",
    points: [
      "REST APIs integrated across web and mobile, supporting 200+ active users.",
      "Report upload and extracted-details UI; made the mobile app UI responsive.",
    ],
  },
];

const EDU = [
  ["M.Sc. Computer Science", "Thiagarajar College, Madurai", "2022 – 2024 · GPA 8.04"],
  ["B.Sc. Computer Science", "Sri Kaliswari College, Sivakasi", "2019 – 2022 · GPA 7.61"],
];

const CERTS = ["Java Full Stack Development (Edu Bridge)", "Python Programming (GUVI)", "Database Design (Oracle Academy)"];
const ACHIEVE = [
  "Debugging Contest Winner, Zesta 2022 (SSDM College)",
  "Web Design Award, State Level Technical Symposium (ANJA College)",
  "Workshop on Network Performance Analysis using NS-3 (Mepco Schlenk Engineering College)",
];
const ACADEMIC = [
  ["Online Template Purchase Platform", "Dec 2023 – Apr 2024", "Cloud-hosted template marketplace on a .NET backend and MySQL, with 100+ listings and secure purchase workflows."],
  ["Road Traffic Prediction Model", "Jun 2023 – Nov 2023", "Compared LSTM and Linear Regression models; the LSTM reached 85% accuracy."],
  ["Digitized Shopping Platform", "Dec 2021 – May 2022", "E-commerce site in HTML, CSS, PHP and MySQL with authentication, a cart and end-to-end order processing."],
];
const NAV = [["skills", "Skills"], ["experience", "Experience"], ["projects", "Projects"], ["more", "More"], ["contact", "Contact"]];
const TECH = ["React.js", "Node.js", "TypeScript", "PostgreSQL", "MongoDB", "AI agents", "LLMs", "MCP tools", "Gemini", "Claude", "REST APIs", "Git", "Azure DevOps", "Python"];
const FILTERS = ["All", "React.js", "Node.js", "AI", "TypeScript"];
const matches = (p, f) => f === "All" || (f === "AI" ? p.stack.some((s) => /LLM|Gemini|MCP/.test(s)) : p.stack.includes(f));



const FLOAT = [
  ["React.js", "8%", "16%", 18, 0],
  ["Node.js", "60%", "2%", -22, 1],
  ["PostgreSQL", "70%", "56%", 26, 2],
  ["AI agents", "2%", "68%", -16, 3],
  ["TypeScript", "44%", "88%", 20, 4],
];

const CSS = `
@import url("https://fonts.googleapis.com/css2?family=Quicksand:wght@600;700&family=Nunito:wght@400;600;700;800&display=swap");
.ak{--bg:#f5fbff;--surface:#ffffff;--tint:#e6f5fd;--tint2:#cfeafa;--ink:#1d3347;--muted:#58707f;--line:#dcecf5;--acc:#3f93d1;--accD:#2a74ad;--soft:#e4f3fc;--shadow:0 22px 44px -28px rgba(63,147,209,.5);
  font-family:"Nunito",system-ui,sans-serif;color:var(--ink);background:var(--bg);line-height:1.7;font-size:17px;overflow-x:clip}
.ak[data-theme="dark"]{--bg:#0f1c2a;--surface:#172a3d;--tint:#1c3349;--tint2:#2a4a66;--ink:#eaf5fd;--muted:#9db8cb;--line:#25425a;--acc:#6cbcf0;--accD:#9bd4f6;--soft:#1f3a52;--shadow:0 22px 44px -28px rgba(0,0,0,.7)}
.ak *{box-sizing:border-box}
.ak h1,.ak h2,.ak h3{font-family:"Quicksand",system-ui,sans-serif;margin:0;line-height:1.15;font-weight:700}
.ak a:focus-visible,.ak button:focus-visible{outline:3px solid var(--acc);outline-offset:3px}
.ak .bar{position:fixed;top:0;left:0;height:4px;width:0;background:var(--acc);border-radius:0 4px 4px 0;z-index:40}
.ak .theme{position:fixed;top:16px;right:18px;width:44px;height:44px;border-radius:50%;border:0;background:var(--surface);color:var(--ink);font-size:1.1rem;cursor:pointer;z-index:41;box-shadow:var(--shadow);transition:transform .3s}
.ak .theme:hover{transform:rotate(25deg) scale(1.08)}
.ak .dots{position:fixed;right:24px;top:50%;transform:translateY(-50%);display:flex;flex-direction:column;gap:14px;z-index:30}
.ak .dots a{position:relative;width:12px;height:12px;border-radius:50%;background:var(--tint2);transition:transform .25s,background .25s}
.ak .dots a:hover{transform:scale(1.4)}.ak .dots a.on{background:var(--acc);transform:scale(1.35)}
.ak .dots a span{position:absolute;right:24px;top:50%;transform:translateY(-50%);white-space:nowrap;font-size:.8rem;font-weight:700;background:var(--ink);color:var(--bg);padding:3px 12px;border-radius:99px;opacity:0;pointer-events:none;transition:opacity .2s}
.ak .dots a:hover span,.ak .dots a:focus-visible span{opacity:1}
.ak .sec{max-width:1000px;margin:0 auto;padding:84px 24px;position:relative}
.ak .hero{min-height:94vh;display:grid;grid-template-columns:1.1fr .9fr;gap:30px;align-items:center;padding-top:70px;overflow:visible}
.ak .blob{position:absolute;z-index:-1;border-radius:60% 40% 55% 45%/50% 60% 40% 50%;background:radial-gradient(circle at 30% 30%,var(--tint2),var(--soft) 60%,transparent 72%);animation:morph 12s ease-in-out infinite}
.ak .b1{width:520px;height:520px;right:-120px;top:4%}.ak .b2{width:260px;height:260px;left:-90px;bottom:6%;animation-delay:-5s}
.ak .hi{display:inline-flex;align-items:center;gap:8px;background:var(--soft);color:var(--accD);font-weight:800;font-size:.92rem;padding:6px 16px;border-radius:99px;margin-bottom:18px}
.ak .wave{display:inline-block;transform-origin:70% 70%;animation:wave 2.6s ease-in-out infinite}
.ak h1{font-size:clamp(2.8rem,8vw,5.2rem);letter-spacing:-.02em}
.ak h1 .nm{color:var(--acc)}
.ak h1 .w{display:inline-block;overflow:hidden;vertical-align:bottom;padding-bottom:.12em}
.ak h1 .w>span{display:inline-block;animation:up .85s cubic-bezier(.2,.8,.2,1) both;animation-delay:calc(var(--w) * 110ms + .15s)}
.ak .role{font-family:"Quicksand",sans-serif;font-weight:700;font-size:clamp(1.2rem,2.8vw,1.7rem);margin:14px 0 14px;animation:fade .8s .7s both}
.ak .swap{display:inline-block;color:var(--acc);animation:swap .5s ease both}
.ak .intro{max-width:52ch;color:var(--muted);font-size:1.08rem;margin:0 0 26px;animation:fade .8s .9s both}
.ak .cta{display:flex;flex-wrap:wrap;gap:12px;animation:fade .8s 1.1s both}
.ak .btn{display:inline-flex;align-items:center;gap:8px;padding:13px 26px;border-radius:99px;font-weight:800;font-size:.98rem;text-decoration:none;border:0;cursor:pointer;font-family:inherit;color:var(--accD);background:var(--soft);transition:transform .25s,box-shadow .25s,background .25s}
.ak .btn.primary{background:var(--acc);color:#fff;box-shadow:0 12px 24px -12px var(--acc)}
.ak .btn:hover{transform:translateY(-3px);box-shadow:var(--shadow)}
.ak .btn .ar{transition:transform .25s}.ak .btn:hover .ar{transform:translateX(5px)}
.ak .facts{display:flex;flex-wrap:wrap;gap:10px;margin-top:26px;animation:fade .8s 1.3s both}
.ak .facts span{background:var(--surface);color:var(--muted);font-weight:700;font-size:.88rem;padding:5px 15px;border-radius:99px;box-shadow:0 6px 16px -12px rgba(29,51,71,.28)}
.ak .orbit{position:relative;width:min(420px,88vw);aspect-ratio:1;margin:0 auto;animation:fade 1s .5s both}
.ak .ring{position:absolute;inset:10%;border:2px dashed var(--tint2);border-radius:50%;animation:spin 50s linear infinite}
.ak .avatar{position:absolute;inset:27%;border-radius:50%;background:linear-gradient(135deg,var(--acc),#9fd6f7);display:grid;place-items:center;color:#fff;font-family:"Quicksand",sans-serif;font-weight:700;font-size:clamp(2.4rem,7vw,3.8rem);box-shadow:0 30px 50px -26px var(--acc);animation:breathe 5s ease-in-out infinite}
.ak .fc{position:absolute;left:var(--l);top:var(--t);transform:translate(calc(var(--mx,0) * var(--k) * 1px),calc(var(--my,0) * var(--k) * 1px));transition:transform .3s ease-out}
.ak .fc span{display:flex;align-items:center;gap:8px;background:var(--surface);padding:8px 16px;border-radius:99px;font-weight:800;font-size:.9rem;box-shadow:var(--shadow);white-space:nowrap;animation:floaty 5.5s ease-in-out infinite;animation-delay:calc(var(--n) * -1.1s)}
.ak .fc span::before{content:"";width:9px;height:9px;border-radius:50%;background:var(--acc)}
.ak h2{font-size:clamp(1.9rem,4.4vw,2.7rem);margin-bottom:34px;position:relative;padding-bottom:14px}
.ak h2::after{content:"";position:absolute;left:0;bottom:0;height:8px;width:64px;border-radius:99px;background:var(--acc);transform:scaleX(0);transform-origin:left;transition:transform .8s .3s cubic-bezier(.3,1.4,.5,1)}
.ak .in>h2::after,.ak h2.in::after{transform:scaleX(1)}
.ak .rv{opacity:0;transform:translateY(30px);transition:opacity .7s ease,transform .8s cubic-bezier(.2,.9,.3,1.1);transition-delay:calc(var(--d) * 100ms)}
.ak .rv.in{opacity:1;transform:none}
.ak .grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(280px,1fr));gap:20px}
.ak .card{background:var(--surface);border-radius:26px;padding:24px 26px;box-shadow:0 10px 30px -22px rgba(29,51,71,.3);transition:transform .3s cubic-bezier(.3,1.4,.5,1),box-shadow .3s}
.ak .card:hover{transform:translateY(-7px);box-shadow:var(--shadow)}
.ak .card h3{font-size:1.1rem;margin-bottom:12px;color:var(--accD)}
.ak .chips{display:flex;flex-wrap:wrap;gap:8px}
.ak .pill{padding:5px 15px;border-radius:99px;font-size:.9rem;font-weight:700;background:var(--soft);color:var(--accD);opacity:0;transform:scale(.6)}
.ak .in .pill{animation:pop .5s cubic-bezier(.3,1.6,.5,1) forwards;animation-delay:calc(var(--i) * 60ms + .25s)}
.ak .pill:hover{background:var(--acc);color:#fff}
.ak .tl{position:relative;padding-left:36px}
.ak .tl::before{content:"";position:absolute;left:8px;top:10px;bottom:10px;width:4px;border-radius:9px;background:var(--tint2);transform-origin:top;transform:scaleY(0);transition:transform 1.4s .2s ease}
.ak .tl.in::before{transform:scaleY(1)}
.ak .job{position:relative;margin-bottom:22px}
.ak .job::before{content:"";position:absolute;left:-36px;top:30px;width:20px;height:20px;border-radius:50%;background:var(--acc);border:4px solid var(--bg);box-shadow:0 0 0 3px var(--tint2)}
.ak .job::after{content:"";position:absolute;left:-36px;top:30px;width:20px;height:20px;border-radius:50%;border:2px solid var(--acc);animation:ring 2.4s ease-out infinite}
.ak .job h3{color:var(--ink);font-size:1.25rem;margin-bottom:4px}
.ak .when{display:inline-block;background:var(--soft);color:var(--accD);font-weight:800;font-size:.8rem;padding:2px 12px;border-radius:99px;margin-bottom:10px}
.ak ul{margin:0;padding-left:20px}.ak li{margin-bottom:7px;max-width:68ch}.ak li::marker{color:var(--acc)}
.ak .fl{display:flex;flex-wrap:wrap;gap:8px;margin-bottom:22px}
.ak .chip{all:unset;cursor:pointer;padding:6px 18px;border-radius:99px;background:var(--surface);color:var(--muted);font-weight:800;font-size:.88rem;box-shadow:0 6px 16px -12px rgba(29,51,71,.28);transition:all .25s}
.ak .chip:hover{color:var(--acc);transform:translateY(-2px)}.ak .chip.on{background:var(--acc);color:#fff}
.ak .proj{background:var(--surface);border-radius:28px;margin-bottom:18px;box-shadow:0 10px 30px -22px rgba(29,51,71,.3);transition:transform .3s cubic-bezier(.3,1.4,.5,1),box-shadow .3s}
.ak .proj:hover{transform:translateY(-5px);box-shadow:var(--shadow)}
.ak .proj>button{all:unset;box-sizing:border-box;width:100%;cursor:pointer;padding:24px 28px;display:flex;justify-content:space-between;gap:16px;align-items:flex-start}
.ak .no{display:inline-grid;place-items:center;width:34px;height:34px;border-radius:50%;background:var(--soft);color:var(--accD);font-weight:800;font-size:.85rem;margin-right:10px}
.ak .kind{color:var(--muted);font-weight:800;font-size:.8rem;letter-spacing:.08em;text-transform:uppercase}
.ak .proj h3{font-size:1.4rem;margin:10px 0 4px}.ak .sum{margin:0;color:var(--muted);max-width:56ch}
.ak .sign{flex:none;width:40px;height:40px;border-radius:50%;background:var(--soft);color:var(--accD);display:grid;place-items:center;font-size:1.4rem;font-weight:700;transition:transform .4s,background .3s,color .3s}
.ak .sign.on{transform:rotate(135deg);background:var(--acc);color:#fff}
.ak .drawer{display:grid;grid-template-rows:0fr;transition:grid-template-rows .45s ease}.ak .drawer.open{grid-template-rows:1fr}.ak .drawer>div{overflow:hidden}
.ak .body{padding:0 28px 26px}
.ak .tags{display:flex;flex-wrap:wrap;gap:7px;margin-top:16px}
.ak .tag{padding:3px 13px;border-radius:99px;font-size:.8rem;font-weight:800;background:var(--soft);color:var(--accD)}
.ak .edu{display:flex;justify-content:space-between;flex-wrap:wrap;gap:2px 16px;padding:12px 0}
.ak .edu+.edu{border-top:1px dashed var(--line)}.ak .edu span{color:var(--muted);font-weight:700;font-size:.9rem}
.ak .sub{font-size:1.1rem;margin:34px 0 14px}
.ak .contact{margin:40px 24px 70px;border-radius:40px;background:linear-gradient(135deg,#6bbcf0,#3f93d1);color:#fff;text-align:center;overflow:hidden;position:relative;padding:76px 24px}
.ak .contact::before,.ak .contact::after{content:"";position:absolute;border-radius:50%;background:rgba(255,255,255,.1);animation:floaty 8s ease-in-out infinite}
.ak .contact::before{width:260px;height:260px;left:-70px;top:-70px}.ak .contact::after{width:200px;height:200px;right:-40px;bottom:-60px;animation-delay:-3s}
.ak .contact h2{color:#fff;font-size:clamp(2.2rem,6vw,3.8rem);padding-bottom:0}.ak .contact h2::after{display:none}
.ak .contact p{max-width:48ch;margin:14px auto 28px;font-size:1.1rem;opacity:.92;position:relative}
.ak .contact .cta{justify-content:center;animation:none;position:relative}
.ak .contact .btn{background:rgba(255,255,255,.18);color:#fff}.ak .contact .btn.primary{background:#fff;color:var(--accD);box-shadow:none}
.ak .foot{margin-top:34px;font-weight:700;opacity:.9;position:relative}
.ak .toast{position:fixed;left:50%;bottom:28px;transform:translateX(-50%);background:var(--ink);color:var(--bg);padding:10px 22px;border-radius:99px;font-weight:800;z-index:60;animation:fade .3s both}
@keyframes fade{from{opacity:0;transform:translateY(18px)}to{opacity:1;transform:none}}
@keyframes up{from{transform:translateY(105%);opacity:0}to{transform:none;opacity:1}}
@keyframes swap{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:none}}
@keyframes pop{to{opacity:1;transform:none}}
@keyframes wave{0%,60%,100%{transform:rotate(0)}10%{transform:rotate(16deg)}20%{transform:rotate(-8deg)}30%{transform:rotate(16deg)}40%{transform:rotate(-4deg)}50%{transform:rotate(10deg)}}
@keyframes morph{0%,100%{border-radius:60% 40% 55% 45%/50% 60% 40% 50%;transform:translate(0,0)}50%{border-radius:42% 58% 46% 54%/58% 42% 58% 42%;transform:translate(-20px,26px)}}
@keyframes floaty{0%,100%{transform:translateY(0)}50%{transform:translateY(-14px)}}
@keyframes breathe{0%,100%{transform:scale(1)}50%{transform:scale(1.05)}}
@keyframes spin{to{transform:rotate(360deg)}}
@keyframes ring{from{transform:scale(1);opacity:.8}to{transform:scale(2.5);opacity:0}}
@media (max-width:860px){.ak .hero{grid-template-columns:1fr;min-height:auto;padding-top:90px}.ak .orbit{width:min(330px,86vw);margin-top:20px}.ak .dots{display:none}.ak .sec{padding:64px 20px}.ak .contact{margin:30px 14px 50px}}
@media (prefers-reduced-motion:reduce){
  .ak *,.ak *::before,.ak *::after{animation:none!important;transition:none!important}
  .ak .rv,.ak .pill,.ak h1 .w>span,.ak .role,.ak .intro,.ak .cta,.ak .facts,.ak .orbit{opacity:1;transform:none}.ak h2::after,.ak .tl::before{transform:none}.ak .bar{display:none}
}
`;

function Project({ p, idx, open, onToggle }) {
  const id = "proj-" + p.name.replace(/\W+/g, "-").toLowerCase();
  return (
    <article className="proj">
      <button type="button" aria-expanded={open} aria-controls={id} onClick={onToggle}>
        <span>
          <span className="no">{idx + 1}</span><span className="kind">{p.kind}</span>
          <h3>{p.name}</h3>
          <p className="sum">{p.summary}</p>
        </span>
        <span className={`sign ${open ? "on" : ""}`} aria-hidden="true">+</span>
      </button>
      <div className={`drawer ${open ? "open" : ""}`}>
        <div>
          <div className="body" id={id}>
            <ul>{p.points.map((t) => <li key={t}>{t}</li>)}</ul>
            <div className="tags">{p.stack.map((s) => <span className="tag" key={s}>{s}</span>)}</div>
          </div>
        </div>
      </div>
    </article>
  );
}

export default function AkilaPortfolio() {
  const [openName, setOpenName] = useState(PROJECTS[0].name);
  const [filter, setFilter] = useState("All");
  const [active, setActive] = useState("");
  const [toast, setToast] = useState("");
  const [phrase, setPhrase] = useState(0);
  const [dark, setDark] = useState(false);
  const barRef = useRef(null);

  useEffect(() => {
    if (reduced()) return;
    const id = setInterval(() => setPhrase((p) => (p + 1) % PHRASES.length), 2600);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    const onScroll = () => {
      const h = document.documentElement;
      const pct = (h.scrollTop / Math.max(h.scrollHeight - h.clientHeight, 1)) * 100;
      if (barRef.current) barRef.current.style.width = pct + "%";
      let cur = "";
      for (const [id] of NAV) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= window.innerHeight * 0.4) cur = id;
      }
      setActive(cur);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const heroMove = (e) => {
    if (reduced()) return;
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", (((e.clientX - r.left) / r.width) * 2 - 1).toFixed(3));
    e.currentTarget.style.setProperty("--my", (((e.clientY - r.top) / r.height) * 2 - 1).toFixed(3));
  };
  const go = (e, id) => { e.preventDefault(); document.getElementById(id)?.scrollIntoView({ behavior: reduced() ? "auto" : "smooth" }); };
  const copyEmail = async () => {
    try { await navigator.clipboard.writeText(PROFILE.email); setToast("Email copied"); }
    catch { setToast("Copy failed. Email: " + PROFILE.email); }
    setTimeout(() => setToast(""), 2200);
  };
  const shown = PROJECTS.filter((p) => matches(p, filter));

  return (
    <div className="ak" data-theme={dark ? "dark" : "light"}>
      <style>{CSS}</style>
      <div className="bar" ref={barRef} aria-hidden="true" />
      <button type="button" className="theme" onClick={() => setDark(!dark)} aria-pressed={dark} aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}>{dark ? "☀" : "☾"}</button>
      <nav className="dots" aria-label="Sections">
        {NAV.map(([id, label]) => <a key={id} href={`#${id}`} className={active === id ? "on" : ""} aria-label={label} onClick={(e) => go(e, id)}><span>{label}</span></a>)}
      </nav>

      <header className="sec hero" onMouseMove={heroMove}>
        <div className="blob b1" aria-hidden="true" /><div className="blob b2" aria-hidden="true" />
        <div>
          <p className="hi"><span className="wave" aria-hidden="true">👋</span> Software Engineer</p>
          <h1 aria-label="Hi, I’m Akila">
            <span className="w" aria-hidden="true"><span style={{ "--w": 0 }}>Hi,&nbsp;</span></span>
            <span className="w" aria-hidden="true"><span style={{ "--w": 1 }}>I’m&nbsp;</span></span>
            <span className="w nm" aria-hidden="true"><span style={{ "--w": 2 }}>Akila</span></span>
          </h1>
          <p className="role">I build <span className="swap" key={phrase}>{PHRASES[phrase]}</span></p>
          <p className="intro">{PROFILE.intro}</p>
          <div className="cta">
            <a className="btn primary" href={`mailto:${PROFILE.email}`}>Say hello <span className="ar">→</span></a>
            <a className="btn" href={PROFILE.github} target="_blank" rel="noreferrer">GitHub</a>
            <a className="btn" href={PROFILE.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
            <a className="btn" href="/Akila_R_Resume_Updated.pdf" download>Resume</a>
          </div>
          <div className="facts"><span>{PROFILE.location}</span><span>2+ years of experience</span><span>Jeka Innovations</span></div>
        </div>
        <div className="orbit" aria-hidden="true">
          <div className="ring" />
          <div className="avatar">AR</div>
          {FLOAT.map(([t, l, tp, k, n]) => <div className="fc" key={t} style={{ "--l": l, "--t": tp, "--k": k, "--n": n }}><span>{t}</span></div>)}
        </div>
      </header>

      <section id="skills" className="sec" aria-labelledby="skills-h">
        <Reveal as="h2" id="skills-h">Skills</Reveal>
        <div className="grid">
          {SKILLS.map(([k, v], i) => (
            <Reveal className="card" key={k} delay={i % 3}>
              <h3>{k}</h3>
              <div className="chips">{v.split(", ").map((t, j) => <span className="pill" style={{ "--i": j }} key={t}>{t}</span>)}</div>
            </Reveal>
          ))}
        </div>
      </section>

      <section id="experience" className="sec" aria-labelledby="exp-h">
        <Reveal as="h2" id="exp-h">Experience at Jeka Innovations</Reveal>
        <Reveal className="tl">
          {ROLES.map((r, i) => (
            <Reveal className="card job" delay={i} key={r.title}>
              <h3>{r.title}</h3>
              <span className="when">{r.when}</span>
              <ul>{r.points.map((t) => <li key={t}>{t}</li>)}</ul>
            </Reveal>
          ))}
        </Reveal>
      </section>

      <section id="projects" className="sec" aria-labelledby="proj-h">
        <Reveal as="h2" id="proj-h">Projects</Reveal>
        <div className="fl" role="group" aria-label="Filter projects by technology">
          {FILTERS.map((f) => <button type="button" key={f} className={`chip ${filter === f ? "on" : ""}`} aria-pressed={filter === f} onClick={() => setFilter(f)}>{f}</button>)}
        </div>
        {shown.map((p) => {
          const idx = PROJECTS.indexOf(p);
          return <Reveal key={p.name}><Project p={p} idx={idx} open={openName === p.name} onToggle={() => setOpenName(openName === p.name ? "" : p.name)} /></Reveal>;
        })}
      </section>

      <section id="more" className="sec" aria-labelledby="edu-h">
        <Reveal as="h2" id="edu-h">Education and more</Reveal>
        <Reveal className="card">
          {EDU.map(([deg, col, yr]) => <div className="edu" key={deg}><strong>{deg}, {col}</strong><span>{yr}</span></div>)}
        </Reveal>
        <Reveal><h3 className="sub">Certifications</h3><div className="chips">{CERTS.map((c) => <span className="tag" key={c}>{c}</span>)}</div></Reveal>
        <Reveal><h3 className="sub">Achievements</h3><ul>{ACHIEVE.map((t) => <li key={t}>{t}</li>)}</ul></Reveal>
        <Reveal><h3 className="sub">Academic projects</h3>
          <div className="grid">
            {ACADEMIC.map(([n, w, d]) => <div className="card" key={n}><h3>{n}</h3><span className="when">{w}</span><p style={{ margin: 0, color: "var(--muted)", fontSize: ".95rem" }}>{d}</p></div>)}
          </div>
        </Reveal>
      </section>

      <section id="contact" className="contact" aria-labelledby="contact-h">
        <Reveal as="h2" id="contact-h">Let’s build something together.</Reveal>
        <Reveal delay={1}>
          <p>I’m open to full-stack and AI-integration roles. Email is the quickest way to reach me.</p>
          <div className="cta">
            <a className="btn primary" href={`mailto:${PROFILE.email}`}>{PROFILE.email}</a>
            <button type="button" className="btn" onClick={copyEmail}>Copy email</button>
            <a className="btn" href={PROFILE.github} target="_blank" rel="noreferrer">GitHub</a>
            <a className="btn" href={PROFILE.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
          </div>
          <p className="foot">{PROFILE.location}</p>
        </Reveal>
      </section>
      {toast && <div className="toast" role="status">{toast}</div>}
    </div>
  );
}
