"use client"

import { useEffect, useRef, useState } from "react"
import { ShaderAnimation } from "@/components/ui/shader-animation"
import { WaveBackground } from "@/components/ui/wave-background"
import { ShaderLines } from "@/components/ui/shader-lines"

// ─── Enter key slide navigation ───────────────────────────────────────────────
const SLIDE_IDS = [
  "slide-1","slide-2","slide-3","slide-4","slide-5",
  "slide-6","slide-7","slide-8","slide-9","slide-10","slide-11",
]

function useSlideNav() {
  const currentSlide = useRef(0)
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Enter") {
        const next = Math.min(currentSlide.current + 1, SLIDE_IDS.length - 1)
        currentSlide.current = next
        document.getElementById(SLIDE_IDS[next])?.scrollIntoView({ behavior: "smooth", block: "start" })
      }
      if (e.key === "Backspace") {
        const prev = Math.max(currentSlide.current - 1, 0)
        currentSlide.current = prev
        document.getElementById(SLIDE_IDS[prev])?.scrollIntoView({ behavior: "smooth", block: "start" })
      }
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [])
}

// ─── Visibility hook ──────────────────────────────────────────────────────────
function useVisible() {
  const ref = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(false)
  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => e.isIntersecting && setVisible(true),
      { threshold: 0.25 }
    )
    if (ref.current) obs.observe(ref.current)
    return () => obs.disconnect()
  }, [])
  return { ref, visible }
}

// ─── Animated text ────────────────────────────────────────────────────────────
function AnimText({
  children,
  visible,
  className = "",
  delay = 0,
  as: Tag = "span",
  style,
}: {
  children: string
  visible: boolean
  className?: string
  delay?: number
  as?: "span" | "h2" | "p" | "h1"
  style?: React.CSSProperties
}) {
  const words = children.split(" ")
  return (
    <Tag className={className} aria-label={children} style={style}>
      {words.map((word, i) => (
        <span
          key={i}
          className="inline-block mr-[0.25em]"
          style={{
            opacity: visible ? 1 : 0,
            transform: visible ? "translateY(0) scale(1)" : "translateY(18px) scale(0.97)",
            filter: visible ? "blur(0px)" : "blur(6px)",
            transition: `opacity 0.7s ease, transform 0.7s ease, filter 0.7s ease`,
            transitionDelay: `${delay + i * 60}ms`,
          }}
        >
          {word}
        </span>
      ))}
    </Tag>
  )
}

// ─── Shared slide wrapper ─────────────────────────────────────────────────────
function Slide({ id, children, className = "" }: { id?: string; children: React.ReactNode; className?: string }) {
  return (
    <section id={id} className={`relative h-screen flex items-start md:items-center justify-center px-16 overflow-hidden ${className}`}>
      {children}
    </section>
  )
}

// ─── Eyebrow label ────────────────────────────────────────────────────────────
function Label({ children, visible, delay = 0 }: { children: string; visible: boolean; delay?: number }) {
  return (
    <p
      className="text-xs tracking-[0.35em] text-blue-400/50 uppercase mb-6 font-light"
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(10px)",
        filter: visible ? "blur(0)" : "blur(4px)",
        transition: `opacity 0.6s ease ${delay}ms, transform 0.6s ease ${delay}ms, filter 0.6s ease ${delay}ms`,
      }}
    >
      {children}
    </p>
  )
}

// ─── Body text ────────────────────────────────────────────────────────────────
function Body({ children, visible, className = "", delay = 0 }: {
  children: React.ReactNode; visible: boolean; className?: string; delay?: number
}) {
  return (
    <p
      className={`text-white/55 text-lg leading-relaxed font-light ${className}`}
      style={{
        fontFamily: "Georgia, serif",
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(12px)",
        filter: visible ? "blur(0)" : "blur(4px)",
        transition: `opacity 0.8s ease ${delay}ms, transform 0.8s ease ${delay}ms, filter 0.8s ease ${delay}ms`,
      }}
    >
      {children}
    </p>
  )
}

