"use client";

// ============================================================
// Hasshin AI — Landing Page
// Next.js 14+ (App Router) / React 18
// Deploy: Vercel (zero-config)
//
// Usage:
//   app/page.tsx  →  import LandingPage from "@/components/LandingPage"
//   or place this file as app/page.jsx directly.
//
// Font setup (add to app/layout.tsx):
//   import { DM_Serif_Display, Space_Mono, Noto_Serif_JP } from "next/font/google"
// ============================================================

import { useState, useEffect, useRef } from "react";

// ---------- design tokens ----------
const tokens = {
  ink: "#0f0e0c",
  paper: "#f7f4ee",
  accent: "#c8421a",
  accent2: "#1a5c3a",
  muted: "#8a8478",
  border: "#ddd9d0",
  card: "#ffffff",
};

// ---------- inline styles helper ----------
const s = (obj) => obj;

// ============================================================
// Sub-components
// ============================================================

function Nav() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);

  return (
    <nav style={s({
      position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
      display: "flex", alignItems: "center", justifyContent: "space-between",
      padding: "20px 48px",
      background: scrolled ? "rgba(247,244,238,0.92)" : "rgba(247,244,238,0.7)",
      backdropFilter: "blur(14px)",
      borderBottom: `0.5px solid ${tokens.border}`,
      transition: "background .3s",
    })}>
      <div style={s({ fontFamily: "'DM Serif Display', serif", fontSize: 22, letterSpacing: "0.02em" })}>
        Hass<span style={{ color: tokens.accent, fontStyle: "italic" }}>hin</span> AI
      </div>
      <div style={s({ display: "flex", gap: 32, alignItems: "center" })}>
        {["機能", "料金", "事例"].map((label) => (
          <a key={label} href={`#${label}`} style={s({
            fontFamily: "'Space Mono', monospace",
            fontSize: 11, letterSpacing: "0.12em", textTransform: "uppercase",
            color: tokens.muted, textDecoration: "none",
          })}>
            {label}
          </a>
        ))}
        <a href="#trial" style={s({
          fontFamily: "'Space Mono', monospace",
          fontSize: 11, letterSpacing: "0.1em", textTransform: "uppercase",
          background: tokens.ink, color: tokens.paper,
          padding: "8px 20px", borderRadius: 2, textDecoration: "none",
          transition: "background .2s",
        })}>
          無料で試す
        </a>
      </div>
    </nav>
  );
}

// ---------- floating card ----------
function FloatCard({ delay, dark, label, children }) {
  return (
    <div style={s({
      position: "absolute",
      background: dark ? tokens.ink : tokens.card,
      border: `0.5px solid ${tokens.border}`,
      borderRadius: 8,
      padding: "20px 24px",
      width: 280,
      boxShadow: "0 4px 24px rgba(0,0,0,0.06)",
      animation: `float 4s ${delay}s ease-in-out infinite`,
    })}>
      <div style={s({
        fontFamily: "'Space Mono', monospace",
        fontSize: 9, letterSpacing: "0.15em", textTransform: "uppercase",
        color: dark ? "#e8a090" : tokens.accent,
        marginBottom: 8,
      })}>
        {label}
      </div>
      <div style={s({ fontSize: 13, lineHeight: 1.7, color: dark ? "rgba(247,244,238,0.85)" : tokens.ink })}>
        {children}
      </div>
    </div>
  );
}

