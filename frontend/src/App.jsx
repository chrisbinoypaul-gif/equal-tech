import { useEffect, useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import {
  ArrowDownRight, ArrowLeft, ArrowRight, ArrowUpRight, Check, ChevronDown,
  FileText, FileUp, Fingerprint, FlaskConical, Github, Menu, ScanText,
  ShieldCheck, Sparkles, Target, Upload, X, Zap
} from "lucide-react";

gsap.registerPlugin(useGSAP);

const API_BASE = (import.meta.env.VITE_API_URL || "").replace(/\/$/, "");
const SAMPLE = "A male scientist developed a new energy system. A female teacher explained how the discovery works. The scientist presented his invention to the school.";
const CATEGORIES = [
  { key: "occupations", title: "Occupations", note: "Roles and professions", icon: "01" },
  { key: "leadership", title: "Leadership", note: "Authority and decisions", icon: "02" },
  { key: "achievements", title: "Achievements", note: "Inventions and success", icon: "03" },
  { key: "caregiving", title: "Caregiving", note: "Care and domestic roles", icon: "04" },
];

async function api(path, options = {}) {
  const response = await fetch(`${API_BASE}/api${path}`, options);
  const data = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(data.detail || "Something went wrong. Please try again.");
  return data;
}

function RibbonCorners() {
  return <div className="ribbon-corners" aria-hidden="true">
    <span className="ribbon ribbon-tl" /><span className="ribbon ribbon-tr" />
    <span className="ribbon ribbon-bl" /><span className="ribbon ribbon-br" />
  </div>;
}

function Intro({ onDone }) {
  const ref = useRef(null);
  useGSAP(() => {
    const tl = gsap.timeline({ onComplete: onDone });
    tl.to(".intro-line", { scaleX: 1, duration: 0.75, ease: "power4.inOut" })
      .fromTo(".intro-mark", { y: 35, opacity: 0, rotate: -12 }, { y: 0, opacity: 1, rotate: 0, duration: 0.75, ease: "power4.out" }, "-=0.15")
      .fromTo(".intro-word", { yPercent: 110, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 0.9, stagger: 0.08, ease: "power4.out" }, "-=0.3")
      .to(".intro-sub", { opacity: 1, y: 0, duration: 0.45 }, "-=0.2")
      .to(ref.current, { yPercent: -100, duration: 0.85, ease: "power4.inOut", delay: 0.35 });
  }, { scope: ref });
  return <div className="intro-screen" ref={ref}>
    <div className="intro-inner">
      <div className="intro-line" />
      <div className="intro-lockup"><span className="intro-mark">⚖</span><span className="intro-word">EQUAL-TECH</span></div>
      <p className="intro-sub">THE OPPORTUNITY MIRROR</p>
      <span className="intro-index">INDEPENDENT THINKING. EQUAL OPPORTUNITY.</span>
    </div>
  </div>;
}

function Header({ page, setPage }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const links = [
    ["analyzer", "Analyzer"], ["mission", "Our mission"], ["guidelines", "Guidelines"]
  ];
  return <header className="site-header">
    <button className="brand" onClick={() => setPage("home")} aria-label="EQUAL-TECH home">
      <span className="brand-symbol">⚖</span><span>EQUAL<span className="brand-dash">-</span>TECH</span>
    </button>
    <nav className={menuOpen ? "nav-links nav-open" : "nav-links"}>
      {links.map(([id, label]) => <button key={id} className={page === id ? "nav-link active" : "nav-link"} onClick={() => { setPage(id); setMenuOpen(false); }}>{label}</button>)}
      <button className="nav-cta" onClick={() => { setPage("analyzer"); setMenuOpen(false); }}>Explore the tool <ArrowUpRight size={15}/></button>
    </nav>
    <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">{menuOpen ? <X/> : <Menu/>}</button>
  </header>;
}

function Home({ setPage }) {
  const root = useRef(null);
  useGSAP(() => {
    gsap.fromTo(".hero-kicker, .hero-title-line, .hero-copy, .hero-actions, .hero-side-note",
      { y: 38, opacity: 0 }, { y: 0, opacity: 1, duration: 1, stagger: 0.12, ease: "power3.out", delay: 0.08 });
    gsap.fromTo(".hero-orbit", { scale: 0.75, opacity: 0, rotate: -18 }, { scale: 1, opacity: 1, rotate: 0, duration: 1.3, ease: "power3.out", delay: 0.3 });
    gsap.to(".orbit-ring.ring-one", { rotate: 360, duration: 34, repeat: -1, ease: "none" });
    gsap.to(".orbit-ring.ring-two", { rotate: -360, duration: 48, repeat: -1, ease: "none" });
    gsap.to(".orbit-core", { y: -12, duration: 2.8, repeat: -1, yoyo: true, ease: "sine.inOut" });
  }, { scope: root });
  return <main ref={root} className="page-shell home-page">
    <RibbonCorners/>
    <section className="hero-section">
      <div className="hero-main">
        <p className="eyebrow hero-kicker"><span className="eyebrow-dot"/> A NEW PERSPECTIVE ON EDUCATION <span className="eyebrow-rule"/></p>
        <h1 className="hero-title">
          <span className="hero-title-line">SEE BEYOND</span>
          <span className="hero-title-line accent-line">THE <em>STEREOTYPES.</em></span>
        </h1>
        <p className="hero-copy">The stories we learn from shape the futures we imagine. Explore how opportunity and representation appear in educational materials.</p>
        <div className="hero-actions">
          <button className="button button-primary magnetic" onClick={() => setPage("analyzer")}><ScanText size={18}/> Open textbook analyzer <ArrowUpRight size={17}/></button>
          <button className="button button-quiet" onClick={() => setPage("mission")}>Discover our mission <ArrowRight size={16}/></button>
        </div>
        <div className="hero-side-note"><span className="side-note-line"/> <span>01 / 03</span><span>REPRESENTATION IS WORTH EXAMINING.</span></div>
      </div>
      <div className="hero-visual" aria-hidden="true">
        <div className="hero-orbit">
          <div className="orbit-ring ring-one"><i/><i/><i/></div>
          <div className="orbit-ring ring-two"><i/><i/></div>
          <div className="orbit-cross cross-one"/><div className="orbit-cross cross-two"/>
          <div className="orbit-core"><span>⚖</span><small>ONE WORLD<br/>MANY POSSIBILITIES</small></div>
          <div className="orbit-label label-top">EQUAL ACCESS</div><div className="orbit-label label-bottom">OPEN MINDS / OPEN FUTURES</div>
        </div>
      </div>
    </section>
    <section className="ticker"><div className="ticker-track">{Array.from({length: 4}, (_, i) => <span key={i}>QUESTION THE NARRATIVE <b>✳</b> EXPAND THE POSSIBLE <b>✳</b> MAKE ROOM FOR EVERYONE <b>✳</b></span>)}</div></section>
    <section className="feature-section">
      <div className="section-heading"><p className="eyebrow">THE PLATFORM / 02</p><h2>Look closer.<br/><em>Think wider.</em></h2></div>
      <div className="feature-grid">
        <button className="feature-card feature-red" onClick={() => setPage("analyzer")}><span className="feature-number">01 — ANALYZE</span><ScanText className="feature-icon"/><h3>Textbook<br/>Analyzer</h3><p>Find patterns in the language used to describe roles, leadership and achievements.</p><span className="feature-arrow"><ArrowUpRight/></span></button>
        <button className="feature-card" onClick={() => setPage("mission")}><span className="feature-number">02 — PURPOSE</span><Target className="feature-icon"/><h3>Our<br/>Mission</h3><p>Understand why inclusive representation matters in education.</p><span className="feature-arrow"><ArrowUpRight/></span></button>
        <button className="feature-card" onClick={() => setPage("guidelines")}><span className="feature-number">03 — METHOD</span><ShieldCheck className="feature-icon"/><h3>How to<br/>Use It</h3><p>Learn what the tool can reveal, and where human judgement matters.</p><span className="feature-arrow"><ArrowUpRight/></span></button>
      </div>
    </section>
    <footer className="site-footer"><span>© EQUAL-TECH</span><span>THE OPPORTUNITY MIRROR</span><span>BREAKING STEREOTYPES, ONE TEXTBOOK AT A TIME.</span></footer>
  </main>;
}

function PageHeading({ index, label, title, accent, description }) {
  return <div className="page-heading"><p className="eyebrow"><span className="eyebrow-dot"/>{index} / {label}</p><h1>{title}<br/><em>{accent}</em></h1>{description && <p className="page-description">{description}</p>}</div>;
}

function Analyzer() {
  const [text, setText] = useState("");
  const [results, setResults] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [filename, setFilename] = useState("");
  const [swapChoice, setSwapChoice] = useState("Explore female representation");
  const [swapResult, setSwapResult] = useState(null);
  const [swapLoading, setSwapLoading] = useState(false);
  const [tab, setTab] = useState("paste");
  const fileRef = useRef(null);
  const resultRef = useRef(null);

  useEffect(() => { setResults(null); setSwapResult(null); }, [text]);

  async function analyze() {
    if (!text.trim()) { setError("Add a passage or upload a PDF before analysing."); return; }
    setLoading(true); setError(""); setSwapResult(null);
    try {
      const data = await api("/analyze", { method: "POST", headers: {"Content-Type":"application/json"}, body: JSON.stringify({text}) });
      setResults(data);
      setTimeout(() => resultRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }), 100);
    } catch (e) { setError(e.message); }
    finally { setLoading(false); }
  }

  async function uploadPdf(file) {
    if (!file) return;
    setLoading(true); setError(""); setResults(null); setSwapResult(null);
    const form = new FormData(); form.append("file", file);
    try {
      const data = await api("/extract-pdf", { method: "POST", body: form });
      setText(data.text); setFilename(data.filename); setTab("paste");
    } catch (e) { setError(e.message); }
    finally { setLoading(false); if (fileRef.current) fileRef.current.value = ""; }
  }

  async function runSwap() {
    if (!text.trim()) { setError("Add or upload a passage first."); return; }
    setSwapLoading(true); setError("");
    try {
      const data = await api("/swap", { method: "POST", headers: {"Content-Type":"application/json"}, body: JSON.stringify({text, choice: swapChoice}) });
      setSwapResult(data);
    } catch (e) { setError(e.message); }
    finally { setSwapLoading(false); }
  }

  return <main className="page-shell inner-page">
    <RibbonCorners/>
    <PageHeading index="01" label="TEXTBOOK ANALYZER" title="Read between" accent="the lines." description="Paste a textbook passage or upload a PDF. Explore recurring language around occupations, leadership, achievements and caregiving."/>
    <div className="analyzer-layout">
      <section className="panel input-panel">
        <div className="panel-top"><span className="panel-index">01 / SOURCE MATERIAL</span><span className="live-tag"><i/> READY TO REVIEW</span></div>
        <div className="input-tabs">
          <button className={tab === "paste" ? "input-tab selected" : "input-tab"} onClick={() => setTab("paste")}><FileText size={16}/> Paste text</button>
          <button className={tab === "upload" ? "input-tab selected" : "input-tab"} onClick={() => setTab("upload")}><FileUp size={16}/> Upload PDF</button>
        </div>
        {tab === "paste" ? <>
          <textarea className="passage-input" value={text} onChange={e => {setText(e.target.value); setFilename("");}} placeholder="Paste a passage from your textbook here..." maxLength={250000}/>
          <div className="input-meta"><span>{text.trim() ? text.trim().split(/\s+/).length : 0} WORDS</span><button className="text-button" onClick={() => {setText(SAMPLE);setFilename("");}}>Load sample passage <ArrowUpRight size={13}/></button></div>
        </> : <div className="upload-zone" onClick={() => fileRef.current?.click()} onDragOver={e => e.preventDefault()} onDrop={e => {e.preventDefault(); uploadPdf(e.dataTransfer.files?.[0]);}}>
          <input ref={fileRef} type="file" accept=".pdf,application/pdf" hidden onChange={e => uploadPdf(e.target.files?.[0])}/>
          <div className="upload-icon"><Upload/></div><strong>Drop your PDF here</strong><span>or click to browse your files</span><small>PDF ONLY · MAXIMUM 15 MB</small>
        </div>}
        {filename && <p className="file-loaded"><Check size={14}/> Loaded: {filename}</p>}
        {error && <div className="error-message">{error}</div>}
        <div className="panel-bottom"><span className="privacy-note"><ShieldCheck size={14}/> Processed by your EQUAL-TECH server</span><button className="button button-primary" onClick={analyze} disabled={loading || !text.trim()}>{loading ? "Working..." : "Analyze passage"} <ArrowUpRight size={16}/></button></div>
      </section>
      <aside className="analyzer-aside">
        <div className="aside-card"><span className="aside-kicker">WHAT WE LOOK FOR</span>{CATEGORIES.map(c => <div className="category-row" key={c.key}><span>{c.icon}</span><div><strong>{c.title}</strong><small>{c.note}</small></div><ArrowUpRight size={14}/></div>)}</div>
        <div className="aside-note"><Sparkles size={18}/><p><strong>A starting point, not a verdict.</strong><br/>Keyword counts help you notice patterns. They do not determine who is represented or whether a passage is biased.</p></div>
      </aside>
    </div>

    {results && <section className="results-section" ref={resultRef}>
      <div className="results-title"><div><p className="eyebrow">02 / ANALYSIS</p><h2>What the text <em>contains.</em></h2></div><div className="result-total"><strong>{results.total_matches}</strong><span>KEYWORD MATCHES</span></div></div>
      <div className="results-grid">
        {CATEGORIES.map((cat, i) => {
          const group = results.results[cat.key] || {};
          const count = Object.values(group).reduce((a,b)=>a+b,0);
          const max = Math.max(1, ...CATEGORIES.map(c => Object.values(results.results[c.key] || {}).reduce((a,b)=>a+b,0)));
          return <div className="result-card" key={cat.key}><span className="result-card-index">{cat.icon}</span><span className="result-card-title">{cat.title}</span><strong className="result-count">{count}</strong><div className="bar-track"><span style={{width:`${count/max*100}%`}}/></div><div className="result-terms">{Object.entries(group).length ? Object.entries(group).map(([word,n])=><span key={word}>{word} <b>×{n}</b></span>) : <small>No matches found</small>}</div></div>;
        })}
      </div>
      <div className="interpretation"><div className="interpretation-mark">i</div><div><strong>Review the context</strong>{results.explanations.map((line,i)=><p key={i}>{line}</p>)}<small>{results.word_count} words reviewed. Counts reflect only the current keyword lists.</small></div></div>
    </section>}

    <section className="swap-section">
      <div className="swap-heading"><p className="eyebrow">03 / EXPERIMENT</p><h2>Reimagine the <em>narrative.</em></h2><p>Use the Swap Lab to explore a few predefined wording alternatives in your passage.</p></div>
      <div className="swap-panel">
        <div className="swap-controls"><label htmlFor="swap-choice">CHOOSE AN EXPLORATION</label><div className="select-wrap"><select id="swap-choice" value={swapChoice} onChange={e=>setSwapChoice(e.target.value)}><option>Explore female representation</option><option>Explore male representation</option><option>Use inclusive language</option></select><ChevronDown size={16}/></div><button className="button button-outline" onClick={runSwap} disabled={swapLoading || !text.trim()}><FlaskConical size={16}/>{swapLoading ? "Reimagining..." : "Run Swap Lab"}<ArrowUpRight size={15}/></button></div>
        <div className="swap-output"><div className="swap-output-head"><span>REVISED PASSAGE</span><span className="swap-spark">✳</span></div>{swapResult ? <><p className="revised-text">{swapResult.revised_text}</p><div className="swap-changes">{swapResult.changes.map((c,i)=><span key={i}><Check size={13}/>{c}</span>)}</div></> : <div className="swap-empty"><FlaskConical size={24}/><p>Your revised passage will appear here.</p><small>Add text above, select an exploration and run the lab.</small></div>}</div>
      </div>
    </section>
    <footer className="site-footer"><span>© EQUAL-TECH</span><span>TEXTBOOK ANALYZER</span><span>USE RESULTS AS PROMPTS FOR REVIEW.</span></footer>
  </main>;
}