// ══════════════════════════════════════════════════════════════════════════════
// SLIDE 1 — Hero
// ══════════════════════════════════════════════════════════════════════════════
function SlideHero() {
  const [visible, setVisible] = useState(false)
  useEffect(() => { setTimeout(() => setVisible(true), 200) }, [])

  return (
    <section id="slide-1" className="relative w-full h-screen flex items-center justify-center overflow-hidden bg-black">
      <ShaderAnimation />
      <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black/70 pointer-events-none z-10" />
      <div className="absolute inset-0 z-20 flex flex-col items-center justify-center text-center px-8">
        <Label visible={visible} delay={100}>Sahaya · Pitch Deck · 2025</Label>
        <AnimText
          as="h1"
          visible={visible}
          delay={200}
          className="text-[clamp(4rem,14vw,10rem)] font-bold leading-none tracking-tight text-white"
          style={{ fontFamily: "Georgia, 'Times New Roman', serif" }}
        >
          Sahaya
        </AnimText>
        <p
          className="mt-6 text-[clamp(1rem,2.2vw,1.4rem)] text-blue-200/70 italic font-light"
          style={{
            fontFamily: "Georgia, serif",
            opacity: visible ? 1 : 0,
            filter: visible ? "blur(0)" : "blur(6px)",
            transform: visible ? "translateY(0)" : "translateY(12px)",
            transition: "opacity 0.8s ease 600ms, filter 0.8s ease 600ms, transform 0.8s ease 600ms",
          }}
        >
          Make every prompt count.
        </p>
        <div className="absolute bottom-10 animate-bounce flex flex-col items-center gap-2">
          <span className="text-white/25 text-xs tracking-widest uppercase">Press Enter</span>
          <svg width="14" height="20" viewBox="0 0 14 20" fill="none" className="text-white/25">
            <path d="M7 0v16M1 10l6 6 6-6" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
      </div>
    </section>
  )
}

// ══════════════════════════════════════════════════════════════════════════════
// SLIDE 2 — The Problem
// ══════════════════════════════════════════════════════════════════════════════
function SlideProblem() {
  const { ref, visible } = useVisible()
  return (
    <Slide id="slide-2">
      <div ref={ref} className="max-w-4xl w-full">
        <Label visible={visible} delay={0}>02 — The Problem</Label>
        <h2 className="text-[clamp(3rem,8vw,6rem)] font-bold leading-none tracking-tight text-white mb-8"
          style={{ fontFamily: "Georgia, 'Times New Roman', serif" }}>
          <AnimText visible={visible} delay={100}>Every prompt</AnimText><br />
          <AnimText visible={visible} delay={250} className="text-blue-400">has a price.</AnimText>
        </h2>
        <Body visible={visible} delay={450}>
          Every prompt you send burns{" "}
          <span className="text-white/80">2.9 watt-hours</span> —
          enough to light a bulb for 17 minutes. Most prompts are vague.
          Most get retried. The waste adds up invisibly, at massive scale.
        </Body>
      </div>
    </Slide>
  )
}

// ══════════════════════════════════════════════════════════════════════════════
// SLIDE 3 — The Scale
// ══════════════════════════════════════════════════════════════════════════════
function SlideScale() {
  const { ref, visible } = useVisible()
  const stats = [
    { value: "3×", label: "average retries per prompt" },
    { value: "250 MWh", label: "saved daily at 1% ChatGPT adoption" },
    { value: "380 t", label: "CO₂ saved per enterprise client, per day" },
  ]
  return (
    <Slide id="slide-3">
      <div ref={ref} className="max-w-4xl w-full">
        <Label visible={visible} delay={0}>03 — The Scale</Label>
        <h2 className="text-[clamp(3rem,8vw,6rem)] font-bold leading-none tracking-tight text-white mb-8"
          style={{ fontFamily: "Georgia, 'Times New Roman', serif" }}>
          <AnimText visible={visible} delay={100}>Small fix.</AnimText><br />
          <AnimText visible={visible} delay={250} className="text-blue-400">Massive impact.</AnimText>
        </h2>
        <div className="mt-4 grid grid-cols-1 md:grid-cols-3 gap-8">
          {stats.map((s, i) => (
            <div key={i} className="border-t border-blue-900/40 pt-6"
              style={{
                opacity: visible ? 1 : 0,
                transform: visible ? "translateY(0)" : "translateY(20px)",
                filter: visible ? "blur(0)" : "blur(4px)",
                transition: `opacity 0.7s ease ${400 + i * 120}ms, transform 0.7s ease ${400 + i * 120}ms, filter 0.7s ease ${400 + i * 120}ms`,
              }}>
              <div className="text-4xl md:text-5xl font-bold text-white mb-3" style={{ fontFamily: "Georgia, serif" }}>{s.value}</div>
              <p className="text-white/45 text-sm leading-relaxed font-light">{s.label}</p>
            </div>
          ))}
        </div>
      </div>
    </Slide>
  )
}

