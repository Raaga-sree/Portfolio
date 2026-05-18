import { useState, useEffect, useRef } from "react";

/* ─── Palette & tokens ─────────────────────────────────────── */
const C = {
  cream: "#F5F0E8",
  creamDark: "#EDE7D9",
  creamBorder: "#DDD5C4",
  navy: "#3B5A7A",
  navyLight: "#5A7A9A",
  navyMuted: "#7A9AB8",
  gray: "#8A8A8A",
  grayMid: "#B0A898",
  charcoal: "#2D2D2D",
  cardBg: "#9A9588",
  cardBgAlt: "#8A8880",
  white: "#FFFFFF",
  accent: "#C25B4E",
};

/* ─── Fonts via Google Fonts ────────────────────────────────── */
const FontLink = () => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,600;0,700;1,400&family=DM+Sans:wght@300;400;500&family=DM+Mono:wght@400;500&display=swap');

    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

    html { scroll-behavior: smooth; }

    body {
      font-family: 'DM Sans', sans-serif;
      background: ${C.cream};
      color: ${C.charcoal};
      -webkit-font-smoothing: antialiased;
    }

    .font-display { font-family: 'Playfair Display', serif; }
    .font-mono    { font-family: 'DM Mono', monospace; }

    /* Fade-up animation */
    @keyframes fadeUp {
      from { opacity: 0; transform: translateY(28px); }
      to   { opacity: 1; transform: translateY(0); }
    }
    @keyframes fadeIn {
      from { opacity: 0; }
      to   { opacity: 1; }
    }
    @keyframes slideRight {
      from { opacity: 0; transform: translateX(-20px); }
      to   { opacity: 1; transform: translateX(0); }
    }

    .anim-fade-up   { animation: fadeUp   0.7s ease both; }
    .anim-fade-in   { animation: fadeIn   0.6s ease both; }
    .anim-slide-r   { animation: slideRight 0.6s ease both; }

    .delay-1 { animation-delay: 0.1s; }
    .delay-2 { animation-delay: 0.2s; }
    .delay-3 { animation-delay: 0.35s; }
    .delay-4 { animation-delay: 0.5s; }
    .delay-5 { animation-delay: 0.65s; }

    /* Scroll-reveal utility */
    .reveal       { opacity: 0; transform: translateY(24px); transition: opacity 0.65s ease, transform 0.65s ease; }
    .reveal.shown { opacity: 1; transform: translateY(0); }

    /* Nav link hover underline */
    .nav-link {
      position: relative;
      font-size: 0.9rem;
      font-family: 'DM Mono', monospace;
      color: ${C.gray};
      text-decoration: none;
      transition: color 0.2s;
      letter-spacing: 0.02em;
    }
    .nav-link::after {
      content: '';
      position: absolute;
      bottom: -2px; left: 0;
      width: 0; height: 1px;
      background: ${C.navy};
      transition: width 0.3s ease;
    }
    .nav-link:hover        { color: ${C.navy}; }
    .nav-link:hover::after { width: 100%; }

    /* Skill pill */
    .pill {
      display: inline-block;
      padding: 4px 14px;
      border: 1px solid ${C.creamBorder};
      border-radius: 100px;
      font-size: 0.78rem;
      font-family: 'DM Mono', monospace;
      color: ${C.charcoal};
      background: transparent;
      transition: background 0.2s, color 0.2s, border-color 0.2s, transform 0.15s;
      cursor: default;
    }
    .pill:hover {
      background: ${C.navy};
      color: ${C.cream};
      border-color: ${C.navy};
      transform: translateY(-1px);
    }

    /* Project card */
    .project-card {
      border-radius: 18px;
      overflow: hidden;
      background: ${C.cardBg};
      transition: transform 0.35s cubic-bezier(.25,.46,.45,.94), box-shadow 0.35s ease;
      cursor: pointer;
    }
    .project-card:hover {
      transform: translateY(-6px);
      box-shadow: 0 24px 60px rgba(59,90,122,0.18);
    }
    .project-card:nth-child(2) { background: ${C.cardBgAlt}; }

    /* Robot SVG bounce */
    @keyframes bobble {
      0%, 100% { transform: translateY(0); }
      50%       { transform: translateY(-6px); }
    }
    .bobble { animation: bobble 3s ease-in-out infinite; }

    /* Contact link */
    .contact-link {
      font-family: 'DM Mono', monospace;
      color: ${C.charcoal};
      font-size: 1rem;
      text-decoration: none;
      border-bottom: 1px solid transparent;
      transition: border-color 0.2s, color 0.2s;
    }
    .contact-link:hover {
      color: ${C.navy};
      border-bottom-color: ${C.navy};
    }

    /* Section label */
    .section-label {
      font-family: 'DM Mono', monospace;
      font-size: 0.72rem;
      letter-spacing: 0.18em;
      text-transform: uppercase;
      color: ${C.grayMid};
    }

    /* Thin divider */
    .divider {
      width: 40px; height: 1px;
      background: ${C.creamBorder};
      margin: 12px 0 20px;
    }

    /* Hamburger mobile nav */
    .mobile-menu {
      position: fixed; inset: 0;
      background: ${C.cream};
      z-index: 100;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      gap: 2.5rem;
      animation: fadeIn 0.3s ease;
    }
    .mobile-nav-link {
      font-family: 'Playfair Display', serif;
      font-size: 2.2rem;
      color: ${C.charcoal};
      text-decoration: none;
      transition: color 0.2s;
    }
    .mobile-nav-link:hover { color: ${C.navy}; }

    /* Noise texture overlay on hero */
    .noise-overlay {
      position: absolute; inset: 0;
      background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.03'/%3E%3C/svg%3E");
      pointer-events: none;
      opacity: 0.5;
    }

    ::-webkit-scrollbar { width: 4px; }
    ::-webkit-scrollbar-track { background: ${C.cream}; }
    ::-webkit-scrollbar-thumb { background: ${C.creamBorder}; border-radius: 4px; }
  `}</style>
);

/* ─── useScrollReveal ───────────────────────────────────────── */
function useScrollReveal() {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { el.classList.add("shown"); obs.disconnect(); } },
      { threshold: 0.12 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return ref;
}

/* ─── RobotSVG ──────────────────────────────────────────────── */
function RobotSVG() {
  return (
    <svg className="bobble" width="160" height="180" viewBox="0 0 160 180" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Antenna left */}
      <line x1="58" y1="26" x2="48" y2="8" stroke="#3B3B5A" strokeWidth="3" strokeLinecap="round"/>
      <circle cx="46" cy="6" r="5" fill="#C25B4E" stroke="#3B3B5A" strokeWidth="2"/>
      {/* Antenna right */}
      <line x1="102" y1="26" x2="112" y2="8" stroke="#3B3B5A" strokeWidth="3" strokeLinecap="round"/>
      <circle cx="114" cy="6" r="5" fill="#C25B4E" stroke="#3B3B5A" strokeWidth="2"/>
      {/* Head */}
      <rect x="40" y="22" width="80" height="62" rx="18" fill="#B8BCD8" stroke="#3B3B5A" strokeWidth="2.5"/>
      {/* Eyes */}
      <circle cx="65" cy="50" r="11" fill="white" stroke="#3B3B5A" strokeWidth="2"/>
      <circle cx="95" cy="50" r="11" fill="white" stroke="#3B3B5A" strokeWidth="2"/>
      <circle cx="67" cy="52" r="5" fill="#3B3B5A"/>
      <circle cx="97" cy="52" r="5" fill="#3B3B5A"/>
      <circle cx="69" cy="50" r="2" fill="white"/>
      <circle cx="99" cy="50" r="2" fill="white"/>
      {/* Mouth */}
      <path d="M67 70 Q80 78 93 70" stroke="#3B3B5A" strokeWidth="2.5" strokeLinecap="round" fill="none"/>
      {/* Neck */}
      <rect x="72" y="83" width="16" height="10" rx="4" fill="#9A9DB8" stroke="#3B3B5A" strokeWidth="2"/>
      {/* Body */}
      <rect x="32" y="92" width="96" height="62" rx="20" fill="#B8BCD8" stroke="#3B3B5A" strokeWidth="2.5"/>
      {/* Chest piece */}
      <rect x="58" y="106" width="44" height="30" rx="10" fill="#C25B4E" stroke="#3B3B5A" strokeWidth="2"/>
      <circle cx="80" cy="121" r="8" fill="#E8A090" stroke="#3B3B5A" strokeWidth="1.5"/>
      {/* Arms */}
      <rect x="10" y="96" width="24" height="44" rx="12" fill="#B8BCD8" stroke="#3B3B5A" strokeWidth="2.5"/>
      <rect x="126" y="96" width="24" height="44" rx="12" fill="#B8BCD8" stroke="#3B3B5A" strokeWidth="2.5"/>
      {/* Legs */}
      <rect x="52" y="152" width="24" height="26" rx="10" fill="#9A9DB8" stroke="#3B3B5A" strokeWidth="2"/>
      <rect x="84" y="152" width="24" height="26" rx="10" fill="#9A9DB8" stroke="#3B3B5A" strokeWidth="2"/>
    </svg>
  );
}

/* ─── BioSVG (abstract biometric lines) ────────────────────── */
function BiometricSVG() {
  return (
    <svg width="180" height="140" viewBox="0 0 180 140" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect width="180" height="140" rx="12" fill="rgba(0,0,0,0.08)"/>
      {/* Fingerprint rings */}
      {[14,28,42,56,70,84].map((r, i) => (
        <circle key={i} cx="90" cy="70" r={r}
          stroke="rgba(255,255,255,0.25)" strokeWidth="1.5" fill="none"
          strokeDasharray={i % 2 === 0 ? "none" : "6 4"}
        />
      ))}
      {/* Scan line */}
      <rect x="20" y="54" width="140" height="2" rx="1" fill="rgba(59,90,122,0.6)"/>
      {/* Corner brackets */}
      <path d="M20 20 L20 8 L32 8" stroke="white" strokeWidth="2" strokeLinecap="round"/>
      <path d="M148 8 L160 8 L160 20" stroke="white" strokeWidth="2" strokeLinecap="round"/>
      <path d="M20 120 L20 132 L32 132" stroke="white" strokeWidth="2" strokeLinecap="round"/>
      <path d="M148 132 L160 132 L160 120" stroke="white" strokeWidth="2" strokeLinecap="round"/>
      {/* Center cross */}
      <line x1="87" y1="64" x2="93" y2="64" stroke="rgba(59,90,122,0.8)" strokeWidth="1.5"/>
      <line x1="90" y1="61" x2="90" y2="67" stroke="rgba(59,90,122,0.8)" strokeWidth="1.5"/>
    </svg>
  );
}

/* ─── Navbar ────────────────────────────────────────────────── */
function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);

  const links = ["About", "Work", "Contact"];

  return (
    <>
      <nav style={{
        position: "fixed", top: 0, left: 0, right: 0, zIndex: 50,
        padding: scrolled ? "14px 32px" : "22px 32px",
        display: "flex", alignItems: "center", justifyContent: "space-between",
        background: scrolled ? "rgba(245,240,232,0.92)" : "transparent",
        backdropFilter: scrolled ? "blur(12px)" : "none",
        borderBottom: scrolled ? `1px solid ${C.creamBorder}` : "none",
        transition: "all 0.4s ease",
      }}>
        <a href="#hero" style={{ textDecoration: "none" }}>
          <span className="font-display" style={{
            fontSize: "1.5rem", fontWeight: 700,
            color: C.charcoal, letterSpacing: "-0.02em",
          }}>RAAGASREE</span>
        </a>

        {/* Desktop links */}
        <div style={{ display: "flex", gap: "2.5rem" }} className="desktop-nav">
          {links.map(l => (
            <a key={l} href={`#${l.toLowerCase()}`} className="nav-link">{l}</a>
          ))}
        </div>

        {/* Hamburger */}
        <button
          onClick={() => setOpen(true)}
          style={{ background: "none", border: "none", cursor: "pointer", padding: 4 }}
          className="mobile-hamburger"
          aria-label="Open menu"
        >
          <svg width="22" height="16" viewBox="0 0 22 16" fill="none">
            <line x1="0" y1="1" x2="22" y2="1" stroke={C.charcoal} strokeWidth="1.8" strokeLinecap="round"/>
            <line x1="4" y1="8" x2="22" y2="8" stroke={C.charcoal} strokeWidth="1.8" strokeLinecap="round"/>
            <line x1="8" y1="15" x2="22" y2="15" stroke={C.charcoal} strokeWidth="1.8" strokeLinecap="round"/>
          </svg>
        </button>
      </nav>

      {/* Mobile menu overlay */}
      {open && (
        <div className="mobile-menu">
          <button onClick={() => setOpen(false)} style={{
            position: "absolute", top: 24, right: 28,
            background: "none", border: "none", cursor: "pointer", fontSize: "1.6rem",
            color: C.charcoal,
          }}>✕</button>
          {links.map(l => (
            <a key={l} href={`#${l.toLowerCase()}`} className="mobile-nav-link"
              onClick={() => setOpen(false)}>{l}</a>
          ))}
        </div>
      )}

      <style>{`
        @media (min-width: 640px) { .mobile-hamburger { display: none !important; } }
        @media (max-width: 639px) { .desktop-nav { display: none !important; } }
      `}</style>
    </>
  );
}