function Mission() {
  return <main className="page-shell inner-page"><RibbonCorners/><PageHeading index="02" label="OUR MISSION" title="Education should" accent="open doors." description="The examples and stories in learning materials can influence how students understand the world — and the opportunities they believe are possible."/>
    <section className="mission-statement"><div className="mission-symbol">⚖</div><div><p className="eyebrow">THE IDEA BEHIND EQUAL-TECH</p><h2>Every student deserves to see a future <em>they can imagine.</em></h2><p>We want to encourage closer examination of how educational materials describe people, professions, leadership and responsibilities. The goal is not to label a textbook from a few words, but to ask better questions about representation.</p></div></section>
    <div className="mission-pillars"><article><span>01</span><h3>Notice patterns</h3><p>Look at which roles and responsibilities appear in a passage and how often they are mentioned.</p></article><article><span>02</span><h3>Question assumptions</h3><p>Consider whether examples repeat familiar expectations or introduce a wider range of possibilities.</p></article><article><span>03</span><h3>Think critically</h3><p>Use evidence and context to discuss representation rather than relying on a single score.</p></article></div>
    <footer className="site-footer"><span>© EQUAL-TECH</span><span>OUR MISSION</span><span>BREAKING STEREOTYPES, ONE TEXTBOOK AT A TIME.</span></footer>
  </main>;
}