// ══════════════════════════════════════════════════════════════════════════════
// SLIDE 4 — The Solution
// ══════════════════════════════════════════════════════════════════════════════
function SlideSolution() {
  const { ref, visible } = useVisible()
  return (
    <Slide id="slide-4">
      <div ref={ref} className="max-w-4xl w-full">
        <Label visible={visible} delay={0}>04 — The Solution</Label>
        <h2 className="text-[clamp(3rem,8vw,6rem)] font-bold leading-none tracking-tight text-white mb-8"
          style={{ fontFamily: "Georgia, 'Times New Roman', serif" }}>
          <AnimText visible={visible} delay={100}>Better prompts.</AnimText><br />
          <AnimText visible={visible} delay={260} className="text-blue-400">First try.</AnimText>
        </h2>
        <Body visible={visible} delay={420}>
          Sahaya optimizes your AI prompts before you send them —
          reducing retries, cutting energy use, and saving you time.
          No behavior change required. It works silently in the background.
        </Body>
        <div className="mt-10 border-l-2 border-blue-600/50 pl-6"
          style={{
            opacity: visible ? 1 : 0,
            transform: visible ? "translateX(0)" : "translateX(-10px)",
            transition: "opacity 0.8s ease 650ms, transform 0.8s ease 650ms",
          }}>
          <p className="text-white/35 text-base font-light italic" style={{ fontFamily: "Georgia, serif" }}>
            "No existing tool does this. AI companies are focused on capability —
            not efficiency. That's the gap we fill."
          </p>
        </div>
      </div>
    </Slide>
  )
}