/* ─── Hero ──────────────────────────────────────────────────── */
function Hero() {
  return (
    <section id="hero" style={{
      minHeight: "100vh",
      display: "flex", alignItems: "center",
      padding: "120px 32px 80px",
      position: "relative",
      overflow: "hidden",
    }}>
      <div className="noise-overlay"/>

      {/* Decorative circle */}
      <div style={{
        position: "absolute", top: "15%", right: "8%",
        width: 320, height: 320,
        borderRadius: "50%",
        border: `1px solid ${C.creamBorder}`,
        opacity: 0.6,
        pointerEvents: "none",
      }}/>
      <div style={{
        position: "absolute", top: "22%", right: "12%",
        width: 200, height: 200,
        borderRadius: "50%",
        border: `1px solid ${C.creamBorder}`,
        opacity: 0.4,
        pointerEvents: "none",
      }}/>

      <div style={{ maxWidth: 680 }}>
        {/* Eyebrow */}
        <p className="section-label anim-slide-r" style={{ marginBottom: 16 }}>
          Creative Developer &amp; Designer
        </p>

        {/* Name */}
        <h1 className="font-display anim-fade-up delay-1" style={{
          fontSize: "clamp(3rem, 8vw, 6rem)",
          fontWeight: 700,
          lineHeight: 1.02,
          color: C.charcoal,
          letterSpacing: "-0.03em",
          marginBottom: 28,
        }}>
          RAAGASREE
        </h1>

        {/* Tagline */}
        <p className="anim-fade-up delay-2" style={{
          fontSize: "clamp(1rem, 2.2vw, 1.15rem)",
          lineHeight: 1.75,
          color: C.gray,
          maxWidth: 500,
          fontStyle: "italic",
          fontFamily: "'Playfair Display', serif",
        }}>
          I build digital experiences that sit at the intersection of
          design craft and engineering precision — from interactive
          interfaces to scalable web systems.
        </p>

        {/* CTA row */}
        <div className="anim-fade-up delay-3" style={{ display: "flex", gap: 16, marginTop: 44, flexWrap: "wrap" }}>
          <a href="#work" style={{
            display: "inline-block",
            padding: "12px 32px",
            background: C.navy,
            color: C.cream,
            borderRadius: 100,
            fontFamily: "'DM Mono', monospace",
            fontSize: "0.82rem",
            letterSpacing: "0.06em",
            textDecoration: "none",
            transition: "background 0.25s, transform 0.2s",
          }}
            onMouseEnter={e => { e.currentTarget.style.background = C.charcoal; e.currentTarget.style.transform = "translateY(-2px)"; }}
            onMouseLeave={e => { e.currentTarget.style.background = C.navy; e.currentTarget.style.transform = "none"; }}
          >
            View Work →
          </a>
          <a href="#contact" style={{
            display: "inline-block",
            padding: "12px 32px",
            border: `1px solid ${C.creamBorder}`,
            color: C.charcoal,
            borderRadius: 100,
            fontFamily: "'DM Mono', monospace",
            fontSize: "0.82rem",
            letterSpacing: "0.06em",
            textDecoration: "none",
            transition: "border-color 0.25s, color 0.25s, transform 0.2s",
          }}
            onMouseEnter={e => { e.currentTarget.style.borderColor = C.navy; e.currentTarget.style.color = C.navy; e.currentTarget.style.transform = "translateY(-2px)"; }}
            onMouseLeave={e => { e.currentTarget.style.borderColor = C.creamBorder; e.currentTarget.style.color = C.charcoal; e.currentTarget.style.transform = "none"; }}
          >
            Get in Touch
          </a>
        </div>
      </div>

      {/* Scroll nudge */}
      <div className="anim-fade-in delay-5" style={{
        position: "absolute", bottom: 40, left: "50%", transform: "translateX(-50%)",
        display: "flex", flexDirection: "column", alignItems: "center", gap: 6,
      }}>
        <span style={{ fontFamily: "'DM Mono', monospace", fontSize: "0.68rem", color: C.grayMid, letterSpacing: "0.14em" }}>SCROLL</span>
        <div style={{ width: 1, height: 32, background: `linear-gradient(to bottom, ${C.grayMid}, transparent)` }}/>
      </div>
    </section>
  );
}