function Guidelines() {
  const items = [
    ["01", "Choose your material", "Paste a passage from a textbook or upload a PDF with selectable text."],
    ["02", "Run the analysis", "The tool checks for words in four groups: occupations, leadership, achievements and caregiving."],
    ["03", "Read the results", "Review the terms found and return to the original passage to understand their context."],
    ["04", "Experiment thoughtfully", "Use Swap Lab to explore selected wording alternatives. It only changes predefined phrases."]
  ];
  return <main className="page-shell inner-page"><RibbonCorners/><PageHeading index="03" label="GUIDELINES" title="A tool for" accent="closer reading." description="Use EQUAL-TECH as a way to begin a discussion. The tool identifies selected words; people must interpret what those words mean in context."/>
    <section className="guidelines-layout"><div className="steps-list">{items.map(([n,t,d])=><article className="guide-step" key={n}><span>{n}</span><div><h3>{t}</h3><p>{d}</p></div><ArrowUpRight size={18}/></article>)}</div><aside className="method-card"><Fingerprint size={28}/><p className="eyebrow">IMPORTANT LIMITATION</p><h2>Numbers don't tell the <em>whole story.</em></h2><p>The current analyser counts exact keyword matches. It does not detect a person's gender, identify pronouns, understand images, infer intent or prove discrimination.</p><p>For a fair review, examine the full text, illustrations, surrounding chapters and wider textbook context.</p></aside></section>
    <footer className="site-footer"><span>© EQUAL-TECH</span><span>GUIDELINES</span><span>READ CRITICALLY. INTERPRET CAREFULLY.</span></footer>
  </main>;
}