// ══════════════════════════════════════════════════════════════════════════════
// SLIDE 5 — Product (proof of concept)
// Drop-in replacement for the old SlideProduct.
// Strategy: show only the bottom portion of the screenshot (the Sahaya toolbar
// region) so it fills the frame naturally. The top of the image is clipped and
// fades into black — no awkward borders or squished full-page screenshots.
// ══════════════════════════════════════════════════════════════════════════════
function SlideProduct() {
  const { ref, visible } = useVisible()

  return (
    <section
      id="slide-5"
      className="relative h-screen flex items-center justify-center overflow-hidden bg-black"
    >
      {/* Ambient blue radial behind the card */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 80% 50% at 60% 60%, rgba(24,95,165,0.10) 0%, transparent 70%)",
        }}
      />

      <div
        ref={ref}
        className="relative z-10 w-full max-w-6xl px-16 flex flex-col md:flex-row items-center gap-16"
      >
        {/* ── Left: heading + callouts ── */}
        <div className="shrink-0 md:w-72">
          <Label visible={visible} delay={0}>05 — Product</Label>

          <h2
            className="text-[clamp(2.6rem,5vw,4.2rem)] font-bold leading-none tracking-tight text-white mb-8"
            style={{ fontFamily: "Georgia, 'Times New Roman', serif" }}
          >
            <AnimText visible={visible} delay={80}>
              Live inside
            </AnimText>
            <br />
            <AnimText visible={visible} delay={220} className="text-blue-400">
              ChatGPT.
            </AnimText>
          </h2>

          {/* Callouts */}
          <div className="space-y-6">
            {[
              {
                num: "01",
                label: "Zero friction",
                sub: "Works inside ChatGPT, Claude, and Gemini — no extra window",
              },
              {
                num: "02",
                label: "Highlights weak phrases",
                sub: "Click any underline to see a smarter replacement",
              },
              {
                num: "03",
                label: "One-click apply",
                sub: "Writes the fix directly back into the input",
              },
            ].map((c, i) => (
              <div
                key={i}
                className="flex gap-4 items-start"
                style={{
                  opacity: visible ? 1 : 0,
                  transform: visible ? "translateX(0)" : "translateX(-12px)",
                  filter: visible ? "blur(0)" : "blur(3px)",
                  transition: `opacity 0.6s ease ${600 + i * 130}ms, transform 0.6s ease ${600 + i * 130}ms, filter 0.6s ease ${600 + i * 130}ms`,
                }}
              >
                <span
                  className="text-blue-700/40 font-mono text-xs pt-0.5 shrink-0"
                  style={{ fontFamily: "'JetBrains Mono', monospace" }}
                >
                  {c.num}
                </span>
                <div>
                  <p
                    className="text-white/80 text-sm font-medium"
                    style={{ fontFamily: "Georgia, serif" }}
                  >
                    {c.label}
                  </p>
                  <p className="text-white/30 text-xs font-light leading-relaxed mt-0.5">
                    {c.sub}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ── Right: cropped screenshot in a browser shell ── */}
        <div
          className="flex-1 min-w-0"
          style={{
            opacity: visible ? 1 : 0,
            transform: visible
              ? "translateY(0) scale(1)"
              : "translateY(32px) scale(0.97)",
            filter: visible ? "blur(0)" : "blur(10px)",
            transition:
              "opacity 0.9s ease 280ms, transform 0.9s ease 280ms, filter 0.9s ease 280ms",
          }}
        >
          {/* Soft glow behind the card */}
          <div
            className="absolute pointer-events-none"
            style={{
              inset: "-40px",
              background:
                "radial-gradient(ellipse at center, rgba(55,138,221,0.10) 0%, transparent 65%)",
              filter: "blur(24px)",
              borderRadius: "24px",
            }}
          />

          <div
            className="relative rounded-xl overflow-hidden"
            style={{
              border: "0.5px solid rgba(55,138,221,0.20)",
              boxShadow:
                "0 0 0 0.5px rgba(255,255,255,0.04) inset, 0 28px 70px rgba(0,0,0,0.75)",
            }}
          >
            {/* Browser chrome bar */}
            <div
              className="flex items-center gap-3 px-4 py-2.5"
              style={{
                background: "rgba(14,14,16,0.98)",
                borderBottom: "0.5px solid rgba(255,255,255,0.06)",
              }}
            >
              {/* Traffic lights */}
              <div className="flex items-center gap-1.5">
                {["rgba(255,95,87,0.6)", "rgba(255,189,46,0.6)", "rgba(39,201,63,0.6)"].map(
                  (bg, i) => (
                    <div
                      key={i}
                      className="w-2.5 h-2.5 rounded-full"
                      style={{ background: bg }}
                    />
                  )
                )}
              </div>

              {/* URL pill */}
              <div
                className="flex-1 mx-3 rounded-md px-3 py-1 text-center"
                style={{
                  background: "rgba(255,255,255,0.05)",
                  border: "0.5px solid rgba(255,255,255,0.07)",
                }}
              >
                <span
                  className="text-white/25 text-xs"
                  style={{ fontFamily: "'JetBrains Mono', monospace" }}
                >
                  chatgpt.com
                </span>
              </div>

              {/* Sahaya extension badge */}
              <div className="flex items-center gap-1.5 pr-1">
                <div
                  className="w-1.5 h-1.5 rounded-full"
                  style={{ background: "#378ADD", boxShadow: "0 0 5px #378ADD" }}
                />
                <span
                  className="text-white/35 text-xs"
                  style={{ fontFamily: "Georgia, serif" }}
                >
                  Sahaya
                </span>
              </div>
            </div>

            {/* Screenshot — cropped to the bottom 55% so only the Sahaya
                toolbar region is visible, not the whole ChatGPT page */}
            <div
              className="relative overflow-hidden"
              style={{ height: "340px" }}
            >
              <img
                src="/proof-of-concept.png"
                alt="Sahaya toolbar injected below ChatGPT's native input"
                style={{
                  width: "100%",
                  display: "block",
                  // Shift the image up so the interesting bottom region fills the frame
                  position: "absolute",
                  bottom: 0,
                  left: 0,
                  objectFit: "cover",
                  objectPosition: "bottom",
                  height: "auto",
                  minHeight: "120%",
                }}
              />

              {/* Top fade — screenshot dissolves into black */}
              <div
                className="absolute top-0 left-0 right-0 pointer-events-none"
                style={{
                  height: "120px",
                  background:
                    "linear-gradient(to bottom, #000 0%, transparent 100%)",
                }}
              />

              {/* Bottom fade */}
              <div
                className="absolute bottom-0 left-0 right-0 pointer-events-none"
                style={{
                  height: "60px",
                  background:
                    "linear-gradient(to bottom, transparent, rgba(0,0,0,0.6))",
                }}
              />

              {/* Annotation callout over the Sahaya toolbar row */}
              <div
                className="absolute pointer-events-none"
                style={{
                  bottom: "72px",
                  right: "24px",
                  opacity: visible ? 1 : 0,
                  transition: "opacity 0.5s ease 1200ms",
                }}
              >
                <div
                  style={{
                    background: "rgba(4,44,83,0.90)",
                    border: "0.5px solid rgba(55,138,221,0.45)",
                    borderRadius: "6px",
                    padding: "4px 10px",
                    whiteSpace: "nowrap",
                  }}
                >
                  <span
                    style={{
                      color: "rgba(181,212,244,0.85)",
                      fontFamily: "'JetBrains Mono', monospace",
                      fontSize: "10px",
                      letterSpacing: "0.08em",
                    }}
                  >
                    ✦ Sahaya toolbar
                  </span>
                </div>
                {/* Arrow line pointing left */}
                <svg
                  width="40"
                  height="14"
                  viewBox="0 0 40 14"
                  className="absolute"
                  style={{ top: "50%", right: "100%", transform: "translateY(-50%)" }}
                >
                  <path
                    d="M38 7 L4 7 M4 7 L10 3 M4 7 L10 11"
                    stroke="rgba(55,138,221,0.5)"
                    strokeWidth="1"
                    strokeLinecap="round"
                    fill="none"
                  />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

// ══════════════════════════════════════════════════════════════════════════════
// SLIDE 6 — Who It's For
// ══════════════════════════════════════════════════════════════════════════════
function SlideWho() {
  const { ref, visible } = useVisible()
  const beneficiaries = [
    { who: "Everyday AI users", what: "Save time, get better answers on the first try." },
    { who: "Enterprise teams", what: "Cut API costs and carbon footprint at scale." },
  ]
  return (
    <Slide id="slide-6">
      <div ref={ref} className="max-w-4xl w-full">
        <Label visible={visible} delay={0}>06 — Who It&apos;s For</Label>
        <h2 className="text-[clamp(3rem,8vw,6rem)] font-bold leading-none tracking-tight text-white mb-10"
          style={{ fontFamily: "Georgia, 'Times New Roman', serif" }}>
          <AnimText visible={visible} delay={100}>Everyone who</AnimText><br />
          <AnimText visible={visible} delay={250} className="text-blue-400">uses AI.</AnimText>
        </h2>
        <div className="space-y-8">
          {beneficiaries.map((b, i) => (
            <div key={i} className="flex gap-8 items-start"
              style={{
                opacity: visible ? 1 : 0,
                transform: visible ? "translateY(0)" : "translateY(16px)",
                filter: visible ? "blur(0)" : "blur(3px)",
                transition: `opacity 0.7s ease ${400 + i * 130}ms, transform 0.7s ease ${400 + i * 130}ms, filter 0.7s ease ${400 + i * 130}ms`,
              }}>
              <span className="text-blue-700/40 font-mono text-xs pt-1 shrink-0 w-6">0{i + 1}</span>
              <div>
                <p className="text-white font-medium text-lg mb-1" style={{ fontFamily: "Georgia, serif" }}>{b.who}</p>
                <p className="text-white/45 text-base font-light leading-relaxed">{b.what}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </Slide>
  )
}

// ══════════════════════════════════════════════════════════════════════════════
// SLIDE 7 — Market
// ══════════════════════════════════════════════════════════════════════════════
function SlideMarket() {
  const { ref, visible } = useVisible()
  const market = [
    { label: "TAM", value: "$36B", sub: "Global AI productivity tools by 2030" },
    { label: "SAM", value: "$4.5B", sub: "North America conscious power users" },
    { label: "SOM", value: "$50M", sub: "3-year capture via B2C + enterprise API" },
  ]
  return (
    <Slide id="slide-7">
      <div ref={ref} className="max-w-4xl w-full">
        <Label visible={visible} delay={0}>07 — Market</Label>
        <h2 className="text-[clamp(3rem,8vw,6rem)] font-bold leading-none tracking-tight text-white mb-10"
          style={{ fontFamily: "Georgia, 'Times New Roman', serif" }}>
          <AnimText visible={visible} delay={100}>A $36B market</AnimText><br />
          <AnimText visible={visible} delay={260} className="text-blue-400">and growing.</AnimText>
        </h2>
        <div className="grid grid-cols-3 gap-0">
          {market.map((m, i) => (
            <div key={i} className="border-t border-blue-900/40 pt-6 pr-8"
              style={{
                opacity: visible ? 1 : 0,
                transform: visible ? "translateY(0)" : "translateY(20px)",
                filter: visible ? "blur(0)" : "blur(4px)",
                transition: `opacity 0.7s ease ${400 + i * 120}ms, transform 0.7s ease ${400 + i * 120}ms, filter 0.7s ease ${400 + i * 120}ms`,
              }}>
              <p className="text-blue-500/50 text-xs font-mono tracking-widest mb-3">{m.label}</p>
              <p className="text-4xl md:text-5xl font-bold text-white mb-2" style={{ fontFamily: "Georgia, serif" }}>{m.value}</p>
              <p className="text-white/40 text-sm font-light">{m.sub}</p>
            </div>
          ))}
        </div>
        <p className="mt-8 text-white/25 text-sm italic font-light"
          style={{ opacity: visible ? 1 : 0, transition: "opacity 0.8s ease 750ms" }}>
          800M weekly active ChatGPT users · 2.5B prompts per day
        </p>
      </div>
    </Slide>
  )
}

// ══════════════════════════════════════════════════════════════════════════════
// SLIDE 8 — Business Model
// ══════════════════════════════════════════════════════════════════════════════
function SlideModel() {
  const { ref, visible } = useVisible()
  return (
    <Slide id="slide-8">
      <div ref={ref} className="max-w-4xl w-full">
        <Label visible={visible} delay={0}>08 — Business Model</Label>
        <h2 className="text-[clamp(3rem,8vw,6rem)] font-bold leading-none tracking-tight text-white mb-10"
          style={{ fontFamily: "Georgia, 'Times New Roman', serif" }}>
          <AnimText visible={visible} delay={100}>Two streams,</AnimText><br />
          <AnimText visible={visible} delay={260} className="text-blue-400">one mission.</AnimText>
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {[
            { label: "B2C", title: "Free Chrome Extension", desc: "Zero friction. Works across ChatGPT, Claude, Gemini, and more.", rev: "Revenue via sustainability-focused ads" },
            { label: "B2B", title: "API Licensing", desc: "Enterprises integrate our optimization layer directly into their models.", rev: "3 clients @ 1B calls/mo = $12M ARR" },
          ].map((item, i) => (
            <div key={i} className="border-t border-blue-900/40 pt-6"
              style={{
                opacity: visible ? 1 : 0,
                transform: visible ? "translateY(0)" : "translateY(20px)",
                filter: visible ? "blur(0)" : "blur(4px)",
                transition: `opacity 0.7s ease ${400 + i * 150}ms, transform 0.7s ease ${400 + i * 150}ms, filter 0.7s ease ${400 + i * 150}ms`,
              }}>
              <p className="text-blue-400/60 text-xs tracking-widest uppercase mb-4">{item.label}</p>
              <p className="text-white text-2xl font-semibold mb-3" style={{ fontFamily: "Georgia, serif" }}>{item.title}</p>
              <p className="text-white/45 text-base font-light leading-relaxed mb-4">{item.desc}</p>
              <p className="text-white/30 text-sm">{item.rev}</p>
            </div>
          ))}
        </div>
      </div>
    </Slide>
  )
}

// ══════════════════════════════════════════════════════════════════════════════
// SLIDE 9 — Impact & SDGs
// ══════════════════════════════════════════════════════════════════════════════
function SlideImpact() {
  const { ref, visible } = useVisible()
  const sdgs = [
    { num: "7", title: "Affordable & Clean Energy" },
    { num: "12", title: "Responsible Consumption" },
    { num: "13", title: "Climate Action" },
  ]
  return (
    <Slide id="slide-9">
      <div ref={ref} className="max-w-4xl w-full">
        <Label visible={visible} delay={0}>09 — Impact & SDGs</Label>
        <h2 className="text-[clamp(3rem,8vw,6rem)] font-bold leading-none tracking-tight text-white mb-8"
          style={{ fontFamily: "Georgia, 'Times New Roman', serif" }}>
          <AnimText visible={visible} delay={100}>Profit and</AnimText><br />
          <AnimText visible={visible} delay={240} className="text-blue-400">purpose.</AnimText>
        </h2>
        <Body visible={visible} delay={380} className="mb-10">
          Sahaya directly advances three UN Sustainable Development Goals —
          with measurable, reportable impact at every level of scale.
        </Body>
        <div className="space-y-4">
          {sdgs.map((s, i) => (
            <div key={i} className="flex items-center gap-6 border-t border-white/[0.06] pt-4"
              style={{
                opacity: visible ? 1 : 0,
                transform: visible ? "translateX(0)" : "translateX(-12px)",
                transition: `opacity 0.7s ease ${550 + i * 120}ms, transform 0.7s ease ${550 + i * 120}ms`,
              }}>
              <span className="text-3xl font-bold text-blue-400/60 w-10 shrink-0" style={{ fontFamily: "Georgia, serif" }}>{s.num}</span>
              <p className="text-white/60 text-lg font-light">{s.title}</p>
            </div>
          ))}
        </div>
      </div>
    </Slide>
  )
}

// ══════════════════════════════════════════════════════════════════════════════
// SLIDE 10 — The Ask
// ══════════════════════════════════════════════════════════════════════════════
function SlideAsk() {
  const { ref, visible } = useVisible()
  const breakdown = [
    { label: "Cloud infrastructure", detail: "ML model deployment + MongoDB scale-up", amount: "$25K" },
    { label: "Backend eng. contract", detail: "Part-time, 6 months", amount: "$25K" },
    { label: "Freelance design", detail: "UI/UX + graphics", amount: "$15K" },
    { label: "Fees & tooling", detail: "Chrome Web Store + dev tools", amount: "$10K" },
  ]
  return (
    <Slide id="slide-10">
      <div ref={ref} className="max-w-4xl w-full">
        <Label visible={visible} delay={0}>10 — The Ask</Label>
        <div className="flex items-end justify-between mb-8">
          <h2 className="text-[clamp(2rem,5vw,3.5rem)] font-bold leading-tight tracking-tight text-white"
            style={{ fontFamily: "Georgia, 'Times New Roman', serif" }}>
            <AnimText visible={visible} delay={100}>Invest in the</AnimText><br />
            <AnimText visible={visible} delay={260} className="text-blue-400">efficient future.</AnimText>
          </h2>
          <div className="inline-flex items-baseline gap-3 border border-blue-800/40 bg-blue-950/20 rounded-2xl px-6 py-4 shrink-0"
            style={{ opacity: visible ? 1 : 0, transform: visible ? "translateY(0)" : "translateY(10px)", transition: "opacity 0.7s ease 420ms, transform 0.7s ease 420ms" }}>
            <span className="text-blue-400/50 text-base">Seeking</span>
            <span className="text-4xl font-bold text-white" style={{ fontFamily: "Georgia, serif" }}>$75K</span>
            <span className="text-blue-400/50 text-base">pre-seed</span>
          </div>
        </div>
        <div className="space-y-0">
          {breakdown.map((item, i) => (
            <div key={i} className="flex items-center justify-between border-t border-white/[0.05] py-3"
              style={{
                opacity: visible ? 1 : 0,
                transform: visible ? "translateY(0)" : "translateY(12px)",
                filter: visible ? "blur(0)" : "blur(3px)",
                transition: `opacity 0.6s ease ${550 + i * 100}ms, transform 0.6s ease ${550 + i * 100}ms, filter 0.6s ease ${550 + i * 100}ms`,
              }}>
              <div className="flex gap-6 items-baseline">
                <span className="text-white/80 text-sm font-medium w-52 shrink-0">{item.label}</span>
                <span className="text-white/30 text-sm font-light">{item.detail}</span>
              </div>
              <span className="text-blue-300/70 text-sm font-mono shrink-0">{item.amount}</span>
            </div>
          ))}
          <div className="flex items-center justify-between border-t border-blue-700/30 pt-4 mt-1"
            style={{ opacity: visible ? 1 : 0, transition: "opacity 0.6s ease 1100ms" }}>
            <span className="text-white/40 text-sm font-light italic">6 months runway · public beta</span>
            <span className="text-white font-bold text-base font-mono">$75K</span>
          </div>
        </div>
      </div>
    </Slide>
  )
}

// ══════════════════════════════════════════════════════════════════════════════
// SLIDE 11 — Close
// ══════════════════════════════════════════════════════════════════════════════
function SlideClose() {
  const [visible, setVisible] = useState(false)
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => e.isIntersecting && setVisible(true),
      { threshold: 0.25 }
    )
    if (sectionRef.current) obs.observe(sectionRef.current)
    return () => obs.disconnect()
  }, [])

  return (
    <section
      id="slide-11"
      ref={sectionRef}
      className="relative h-screen flex items-center justify-center overflow-hidden bg-black"
    >
      <div className="absolute inset-0 z-0">
        <ShaderLines />
      </div>
      <div
        className="absolute inset-0 pointer-events-none z-10"
        style={{
          background: "radial-gradient(ellipse at center, transparent 10%, rgba(0,0,0,0.55) 55%, rgba(0,0,0,0.92) 100%)",
        }}
      />
      <div
        className="absolute inset-0 pointer-events-none z-10 flex items-center justify-center"
        style={{ opacity: visible ? 1 : 0, transition: "opacity 1.2s ease 300ms" }}
      >
        <div
          style={{
            width: "500px", height: "300px", borderRadius: "50%",
            background: "radial-gradient(ellipse, rgba(80,100,255,0.18) 0%, transparent 70%)",
            filter: "blur(30px)",
          }}
        />
      </div>
      <div className="relative z-20 text-center px-8 max-w-3xl">
        <h2 className="font-bold leading-none tracking-tight mb-8" style={{ fontFamily: "Georgia, 'Times New Roman', serif" }}>
          {[
            { text: "Every prompt.", delay: 100, color: "text-white" },
            { text: "Every watt.", delay: 300, color: "text-blue-300" },
            { text: "Counts.", delay: 500, color: "text-white" },
          ].map((line, i) => (
            <span key={i} className="block">
              <AnimText
                visible={visible}
                delay={line.delay}
                className={`text-[clamp(3rem,8vw,6rem)] ${line.color}`}
                style={{
                  textShadow: visible ? "0 0 60px rgba(120,140,255,0.6), 0 0 120px rgba(80,100,255,0.3)" : "none",
                  transition: `text-shadow 1s ease ${line.delay + 400}ms`,
                } as any}
              >
                {line.text}
              </AnimText>
            </span>
          ))}
        </h2>
        <p
          className="text-white/50 text-base font-light italic mb-10"
          style={{
            fontFamily: "Georgia, serif",
            opacity: visible ? 1 : 0,
            filter: visible ? "blur(0)" : "blur(6px)",
            transition: "opacity 1s ease 800ms, filter 1s ease 800ms",
          }}
        >
          Sahaya - Because every watt has somewhere better to be.
        </p>
        <p className="text-blue-400/40 text-xs tracking-[0.3em] uppercase"
          style={{ opacity: visible ? 1 : 0, transition: "opacity 1s ease 1000ms" }}>
          Sahaya · 2025
        </p>
      </div>
    </section>
  )
}

// ══════════════════════════════════════════════════════════════════════════════
// ROOT
// ══════════════════════════════════════════════════════════════════════════════
export default function SahayaDeck() {
  useSlideNav()

  return (
    <>
      <WaveBackground />
      <main style={{ fontFamily: "Calibri, sans-serif" }}>
        <SlideHero />
        <SlideProblem />
        <SlideScale />
        <SlideSolution />
        <SlideProduct />
        <SlideWho />
        <SlideMarket />
        <SlideModel />
        <SlideImpact />
        <SlideAsk />
        <SlideClose />
      </main>
    </>
  )
}