function HeroSection() {
  return (
    <section style={s({
      minHeight: "100vh",
      display: "grid",
      gridTemplateColumns: "1fr 1fr",
      alignItems: "center",
      padding: "120px 48px 80px",
      gap: 48,
      position: "relative",
      overflow: "hidden",
    })}>
      {/* bg accent */}
      <div style={s({
        position: "absolute", top: 0, right: 0,
        width: "55%", height: "100%",
        background: "linear-gradient(135deg, #e8e4db 0%, #ddd9ce 100%)",
        zIndex: 0,
      })} />

      {/* text */}
      <div style={s({ position: "relative", zIndex: 1 })}>
        <div style={s({
          fontFamily: "'Space Mono', monospace",
          fontSize: 10, letterSpacing: "0.2em", textTransform: "uppercase",
          color: tokens.accent, marginBottom: 24,
          display: "flex", alignItems: "center", gap: 12,
        })}>
          <span style={{ display: "inline-block", width: 32, height: 1, background: tokens.accent }} />
          AI-Powered Communication Suite
        </div>

        <h1 style={s({
          fontFamily: "'DM Serif Display', serif",
          fontSize: "clamp(42px, 5vw, 64px)",
          lineHeight: 1.1, letterSpacing: "-0.01em",
          marginBottom: 16,
        })}>
          会計事務所の<br />
          <em style={{ color: tokens.accent, fontStyle: "italic" }}>発信力</em>を、<br />
          AIが変える。
        </h1>

        <p style={s({
          fontSize: 15, lineHeight: 1.9, color: tokens.muted,
          marginBottom: 40, maxWidth: 400,
          fontFamily: "'Noto Serif JP', serif", fontWeight: 300,
        })}>
          専門知識はある。でも発信する時間がない。<br />
          Hasshin AIは、あなたの「らしさ」を学習し、<br />
          SNS・提案書・ニュースレターを自動生成します。
        </p>

        <div style={s({ display: "flex", gap: 16, alignItems: "center", flexWrap: "wrap" })}>
          <button style={s({
            background: tokens.ink, color: tokens.paper,
            padding: "14px 32px",
            fontFamily: "'Space Mono', monospace",
            fontSize: 12, letterSpacing: "0.1em", textTransform: "uppercase",
            border: "none", cursor: "pointer", borderRadius: 2,
          })}>
            14日間無料で試す
          </button>
          <button style={s({
            fontFamily: "'Space Mono', monospace",
            fontSize: 11, letterSpacing: "0.08em",
            color: tokens.muted, background: "none", border: "none", cursor: "pointer",
            display: "flex", alignItems: "center", gap: 8,
          })}>
            デモを見る →
          </button>
        </div>
      </div>

      {/* floating cards */}
      <div style={s({ position: "relative", zIndex: 1, display: "flex", justifyContent: "center", alignItems: "center" })}>
        <div style={s({ position: "relative", width: 320, height: 380 })}>
          <FloatCard delay={0} label="SNS投稿 — 生成済み">
            【速報】インボイス制度の最新改正点をわかりやすく解説します。中小企業の皆様、見逃せない変更が...
          </FloatCard>
          <div style={s({ position: "absolute", top: 90, left: 0 })}>
            <FloatCard delay={0.8} dark label="提案書 — ドラフト完成">
              節税対策コンサルティング提案書<br />株式会社〇〇 御中
            </FloatCard>
          </div>
          <div style={s({ position: "absolute", top: 220, left: 50 })}>
            <FloatCard delay={1.6} label="メルマガ — 配信準備完了">
              今月の税務トピック3選。顧問先様に届けるニュースレターが30秒で完成。
            </FloatCard>
          </div>
        </div>
      </div>
    </section>
  );
}

// ---------- trust ticker ----------
const INDUSTRIES = [
  "公認会計士事務所", "税理士事務所", "社会保険労務士事務所",
  "行政書士事務所", "中小企業", "スタートアップ", "コンサルティング会社",
];

function TrustBar() {
  const items = [...INDUSTRIES, ...INDUSTRIES]; // duplicate for seamless loop
  return (
    <div style={s({
      borderTop: `0.5px solid ${tokens.border}`,
      borderBottom: `0.5px solid ${tokens.border}`,
      padding: "20px 48px",
      display: "flex", alignItems: "center", gap: 48,
      overflow: "hidden",
    })}>
      <div style={s({
        fontFamily: "'Space Mono', monospace",
        fontSize: 9, letterSpacing: "0.15em", textTransform: "uppercase",
        color: tokens.muted, whiteSpace: "nowrap",
      })}>
        対応業種
      </div>
      <div style={s({
        display: "flex", gap: 40, alignItems: "center",
        animation: "scroll-left 20s linear infinite",
      })}>
        {items.map((name, i) => (
          <div key={i} style={s({
            fontFamily: "'Noto Serif JP', serif",
            fontSize: 13, color: tokens.muted, whiteSpace: "nowrap",
          })}>
            {name}
          </div>
        ))}
      </div>
    </div>
  );
}