export default function App() {
  const [page, setPage] = useState("home");
  const [showIntro, setShowIntro] = useState(!sessionStorage.getItem("equal-tech-intro"));
  const mainRef = useRef(null);

  useEffect(() => {
    const move = e => {
      document.documentElement.style.setProperty("--pointer-x", `${e.clientX}px`);
      document.documentElement.style.setProperty("--pointer-y", `${e.clientY}px`);
    };
    window.addEventListener("pointermove", move);
    return () => window.removeEventListener("pointermove", move);
  }, []);

  useLayoutEffect(() => {
    if (!mainRef.current) return;
    gsap.fromTo(mainRef.current.querySelectorAll(".page-heading, .panel, .feature-card, .mission-statement, .guide-step, .swap-section"),
      { y: 28, opacity: 0 }, { y: 0, opacity: 1, duration: 0.75, stagger: 0.08, ease: "power3.out" });
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [page]);

  function finishIntro() {
    sessionStorage.setItem("equal-tech-intro", "seen");
    setShowIntro(false);
  }

  return <div className="app-root">
    <div className="cursor-glow" aria-hidden="true"/>
    {showIntro && <Intro onDone={finishIntro}/>}
    <Header page={page} setPage={setPage}/>
    <div ref={mainRef} key={page} className="route-content">
      {page === "home" && <Home setPage={setPage}/>}
      {page === "analyzer" && <Analyzer/>}
      {page === "mission" && <Mission/>}
      {page === "guidelines" && <Guidelines/>}
    </div>
  </div>;
}