/* ─── About ─────────────────────────────────────────────────── */
function About() {
  const ref = useScrollReveal();
  const skills = ["UI / UX", "HTML", "CSS", "Javascript", "Python"];

  return (
    <section id="about" style={{
      padding: "100px 32px",
      background: C.creamDark,
      borderTop: `1px solid ${C.creamBorder}`,
      borderBottom: `1px solid ${C.creamBorder}`,
    }}>
      <div ref={ref} className="reveal" style={{ maxWidth: 960, margin: "0 auto" }}>
        <p className="section-label">About Me</p>
        <div className="divider"/>

        <div style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "clamp(32px, 6vw, 80px)",
          alignItems: "start",
        }}>
          {/* Left: decorative box */}
          <div style={{
            background: C.cream,
            borderRadius: 16,
            border: `1px solid ${C.creamBorder}`,
            padding: 40,
            position: "relative",
            overflow: "hidden",
          }}>
            {/* Big bg letter */}
            <span className="font-display" style={{
              position: "absolute", top: -20, left: -10,
              fontSize: "11rem", fontWeight: 700, color: C.creamBorder,
              lineHeight: 1, userSelect: "none", pointerEvents: "none",
            }}>R</span>
            <div style={{ position: "relative", zIndex: 1 }}>
              <p className="font-display" style={{
                fontSize: "clamp(1.6rem, 3.5vw, 2.4rem)",
                lineHeight: 1.2,
                color: C.navy,
                fontStyle: "italic",
                marginBottom: 16,
              }}>
                "Design is crafted, not copied."
              </p>
              <p style={{ fontSize: "0.8rem", color: C.grayMid, fontFamily: "'DM Mono', monospace" }}>
                — design philosophy
              </p>
            </div>
          </div>

          {/* Right: bio + skills */}
          <div>
            <p style={{ fontSize: "1rem", lineHeight: 1.8, color: C.gray, marginBottom: 20 }}>
              Hey! I'm Raagasree, a developer and creative designer passionate about
              building digital experiences that are both functional and visually
              engaging. I enjoy turning ideas into clean, interactive interfaces while
              constantly exploring new technologies and design styles.
            </p>
            <p style={{ fontSize: "1rem", lineHeight: 1.8, color: C.gray, marginBottom: 32 }}>
              From responsive websites to creative UI concepts, I love blending logic
              with creativity to create projects that feel intuitive and meaningful. For
              me, great design isn't just about appearance — it's about creating
              experiences people genuinely enjoy using.
            </p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
              {skills.map(s => <span key={s} className="pill">{s}</span>)}
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 700px) {
          #about .reveal > div { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
}