// ---------- features ----------
const FEATURES = [
  {
    num: "01", tag: "SNS / Blog",
    title: "SNS・ブログ\n投稿自動生成",
    desc: "税務トピック・補助金情報を入力するだけで、X・Instagram・Noteの投稿を一括生成。専門的すぎず、素人すぎない絶妙なトーンで。",
    points: ["X / Instagram / Note に対応", "ハッシュタグ自動提案", "投稿スケジュール管理"],
  },
  {
    num: "02", tag: "Newsletter",
    title: "メルマガ・\nニュースレター",
    desc: "月次テーマを入力すれば、読者セグメント別に最適化された文面を自動生成。毎月の顧問先向け発信が30分→3分に。",
    points: ["読者セグメント別に自動調整", "配信スケジュール管理", "開封率向上の件名提案"],
  },
  {
    num: "03", tag: "Sales Docs",
    title: "営業資料・\n提案書生成",
    desc: "顧客の業種・課題・規模を入力すると、提案書の骨子と文章を自動生成。PDFエクスポートで即使える提案書に。",
    points: ["顧客情報を入力して自動生成", "PDFエクスポート対応", "過去提案の履歴管理"],
  },
  {
    num: "04", tag: "Recruit / PR",
    title: "採用・PR\nコンテンツ",
    desc: "求人票・会社紹介・代表メッセージをAIが生成。事務所の「らしさ」を学習しているから、自分の言葉のようなコンテンツに。",
    points: ["求人票・Wantedly対応", "代表メッセージ自動生成", "会社紹介資料のテキスト作成"],
  },
];