/* ─── ProjectCard ───────────────────────────────────────────── */
function ProjectCard({ title, tags, visual, delay, link }) {
  const ref = useScrollReveal();
  return (
    <div ref={ref} className="reveal project-card"
      style={{ transitionDelay: `${delay}s` }}>
      {/* Visual area */}
      <div style={{
        height: 260,
        display: "flex", alignItems: "center", justifyContent: "center",
        position: "relative", overflow: "hidden",
      }}>
        {/* Subtle grid bg */}
        <div style={{
          position: "absolute", inset: 0,
          backgroundImage: `radial-gradient(circle at 50% 50%, rgba(255,255,255,0.06) 0%, transparent 70%)`,
        }}/>
        {visual}
      </div>
      {/* Card footer */}
      <div style={{ padding: "20px 24px 28px" }}>
        <h3 className="font-display" style={{
          fontSize: "1.5rem", color: C.cream, marginBottom: 14,
          fontWeight: 600, letterSpacing: "-0.01em",
        }}>
          {title}
        </h3>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
          {tags.map(t => (
            <span key={t} style={{
              fontFamily: "'DM Mono', monospace",
              fontSize: "0.72rem",
              padding: "3px 10px",
              border: "1px solid rgba(255,255,255,0.3)",
              borderRadius: 100,
              color: "rgba(255,255,255,0.85)",
              transition: "background 0.2s",
            }}
              onMouseEnter={e => e.currentTarget.style.background = "rgba(255,255,255,0.15)"}
              onMouseLeave={e => e.currentTarget.style.background = "transparent"}
            >{t}</span>
          ))}
        </div>
        <a
  href={link}
  target="_blank"
  rel="noopener noreferrer"
  style={{
    display: "inline-block",
    marginTop: "18px",
    padding: "10px 20px",
    background: C.cream,
    color: C.charcoal,
    borderRadius: "999px",
    textDecoration: "none",
    fontFamily: "'DM Mono', monospace",
    fontSize: "0.75rem",
    transition: "all 0.25s ease",
  }}
  onMouseEnter={e => {
    e.currentTarget.style.background = C.navy;
    e.currentTarget.style.color = C.cream;
  }}
  onMouseLeave={e => {
    e.currentTarget.style.background = C.cream;
    e.currentTarget.style.color = C.charcoal;
  }}
>
  View Project →
</a>
      </div>
    </div>
  );
}

/* ─── Projects ──────────────────────────────────────────────── */
function Projects() {
  return (
    <section id="work" style={{ padding: "100px 32px" }}>
      <div style={{ maxWidth: 960, margin: "0 auto" }}>
        <p className="section-label">Projects</p>
        <div className="divider"/>

        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
          gap: 28,
        }}>
          <ProjectCard
            title="Web based Chatbot"
            tags={["HTML", "CSS", "Javascript", "Python", "Flask"]}
            visual={<RobotSVG />}
            delay={0}
            link="https://chingubot.onrender.com"
          />
          <ProjectCard
            title="Biometric Based Voting System"
            tags={["HTML", "CSS", "Javascript", "Python", "Flask"]}
            visual={<BiometricSVG />}
            delay={0.15}
          />
        </div>
      </div>
    </section>
  );
}

/* ─── Contact ───────────────────────────────────────────────── */
function Contact() {
  const ref = useScrollReveal();

  return (
    <section id="contact" style={{
      padding: "100px 32px 80px",
      background: C.creamDark,
      borderTop: `1px solid ${C.creamBorder}`,
    }}>
      <div ref={ref} className="reveal" style={{ maxWidth: 800, margin: "0 auto" }}>
        <p className="section-label">Contact</p>
        <div className="divider"/>

        <p className="font-display" style={{
          fontSize: "clamp(1.6rem, 4vw, 2.8rem)",
          fontStyle: "italic",
          color: C.navy,
          marginBottom: 8,
          lineHeight: 1.2,
        }}>
          — Get in touch
        </p>

        <p style={{
          fontSize: "0.95rem", color: C.gray, lineHeight: 1.8,
          maxWidth: 380, marginBottom: 48,
        }}>
          Have a project in mind? Looking to bring on a developer
          for your team? Or just want to say hello? My inbox is
          always open.
        </p>

        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          {/* Email */}
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <div style={{
              width: 36, height: 36, borderRadius: "50%",
              border: `1px solid ${C.creamBorder}`,
              display: "flex", alignItems: "center", justifyContent: "center",
              flexShrink: 0,
            }}>
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                <rect x="1" y="2.5" width="12" height="9" rx="1.5" stroke={C.gray} strokeWidth="1.3"/>
                <path d="M1 4.5l6 4 6-4" stroke={C.gray} strokeWidth="1.3" strokeLinecap="round"/>
              </svg>
            </div>
            <a href="mailto:raagasreeramesh@gmail.com" className="contact-link">
              raagasreeramesh@gmail.com
            </a>
          </div>

          {/* Phone */}
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <div style={{
              width: 36, height: 36, borderRadius: "50%",
              border: `1px solid ${C.creamBorder}`,
              display: "flex", alignItems: "center", justifyContent: "center",
              flexShrink: 0,
            }}>
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                <path d="M2 2h3l1.5 3.5-2 1a8 8 0 003.5 3.5l1-2L12 9.5V12c-5.5.5-11-5-10-10z"
                  stroke={C.gray} strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
            <a href="tel:+919361675317" className="contact-link">
              +91 93616 75317
            </a>
          </div>
        </div>

        {/* Decorative bottom note */}
        <p style={{
          marginTop: 64,
          fontFamily: "'DM Mono', monospace",
          fontSize: "0.72rem",
          color: C.grayMid,
          letterSpacing: "0.1em",
        }}>
          © {new Date().getFullYear()} Raagasree · Creative Developer &amp; Designer
        </p>
      </div>
    </section>
  );
}

/* ─── App ───────────────────────────────────────────────────── */
export default function App() {
  return (
    <>
      <FontLink />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Projects />
        <Contact />
      </main>
    </>
  );
}