function FeaturesSection() {
  const [hovered, setHovered] = useState(null);
  return (
    <section id="機能" style={s({ padding: "100px 48px" })}>
      <div style={s({ marginBottom: 64 })}>
        <div style={s({ fontFamily: "'Space Mono', monospace", fontSize: 10, letterSpacing: "0.2em", textTransform: "uppercase", color: tokens.accent, marginBottom: 16 })}>
          Features
        </div>
        <h2 style={s({ fontFamily: "'DM Serif Display', serif", fontSize: "clamp(32px, 4vw, 48px)", lineHeight: 1.15 })}>
          4つの発信チャネルを<br />
          <em style={{ color: tokens.accent }}>一元管理</em>
        </h2>
      </div>

      <div style={s({
        display: "grid", gridTemplateColumns: "repeat(2, 1fr)",
        gap: 2, background: tokens.border, border: `0.5px solid ${tokens.border}`,
      })}>
        {FEATURES.map((f, i) => (
          <div
            key={i}
            style={s({
              background: hovered === i ? tokens.card : tokens.paper,
              padding: "48px 40px",
              cursor: "pointer",
              transition: "background .2s",
            })}
            onMouseEnter={() => setHovered(i)}
            onMouseLeave={() => setHovered(null)}
          >
            <div style={s({
              fontFamily: "'DM Serif Display', serif",
              fontSize: 64, color: hovered === i ? tokens.accent : tokens.border,
              lineHeight: 1, marginBottom: 16, transition: "color .2s",
            })}>
              {f.num}
            </div>
            <div style={s({
              fontFamily: "'Space Mono', monospace",
              fontSize: 9, letterSpacing: "0.15em", textTransform: "uppercase",
              color: tokens.accent2, display: "inline-block",
              border: `0.5px solid ${tokens.accent2}`, padding: "3px 8px",
              borderRadius: 2, marginBottom: 12,
            })}>
              {f.tag}
            </div>
            <h3 style={s({
              fontFamily: "'DM Serif Display', serif",
              fontSize: 24, marginBottom: 12, lineHeight: 1.2,
              whiteSpace: "pre-line",
            })}>
              {f.title}
            </h3>
            <p style={s({ fontSize: 13, lineHeight: 1.9, color: tokens.muted, marginBottom: 20 })}>{f.desc}</p>
            <ul style={s({ listStyle: "none" })}>
              {f.points.map((p, j) => (
                <li key={j} style={s({
                  fontSize: 12, color: tokens.muted,
                  padding: "6px 0", borderBottom: `0.5px solid ${tokens.border}`,
                  display: "flex", alignItems: "center", gap: 8,
                })}>
                  <span style={s({ width: 4, height: 4, background: tokens.accent, borderRadius: "50%", flexShrink: 0 })} />
                  {p}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}

// ---------- how it works ----------
const STEPS = [
  { num: "1", title: "事務所プロフィールを登録", desc: "得意分野・ターゲット顧客・代表の人柄・コミュニケーションスタイルを入力。これ一度だけ。" },
  { num: "2", title: "AIがあなたの「らしさ」を学習", desc: "Claude AIがプロフィールを解析し、全てのコンテンツ生成に「あなたのトーン」を自動適用します。" },
  { num: "3", title: "テーマを入力して即生成", desc: "あとはトピックを入力するだけ。SNS投稿・提案書・ニュースレターが数秒で完成。コピーして即使えます。" },
];

function HowSection() {
  return (
    <section style={s({ padding: "100px 48px", background: tokens.ink, color: tokens.paper })}>
      <div style={s({ marginBottom: 0 })}>
        <div style={s({ fontFamily: "'Space Mono', monospace", fontSize: 10, letterSpacing: "0.2em", textTransform: "uppercase", color: "#e8a090", marginBottom: 16 })}>
          How it works
        </div>
        <h2 style={s({ fontFamily: "'DM Serif Display', serif", fontSize: "clamp(32px, 4vw, 48px)", lineHeight: 1.15, color: tokens.paper })}>
          3ステップで<br />
          <em style={{ color: "#e8a090" }}>発信が変わる</em>
        </h2>
      </div>

      <div style={s({
        display: "grid", gridTemplateColumns: "repeat(3, 1fr)",
        marginTop: 64, borderTop: "0.5px solid rgba(247,244,238,0.15)",
      })}>
        {STEPS.map((step, i) => (
          <div key={i} style={s({
            padding: i === 0 ? "40px 40px 40px 0" : i === 2 ? "40px 0 40px 40px" : "40px",
            borderRight: i < 2 ? "0.5px solid rgba(247,244,238,0.15)" : "none",
          })}>
            <div style={s({ fontFamily: "'DM Serif Display', serif", fontSize: 80, color: "rgba(247,244,238,0.1)", lineHeight: 1, marginBottom: 20 })}>
              {step.num}
            </div>
            <h3 style={s({ fontFamily: "'DM Serif Display', serif", fontSize: 22, marginBottom: 12, color: tokens.paper })}>
              {step.title}
            </h3>
            <p style={s({ fontSize: 13, lineHeight: 1.9, color: "rgba(247,244,238,0.55)" })}>
              {step.desc}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

// ---------- pricing ----------
const PLANS = [
  {
    name: "Starter", price: "¥3,800", period: "/月",
    desc: "発信を始めたい個人事務所・フリーランス向け",
    features: ["SNS・ブログ生成（月30回）", "メルマガ生成（月4回）", "事務所プロフィール1件", "コンテンツ履歴30日間"],
    cta: "無料で試す", featured: false,
  },
  {
    name: "Professional", price: "¥6,800", period: "/月",
    desc: "発信を本格化したい事務所・士業向け",
    features: ["全4機能 無制限生成", "営業資料・提案書生成", "採用・PRコンテンツ", "PDFエクスポート", "コンテンツ履歴無制限"],
    cta: "14日間無料で試す", featured: true, badge: "Most Popular",
  },
  {
    name: "Team", price: "¥14,800", period: "/月",
    desc: "複数担当者で使いたい中規模事務所向け",
    features: ["Professional機能 全て", "チームメンバー5名まで", "コンテンツ承認フロー", "カスタムブランドトーン設定", "優先サポート"],
    cta: "お問い合わせ", featured: false,
  },
];

function PricingSection() {
  return (
    <section id="料金" style={s({ padding: "100px 48px" })}>
      <div style={s({ marginBottom: 64 })}>
        <div style={s({ fontFamily: "'Space Mono', monospace", fontSize: 10, letterSpacing: "0.2em", textTransform: "uppercase", color: tokens.accent, marginBottom: 16 })}>
          Pricing
        </div>
        <h2 style={s({ fontFamily: "'DM Serif Display', serif", fontSize: "clamp(32px, 4vw, 48px)", lineHeight: 1.15 })}>
          シンプルな<br /><em style={{ color: tokens.accent }}>料金体系</em>
        </h2>
      </div>

      <div style={s({
        display: "grid", gridTemplateColumns: "repeat(3, 1fr)",
        gap: 2, background: tokens.border, border: `0.5px solid ${tokens.border}`,
      })}>
        {PLANS.map((plan, i) => (
          <div key={i} style={s({
            background: plan.featured ? tokens.ink : tokens.paper,
            color: plan.featured ? tokens.paper : tokens.ink,
            padding: "40px 32px",
          })}>
            {plan.badge && (
              <div style={s({
                fontFamily: "'Space Mono', monospace",
                fontSize: 9, letterSpacing: "0.15em", textTransform: "uppercase",
                background: tokens.accent, color: "white",
                padding: "4px 10px", borderRadius: 2,
                display: "inline-block", marginBottom: 20,
              })}>
                {plan.badge}
              </div>
            )}
            <h3 style={s({ fontFamily: "'DM Serif Display', serif", fontSize: 28, marginBottom: 8 })}>
              {plan.name}
            </h3>
            <div style={s({ fontFamily: "'Space Mono', monospace", fontSize: 36, fontWeight: 700, marginBottom: 4 })}>
              {plan.price}
              <span style={s({ fontSize: 14, fontWeight: 400, color: plan.featured ? "rgba(247,244,238,0.5)" : tokens.muted })}>
                {plan.period}
              </span>
            </div>
            <p style={s({ fontSize: 12, color: plan.featured ? "rgba(247,244,238,0.55)" : tokens.muted, marginBottom: 24, lineHeight: 1.7 })}>
              {plan.desc}
            </p>
            <ul style={s({ listStyle: "none", marginBottom: 32 })}>
              {plan.features.map((f, j) => (
                <li key={j} style={s({
                  fontSize: 12, padding: "8px 0",
                  borderBottom: `0.5px solid ${plan.featured ? "rgba(247,244,238,0.1)" : tokens.border}`,
                  display: "flex", alignItems: "center", gap: 8,
                  color: plan.featured ? "rgba(247,244,238,0.7)" : tokens.muted,
                })}>
                  <span style={{ color: tokens.accent2, fontSize: 11 }}>✓</span>
                  {f}
                </li>
              ))}
            </ul>
            <button style={s({
              width: "100%", padding: 12,
              fontFamily: "'Space Mono', monospace",
              fontSize: 11, letterSpacing: "0.1em", textTransform: "uppercase",
              background: plan.featured ? tokens.accent : "none",
              border: `0.5px solid ${plan.featured ? tokens.accent : (plan.featured ? tokens.paper : tokens.ink)}`,
              color: plan.featured ? "white" : tokens.ink,
              cursor: "pointer", borderRadius: 2,
            })}>
              {plan.cta}
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}

function CtaSection() {
  return (
    <section id="trial" style={s({
      padding: "120px 48px", textAlign: "center",
      borderTop: `0.5px solid ${tokens.border}`,
      position: "relative", overflow: "hidden",
    })}>
      <div style={s({
        position: "absolute", fontFamily: "'DM Serif Display', serif",
        fontSize: 360, color: "rgba(0,0,0,0.03)",
        top: "50%", left: "50%", transform: "translate(-50%,-50%)",
        pointerEvents: "none", whiteSpace: "nowrap",
      })}>
        発信
      </div>
      <h2 style={s({ fontFamily: "'DM Serif Display', serif", fontSize: "clamp(32px, 4vw, 48px)", lineHeight: 1.15, marginBottom: 20 })}>
        今すぐ、発信を<br /><em style={{ color: tokens.accent }}>始めよう。</em>
      </h2>
      <p style={s({ fontSize: 14, color: tokens.muted, marginBottom: 40, lineHeight: 1.8 })}>
        クレジットカード不要。14日間、全機能を無料でお試しいただけます。
      </p>
      <button style={s({
        background: tokens.ink, color: tokens.paper,
        padding: "16px 40px",
        fontFamily: "'Space Mono', monospace",
        fontSize: 12, letterSpacing: "0.1em", textTransform: "uppercase",
        border: "none", cursor: "pointer", borderRadius: 2,
      })}>
        無料トライアルを始める →
      </button>
    </section>
  );
}

function Footer() {
  return (
    <footer style={s({
      padding: "40px 48px",
      borderTop: `0.5px solid ${tokens.border}`,
      display: "flex", alignItems: "center", justifyContent: "space-between",
      fontFamily: "'Space Mono', monospace",
      fontSize: 10, color: tokens.muted, letterSpacing: "0.08em",
    })}>
      <div>© 2026 Hasshin AI. All rights reserved.</div>
      <div style={s({ display: "flex", gap: 32 })}>
        {["利用規約", "プライバシーポリシー", "お問い合わせ"].map((label) => (
          <span key={label} style={{ cursor: "pointer" }}>{label}</span>
        ))}
      </div>
    </footer>
  );
}

// ============================================================
// Main export
// ============================================================
export default function LandingPage() {
  return (
    <>
      {/* Google Fonts — in production, load via next/font/google in layout.tsx */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Noto+Serif+JP:wght@300;400;700&family=DM+Serif+Display:ital@0;1&family=Space+Mono:wght@400;700&display=swap');

        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
        html { scroll-behavior: smooth; }
        body {
          background: #f7f4ee;
          color: #0f0e0c;
          font-family: 'Noto Serif JP', serif;
          font-weight: 300;
          overflow-x: hidden;
        }
        @keyframes float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-6px); }
        }
        @keyframes scroll-left {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        @keyframes fade-up {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>

      <Nav />
      <main>
        <HeroSection />
        <TrustBar />
        <FeaturesSection />
        <HowSection />
        <PricingSection />
        <CtaSection />
      </main>
      <Footer />
    </>
  );
}
