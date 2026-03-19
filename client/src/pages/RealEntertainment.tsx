/**
 * TOW Corporate Site — REAL ENTERTAINMENT Detail Page
 */
import { useEffect } from "react";
import { Link } from "wouter";
import { ArrowRight } from "lucide-react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import RealEntertainmentSection from "@/components/RealEntertainmentSection";

function useIntersection() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -40px 0px" }
    );
    const elements = document.querySelectorAll(".fade-in-up, .stagger-children");
    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);
}

export default function RealEntertainment() {
  useIntersection();

  return (
    <div className="min-h-screen bg-white">
      <Navigation />

      {/* ============================================================
          1. PAGE HEADER
          ============================================================ */}
      <div className="pt-28 pb-10 bg-[oklch(0.12_0.005_285)]">
        <div className="max-w-[1400px] mx-auto px-5 lg:px-12">
          <p className="section-label text-white/60 mb-3">REAL ENTERTAINMENT</p>
          <h1 className="font-display text-5xl lg:text-6xl font-900 text-white">リアルエンターテインメント</h1>
        </div>
      </div>

      {/* ============================================================
          2. 導入文
          ============================================================ */}
      <section className="py-20 lg:py-28 bg-white">
        <div className="max-w-[1400px] mx-auto px-5 lg:px-12">
          <div className="fade-in-up">

            {/* リード文 */}
            <p className="font-sans-jp text-base lg:text-lg text-[oklch(0.35_0.01_285)] leading-[1.9] mb-16">
              TOWは体験領域を軸にプロモーションとリアルエンターテインメントを横断する<br />
              エクスペリエンス・パートナーへと進化します。
            </p>

            {/* 背景と目的 */}
            <div className="mb-16">
              <h2 className="font-display text-3xl lg:text-4xl font-800 text-[oklch(0.15_0.005_285)] leading-[1.4] mb-8">
                背景と目的
              </h2>
              <div className="flex flex-col lg:flex-row gap-12 lg:gap-20 items-center">
                {/* テキスト */}
                <div className="flex-1 space-y-4 font-sans-jp text-base text-[oklch(0.35_0.01_285)] leading-[1.8]">
                  <p>
                    マーケティングのデジタル化やAI活用が進む一方で<br />
                    人の感情を動かし、記憶に残る「リアル体験」の価値は高まり
                  </p>
                  <p>
                    生活者が能動的に参加して共感や熱量が広がっていくリアル体験は<br />
                    SNSなどを通じて広がっていき<br />
                    マーケティングとエンターテインメントの境界は急速に近づいています。
                  </p>
                  <p>
                    TOWグループはパーパス「新しい時代の体験を創る」 のもと<br />
                    時代や世の中の変化に応じて、柔軟に適応し最適なかたちに変えていくために<br />
                    「体験」の領域を広げてプロモーションとリアルエンターテインメントの両視点を捕えながら<br />
                    クライアントの事業成長と、生活者の価値創出・満足度向上の両立を実現します。
                  </p>
                </div>
                {/* 画像 */}
                <div className="w-full lg:w-[520px] flex-shrink-0 flex justify-center">
                  <img
                    src="/re-venn-diagram.png"
                    alt="体験デザイン：プロモーション領域とリアルエンタメ領域の関係図"
                    className="w-full max-w-[480px] h-auto object-contain"
                  />
                </div>
              </div>
            </div>

            {/* リアルエンターテインメントとは（補足文） */}
            <div className="relative overflow-hidden rounded-2xl" style={{background: "linear-gradient(135deg, #ede9f8 0%, #e8e0f5 50%, #ece6fa 100%)"}}>
              {/* 装飾円 */}
              <div className="absolute -top-16 -right-16 w-64 h-64 rounded-full opacity-30" style={{background: "radial-gradient(circle, #c4b0f0, transparent)"}} />
              <div className="absolute -bottom-20 -left-10 w-80 h-80 rounded-full opacity-20" style={{background: "radial-gradient(circle, #b8a0e8, transparent)"}} />

              <div className="relative z-10 p-8 lg:p-12">
                <h3 className="font-display text-2xl lg:text-3xl font-800 mb-5" style={{color: "#2d1a5e"}}>
                  リアルエンターテインメントとは
                </h3>
                <p className="font-sans-jp text-base leading-[1.9] mb-10 max-w-[680px]" style={{color: "#4a3575"}}>
                  エンターテインメントの力によって人を惹きつけ、生活者が自ら時間や対価を使って参加するリアルな体験です。<br />
                  その場で生まれる共感・感動・ワクワクが人から人へ広がり、熱量のある体験として社会に拡張していきます。
                </p>

                {/* 2カード */}
                <div className="grid md:grid-cols-2 gap-5">
                  {/* プロモーション型 */}
                  <div className="rounded-xl p-6 border hover:opacity-90 transition-opacity" style={{background: "rgba(255,255,255,0.7)", borderColor: "#d4c4f0"}}>
                    <div className="flex items-center gap-3 mb-4">
                      <span className="flex-shrink-0 w-9 h-9 rounded-full flex items-center justify-center text-base" style={{background: "linear-gradient(135deg, #e85d8a, #c0392b)"}}>
                        🎉
                      </span>
                      <h4 className="font-display text-sm font-700 leading-snug" style={{color: "#2d1a5e"}}>
                        プロモーション型リアルエンタメ
                      </h4>
                    </div>
                    <p className="font-sans-jp text-sm leading-[1.8]" style={{color: "#4a3575"}}>
                      マーケティングとエンターテインメントを掛け合わせ、ブランドや商品への理解・共感を生み出す体験型プロモーション。
                    </p>
                  </div>
                  {/* 事業・興行型 */}
                  <div className="rounded-xl p-6 border hover:opacity-90 transition-opacity" style={{background: "rgba(255,255,255,0.7)", borderColor: "#d4c4f0"}}>
                    <div className="flex items-center gap-3 mb-4">
                      <span className="flex-shrink-0 w-9 h-9 rounded-full flex items-center justify-center text-base" style={{background: "linear-gradient(135deg, #7b5ea7, #4a3580)"}}>
                        🎫
                      </span>
                      <h4 className="font-display text-sm font-700 leading-snug" style={{color: "#2d1a5e"}}>
                        事業・興行型リアルエンタメ
                      </h4>
                    </div>
                    <p className="font-sans-jp text-sm leading-[1.8]" style={{color: "#4a3575"}}>
                      チケット販売や物販などを通じて、イベント自体が収益を生み出し、事業成長に直接貢献するエンターテイメント事業。
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* PROMOTIONリンクボタン */}
            <div className="mt-10 fade-in-up">
              <Link href="/promotion">
                <span className="inline-flex items-center gap-3 font-sans-jp text-sm font-600 px-10 py-4 border border-[oklch(0.20_0.005_285)] text-[oklch(0.15_0.005_285)] hover:bg-[oklch(0.15_0.005_285)] hover:text-white transition-all" style={{minWidth: "280px", justifyContent: "center"}}>
                  PROMOTIONの詳細を見る　→
                </span>
              </Link>
            </div>

          </div>
        </div>
      </section>

      {/* ============================================================
          2. 5つの注力領域
          ============================================================ */}
      <section className="py-20 lg:py-28 bg-[oklch(0.97_0.002_285)]">
        <div className="max-w-[1400px] mx-auto px-5 lg:px-12">
          <div className="mb-10 lg:mb-14 fade-in-up">
            <p className="section-label mb-2">FOCUS AREAS</p>
            <h2 className="font-display text-3xl lg:text-4xl font-800 text-[oklch(0.15_0.005_285)]">
              5つの注力領域
            </h2>
          </div>
          <RealEntertainmentSection />
        </div>
      </section>

      {/* ============================================================
          TOWの強み
          ============================================================ */}
      <section className="py-20 lg:py-28 bg-[oklch(0.97_0.002_285)]">
        <div className="max-w-[1400px] mx-auto px-5 lg:px-12">
          <div className="mb-12 lg:mb-16 fade-in-up">
            <h2 className="font-display text-2xl lg:text-3xl font-800 text-[oklch(0.15_0.005_285)]">
              リアル体験におけるTOWの強み
            </h2>
          </div>
          <div className="fade-in-up">
            <div className="flex flex-col gap-6 max-w-[60rem] mx-auto">
            {/* 強み① */}
            <div className="bg-white rounded-2xl p-8 border border-[oklch(0.90_0.005_285)] hover:shadow-lg transition-all hover:-translate-y-0.5">
              <div className="flex gap-6 items-start">
                <div className="flex-shrink-0 w-16 h-16 rounded-2xl flex items-center justify-center" style={{background: "linear-gradient(135deg, #ede9fe, #ddd6fe)"}}>
                  <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <circle cx="16" cy="10" r="5" stroke="#7c3aed" strokeWidth="2" fill="none"/>
                    <path d="M6 26c0-5.523 4.477-10 10-10s10 4.477 10 10" stroke="#7c3aed" strokeWidth="2" strokeLinecap="round" fill="none"/>
                    <path d="M22 8l2 2 4-4" stroke="#7c3aed" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>
                <div className="flex-1">
                  <div className="mb-3">
                    <h3 className="font-display text-xl lg:text-2xl font-700 text-[oklch(0.15_0.005_285)]">リアル体験における豊富な経験</h3>
                  </div>
                  <p className="font-sans-jp text-sm text-[oklch(0.40_0.01_285)] leading-[1.9]">
                    年間1000件のリアル体験や統合プロモーションに携わり、<br />
                    多種多様なアウトプットのプランニング＆プロデュースが可能。
                  </p>
                </div>
              </div>
            </div>
            {/* 強み② */}
            <div className="bg-white rounded-2xl p-8 border border-[oklch(0.90_0.005_285)] hover:shadow-lg transition-all hover:-translate-y-0.5">
              <div className="flex gap-6 items-start">
                <div className="flex-shrink-0 w-16 h-16 rounded-2xl flex items-center justify-center" style={{background: "linear-gradient(135deg, #ede9fe, #ddd6fe)"}}>
                  <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <circle cx="8" cy="16" r="4" stroke="#7c3aed" strokeWidth="2" fill="none"/>
                    <circle cx="24" cy="8" r="4" stroke="#7c3aed" strokeWidth="2" fill="none"/>
                    <circle cx="24" cy="24" r="4" stroke="#7c3aed" strokeWidth="2" fill="none"/>
                    <line x1="12" y1="14" x2="20" y2="10" stroke="#7c3aed" strokeWidth="2" strokeLinecap="round"/>
                    <line x1="12" y1="18" x2="20" y2="22" stroke="#7c3aed" strokeWidth="2" strokeLinecap="round"/>
                  </svg>
                </div>
                <div className="flex-1">
                  <div className="mb-3">
                    <h3 className="font-display text-xl lg:text-2xl font-700 text-[oklch(0.15_0.005_285)]">幅広い領域・手法のネットワークを保有</h3>
                  </div>
                  <p className="font-sans-jp text-sm text-[oklch(0.40_0.01_285)] leading-[1.9]">
                    アプリ制作・AIを活用した最新のインタラクティブ装置の制作など<br />
                    高度な技術を必要とする分野も対応可能
                  </p>
                </div>
              </div>
            </div>
            {/* 強み③ */}
            <div className="bg-white rounded-2xl p-8 border border-[oklch(0.90_0.005_285)] hover:shadow-lg transition-all hover:-translate-y-0.5">
              <div className="flex gap-6 items-start">
                <div className="flex-shrink-0 w-16 h-16 rounded-2xl flex items-center justify-center" style={{background: "linear-gradient(135deg, #ede9fe, #ddd6fe)"}}>
                  <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M16 4L4 12v16h8v-8h8v8h8V12L16 4z" stroke="#7c3aed" strokeWidth="2" strokeLinejoin="round" fill="none"/>
                    <path d="M12 20c0-2.21 1.79-4 4-4s4 1.79 4 4" stroke="#7c3aed" strokeWidth="2" strokeLinecap="round" fill="none"/>
                    <circle cx="16" cy="14" r="1.5" fill="#7c3aed"/>
                  </svg>
                </div>
                <div className="flex-1">
                  <div className="mb-3">
                    <h3 className="font-display text-xl lg:text-2xl font-700 text-[oklch(0.15_0.005_285)]">「なぜ人が動くか」から逆算した体験設計</h3>
                  </div>
                  <p className="font-sans-jp text-sm text-[oklch(0.40_0.01_285)] leading-[1.9]">
                    生活者の体験を起点に、デジタル・SNS・PRまで横断して設計
                  </p>
                </div>
              </div>
            </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================
          3.5 WORKS（強みセクション直下）
          ============================================================ */}
      <section className="py-20 lg:py-28" style={{background: "#f9f9fb"}}>
        <div className="max-w-[1400px] mx-auto px-5 lg:px-12">
          <div className="mb-14 lg:mb-20 fade-in-up">
            <h2 className="font-display text-3xl lg:text-4xl font-800 text-[oklch(0.15_0.005_285)]">
              WORKS
            </h2>
          </div>
          <div className="space-y-16">
            {/* WORKSアイテム 1: IPコンテンツ */}
            <div className="flex flex-col lg:flex-row gap-8 lg:gap-12 items-start fade-in-up">
              <div className="relative w-full lg:w-[45%] flex-shrink-0 rounded-2xl overflow-hidden aspect-[4/3]">
                <img src="/works-ip-content.png" alt="IPコンテンツイベント" className="w-full h-full object-cover" />
                <span className="absolute top-3 left-3 font-sans-jp font-600 px-4 py-2 rounded-full" style={{background: "rgba(0,0,0,0.6)", color: "white", backdropFilter: "blur(4px)", fontSize: "1.3125rem"}}>IPコンテンツ</span>
              </div>
              <div className="flex-1 pt-2">
                <h3 className="font-display text-xl lg:text-2xl font-700 text-[oklch(0.15_0.005_285)] mb-4">ポケモンジャパンチャンピオンシップ2024</h3>
                <p className="font-sans-jp text-sm leading-[1.9] text-[oklch(0.30_0.01_285)] mb-6">説明文を入力してください。</p>
                <a href="#" className="inline-flex items-center gap-2 font-sans-jp text-sm font-600 px-5 py-2.5 rounded-full transition-all hover:opacity-80" style={{background: "#111", color: "white"}}>詳しく見る →</a>
              </div>
            </div>
            {/* WORKSアイテム 2: 音楽 */}
            <div className="flex flex-col lg:flex-row gap-8 lg:gap-12 items-start fade-in-up">
              <div className="relative w-full lg:w-[45%] flex-shrink-0 rounded-2xl overflow-hidden aspect-[4/3]">
                <img src="/works-music.png" alt="音楽イベント" className="w-full h-full object-cover" />
                <span className="absolute top-3 left-3 font-sans-jp font-600 px-4 py-2 rounded-full" style={{background: "rgba(0,0,0,0.6)", color: "white", backdropFilter: "blur(4px)", fontSize: "1.3125rem"}}>音楽</span>
              </div>
              <div className="flex-1 pt-2">
                <h3 className="font-display text-xl lg:text-2xl font-700 text-[oklch(0.15_0.005_285)] mb-4">adidas Originals「 THE ORIGNAL LIVE TOUR TOKYO 2025」</h3>
                <p className="font-sans-jp text-sm leading-[1.9] text-[oklch(0.30_0.01_285)] mb-6">説明文を入力してください。</p>
                <a href="#" className="inline-flex items-center gap-2 font-sans-jp text-sm font-600 px-5 py-2.5 rounded-full transition-all hover:opacity-80" style={{background: "#111", color: "white"}}>詳しく見る →</a>
              </div>
            </div>
            {/* WORKSアイテム 3: スポーツ */}
            <div className="flex flex-col lg:flex-row gap-8 lg:gap-12 items-start fade-in-up">
              <div className="relative w-full lg:w-[45%] flex-shrink-0 rounded-2xl overflow-hidden aspect-[4/3]">
                <img src="/works-sports.png" alt="スポーツイベント" className="w-full h-full object-cover" />
                <span className="absolute top-3 left-3 font-sans-jp font-600 px-4 py-2 rounded-full" style={{background: "rgba(0,0,0,0.6)", color: "white", backdropFilter: "blur(4px)", fontSize: "1.3125rem"}}>スポーツ</span>
              </div>
              <div className="flex-1 pt-2">
                <h3 className="font-display text-xl lg:text-2xl font-700 text-[oklch(0.15_0.005_285)] mb-4">BALLPARK FANTASIA supported by Billboard Live YOKOHAMA</h3>
                <p className="font-sans-jp text-sm leading-[1.9] text-[oklch(0.30_0.01_285)] mb-6">説明文を入力してください。</p>
                <a href="#" className="inline-flex items-center gap-2 font-sans-jp text-sm font-600 px-5 py-2.5 rounded-full transition-all hover:opacity-80" style={{background: "#111", color: "white"}}>詳しく見る →</a>
              </div>
            </div>
            {/* WORKSアイテム 4: 食 */}
            <div className="flex flex-col lg:flex-row gap-8 lg:gap-12 items-start fade-in-up">
              <div className="relative w-full lg:w-[45%] flex-shrink-0 rounded-2xl overflow-hidden aspect-[4/3]">
                <img src="/food-festival-2025.png" alt="食イベント" className="w-full h-full object-cover" />
                <span className="absolute top-3 left-3 font-sans-jp font-600 px-4 py-2 rounded-full" style={{background: "rgba(0,0,0,0.6)", color: "white", backdropFilter: "blur(4px)", fontSize: "1.3125rem"}}>食</span>
              </div>
              <div className="flex-1 pt-2">
                <h3 className="font-display text-xl lg:text-2xl font-700 text-[oklch(0.15_0.005_285)] mb-4">食のエンターテインメント</h3>
                <p className="font-sans-jp text-sm leading-[1.9] text-[oklch(0.30_0.01_285)] mb-6">説明文を入力してください。</p>
                <a href="#" className="inline-flex items-center gap-2 font-sans-jp text-sm font-600 px-5 py-2.5 rounded-full transition-all hover:opacity-80" style={{background: "#111", color: "white"}}>詳しく見る →</a>
              </div>
            </div>
            {/* WORKSアイテム 5: 都市・商業施設 */}
            <div className="flex flex-col lg:flex-row gap-8 lg:gap-12 items-start fade-in-up">
              <div className="relative w-full lg:w-[45%] flex-shrink-0 rounded-2xl overflow-hidden aspect-[4/3]">
                <img src="/works-urban.png" alt="都市・商業施設イベント" className="w-full h-full object-cover" />
                <span className="absolute top-3 left-3 font-sans-jp font-600 px-4 py-2 rounded-full" style={{background: "rgba(0,0,0,0.6)", color: "white", backdropFilter: "blur(4px)", fontSize: "1.3125rem"}}>都市・商業施設</span>
              </div>
              <div className="flex-1 pt-2">
                <h3 className="font-display text-xl lg:text-2xl font-700 text-[oklch(0.15_0.005_285)] mb-4">BLUE FRONT SHIBAURA「OPENING EVENT」</h3>
                <p className="font-sans-jp text-sm leading-[1.9] text-[oklch(0.30_0.01_285)] mb-6">説明文を入力してください。</p>
                <a href="#" className="inline-flex items-center gap-2 font-sans-jp text-sm font-600 px-5 py-2.5 rounded-full transition-all hover:opacity-80" style={{background: "#111", color: "white"}}>詳しく見る →</a>
              </div>
            </div>
          </div>
          {/* WORKSをすべて見るボタン */}
          <div className="mt-16 flex justify-center fade-in-up">
            <a
              href="#"
              className="inline-flex items-center gap-3 font-sans-jp text-sm font-600 px-10 py-4 border border-[oklch(0.20_0.005_285)] text-[oklch(0.15_0.005_285)] hover:bg-[oklch(0.15_0.005_285)] hover:text-white transition-all"
              style={{minWidth: "280px", justifyContent: "center"}}
            >
              WORKSをすべて見る　→
            </a>
          </div>
        </div>
      </section>

      {/* ============================================================
          4. リアルエンタメ領域に向けた体制
          ============================================================ */}
      <section className="py-20 lg:py-28" style={{background: "oklch(0.97 0.003 285)"}}>
        <div className="max-w-[1400px] mx-auto px-5 lg:px-12">
          <div className="mb-14 lg:mb-20 fade-in-up">
            <p className="section-label mb-2" style={{color: "#7c3aed"}}>STRUCTURE</p>
            <h2 className="font-display text-3xl lg:text-4xl font-800 text-[oklch(0.15_0.005_285)]">
              リアルエンタメ領域に向けた体制
            </h2>
          </div>

          {/* DeNA業務提携 */}
          <div className="mb-12 lg:mb-16 fade-in-up overflow-hidden rounded-3xl" style={{background: "#fff", boxShadow: "0 4px 40px rgba(124,58,237,0.08), 0 1px 4px rgba(0,0,0,0.04)"}}>
            {/* ヘッダー帯 */}
            <div className="px-8 lg:px-12 py-7 flex items-center gap-8" style={{background: "linear-gradient(135deg, oklch(0.18 0.01 285), oklch(0.25 0.02 285))"}}>
              <div className="flex-shrink-0 bg-white rounded-xl px-4 py-3 flex items-center justify-center" style={{minWidth: "160px"}}>
                <img src="/tow-dena-logo.png" alt="TOW × DeNA" className="h-14 object-contain" />
              </div>
              <div>
                <h3 className="font-display text-xl lg:text-2xl font-700 text-white leading-[1.3] mb-1">
                  DeNA社との業務提携
                </h3>
                <p className="font-display text-base lg:text-lg font-600 leading-[1.4]" style={{color: "rgba(255,255,255,0.75)"}}>
                  IPコンテンツ・スポーツのリアルエンターテインメント領域強化
                </p>
              </div>
            </div>

            {/* ボディ */}
            <div className="px-8 lg:px-12 py-10">
              {/* 概要テキスト */}
              <div className="mb-10 pb-10" style={{borderBottom: "1px solid oklch(0.92 0.005 285)"}}>
                <p className="font-sans-jp text-sm leading-[1.9] text-[oklch(0.25_0.01_285)] mb-3">
                  2026年4月1日、DeNA社内にREACT（Real Entertainment ACTivation）を<br />
                  DeNA社とTOW２社の協力体制のもと新設・運営。
                </p>
                <p className="font-sans-jp text-sm leading-[1.9] text-[oklch(0.40_0.01_285)]">
                  DeNAが持つIPコンテンツ・スポーツのアセットとTOWのイベント・プロモーション制作力を掛け合わせることで、生活者に新たなリアル体験を届けていきます。
                </p>
              </div>

              {/* DeNAとは */}
              <div className="mb-8">
                <div className="flex items-center gap-2 mb-4">
                  <span className="w-1 h-5 rounded-full" style={{background: "linear-gradient(180deg, #7c3aed, #a78bfa)"}}></span>
                  <p className="font-sans-jp text-xs font-700 tracking-widest" style={{color: "#7c3aed"}}>DeNAとは</p>
                </div>
                <div className="rounded-2xl p-7" style={{background: "oklch(0.97 0.005 285)", border: "1px solid oklch(0.90 0.01 285)"}}>
                  <p className="font-sans-jp text-sm leading-[1.9] text-[oklch(0.30_0.01_285)] mb-3">
                    インターネット領域で弹った技術力とデータ活用を基盤に、スポーツチームやスタジアム・アリーナなどのリアルアセットを一体的に運営し、ファン体験の高度化と賁わい創出を推進している企業です。
                  </p>
                  <p className="font-sans-jp text-sm leading-[1.9] text-[oklch(0.30_0.01_285)] mb-3">
                    また、ゲーム・アニメなどの有力IPを活用したエンターテインメント領域においても豊富な実績を有し、リアルとデジタルを横断した体験価値の創出を実現しています。
                  </p>
                  <p className="font-sans-jp text-sm leading-[1.9] text-[oklch(0.30_0.01_285)]">
                    これらの取り組みを通じて役われた、AIをはじめとするデジタルテクノロジーの実装力と事業開発力を強みとしています。
                  </p>
                </div>
              </div>

              {/* 提供するソリューション */}
              <div className="mb-10">
                <div className="flex items-center gap-2 mb-4">
                  <span className="w-1 h-5 rounded-full" style={{background: "linear-gradient(180deg, #7c3aed, #a78bfa)"}}></span>
                  <p className="font-sans-jp text-xs font-700 tracking-widest" style={{color: "#7c3aed"}}>提供するソリューション</p>
                </div>
                <div className="space-y-3">
                  {[
                    {title: "イベントのトータルプロデュース", desc: "ゲーム・アニメ・スポーツ等のIPコンテンツを活用したイベントの企画から運営・分析までワンストップでサポート", num: "01"},
                    {title: "イベント収益最大化サービス", desc: "MD・チケッティング・協賛営業等、イベント収益を最大化するサービスにより、事業成長を支援", num: "02"},
                    {title: "AI・テクノロジーによる体験価値向上ソリューション", desc: "AI技術やソフトウェア開発力を活かした、イベントの体験価値を高めるデジタルソリューションの開発・提供", num: "03"},
                  ].map((item) => (
                    <div key={item.num} className="flex gap-4 rounded-xl p-5" style={{background: "oklch(0.97 0.005 285)", border: "1px solid oklch(0.90 0.01 285)"}}>
                      <span className="flex-shrink-0 font-display text-xs font-800 mt-0.5" style={{color: "#a78bfa"}}>{item.num}</span>
                      <div>
                        <p className="font-sans-jp text-sm font-700 text-[oklch(0.15_0.005_285)] mb-1">{item.title}</p>
                        <p className="font-sans-jp text-xs leading-[1.8] text-[oklch(0.45_0.01_285)]">{item.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* ボタン */}
              <div>
                <a href="https://dena.com" target="_blank" rel="noopener noreferrer">
                  <span className="inline-flex items-center gap-3 font-sans-jp text-sm font-600 px-10 py-4 border border-[oklch(0.20_0.005_285)] text-[oklch(0.15_0.005_285)] hover:bg-[oklch(0.15_0.005_285)] hover:text-white transition-all" style={{minWidth: "280px", justifyContent: "center"}}>
                    REACT公式サイト　→
                  </span>
                </a>
              </div>
            </div>
          </div>

          {/* ブルースモービル連結子会社化 */}
          <div className="fade-in-up overflow-hidden rounded-3xl" style={{background: "#fff", boxShadow: "0 4px 40px rgba(124,58,237,0.08), 0 1px 4px rgba(0,0,0,0.04)"}}>
            {/* ヘッダー帯 */}
            <div className="px-8 lg:px-12 py-7 flex items-center gap-8" style={{background: "linear-gradient(135deg, oklch(0.18 0.01 285), oklch(0.25 0.02 285))"}}>
              <div className="flex-shrink-0 bg-white rounded-xl px-4 py-3 flex items-center justify-center" style={{minWidth: "160px"}}>
                <img src="/blues-mobile-logo.png" alt="BLUES MOBILE" className="h-14 object-contain" />
              </div>
              <div>
                <h3 className="font-display text-xl lg:text-2xl font-700 text-white leading-[1.3] mb-1">
                  ブルースモービル連結子会社化
                </h3>
                <p className="font-display text-base lg:text-lg font-600 leading-[1.4]" style={{color: "rgba(255,255,255,0.75)"}}>
                  「食」をテーマとしたリアルエンターテインメント領域強化
                </p>
              </div>
            </div>

            {/* ボディ */}
            <div className="px-8 lg:px-12 py-10">
              {/* ブルースモービルノウハウ */}
              <div className="mb-8">
                <div className="flex items-center gap-2 mb-4">
                  <span className="w-1 h-5 rounded-full" style={{background: "linear-gradient(180deg, #7c3aed, #a78bfa)"}}></span>
                  <p className="font-sans-jp text-xs font-700 tracking-widest" style={{color: "#7c3aed"}}>ブルースモービルとは</p>
                </div>
                <div className="rounded-2xl p-7" style={{background: "oklch(0.97 0.005 285)", border: "1px solid oklch(0.90 0.01 285)"}}>
                  <p className="font-sans-jp text-sm leading-[1.9] text-[oklch(0.30_0.01_285)] mb-5">
                    ブルースモービルは、日本最大級のラーメンイベント「大つけ麵博」をはじめ、ラーメン、餅子、カレーなどをテーマとしたフードフェスの主催・運営を 10 年以上にわたり手掴けてきた、「食」分野に特化したイベント主催会社です。全国規模でのイベント運営実績と、主催興行ならではの集客・運営ノウハウを有し、食を起点とした生活者参加型の体験価値創出に強みを持っています。
                  </p>
                  <ul className="font-sans-jp text-sm leading-[1.9] text-[oklch(0.40_0.01_285)] space-y-2 list-none">
                    <li className="flex items-start gap-2"><span style={{color: "#7c3aed"}}>—</span>全国で年間30件以上のフードフェス主催・興行における豊富な実績とノウハウ</li>
                    <li className="flex items-start gap-2"><span style={{color: "#7c3aed"}}>—</span>全国規模でのイベント運営を可能とする企画・制作・運営体制</li>
                    <li className="flex items-start gap-2"><span style={{color: "#7c3aed"}}>—</span>食を起点としたリアルエンタメ領域のネットワーク力・実装力</li>
                  </ul>
                </div>
              </div>

              {/* TOW × ブルースモービルの領域 */}
              <div className="mb-8">
                <div className="flex items-center gap-2 mb-4">
                  <span className="w-1 h-5 rounded-full" style={{background: "linear-gradient(180deg, #7c3aed, #a78bfa)"}}></span>
                  <p className="font-sans-jp text-xs font-700 tracking-widest" style={{color: "#7c3aed"}}>TOW × ブルースモービルの領域</p>
                </div>
                <div className="rounded-2xl p-7" style={{background: "oklch(0.97 0.005 285)", border: "1px solid oklch(0.90 0.01 285)"}}>
                  <div className="flex flex-wrap gap-2">
                    {["飲食収益", "協賛収益", "物販収益", "リーシング・出展交渉", "集客", "制作・運営", "会場交渉", "全国展開"].map((tag) => (
                      <span key={tag} className="inline-flex items-center px-4 py-2 rounded-full font-sans-jp text-sm font-600" style={{background: "#fff", border: "1px solid oklch(0.90 0.01 285)", color: "#7c3aed"}}>
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* 提供するソリューション */}
              <div className="mb-10">
                <div className="flex items-center gap-2 mb-4">
                  <span className="w-1 h-5 rounded-full" style={{background: "linear-gradient(180deg, #7c3aed, #a78bfa)"}}></span>
                  <p className="font-sans-jp text-xs font-700 tracking-widest" style={{color: "#7c3aed"}}>提供するソリューション</p>
                </div>
                <div className="space-y-3">
                  {[
                    {num: "01", text: "ブルースモービルが主催する既存のフードフェスをTOWグループの体験デザイン力、プロモーション設計力によって、集客力・体験価値・収益を向上させて、主催イベント事業を拡大"},
                    {num: "02", text: "フードフェスを活用したマーケティング価値の向上"},
                    {num: "03", text: "両社の強みを掛け合わせ、当社グループ主催共催による新たな興行型イベントの創出"},
                  ].map((item) => (
                    <div key={item.num} className="flex gap-4 rounded-xl p-5" style={{background: "oklch(0.97 0.005 285)", border: "1px solid oklch(0.90 0.01 285)"}}>
                      <span className="flex-shrink-0 font-display text-xs font-800 mt-0.5" style={{color: "#a78bfa"}}>{item.num}</span>
                      <p className="font-sans-jp text-sm leading-[1.9] text-[oklch(0.25_0.01_285)]">{item.text}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* ブルースモービルボタン */}
              <div>
                <a href="https://blues-mobile.co.jp" target="_blank" rel="noopener noreferrer">
                  <span className="inline-flex items-center gap-3 font-sans-jp text-sm font-600 px-10 py-4 border border-[oklch(0.20_0.005_285)] text-[oklch(0.15_0.005_285)] hover:bg-[oklch(0.15_0.005_285)] hover:text-white transition-all" style={{minWidth: "280px", justifyContent: "center"}}>
                    ブルースモービル →
                  </span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>



      {/* CTAセクション */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-6 lg:px-8 text-center">
          <a href="/contact">
            <span className="inline-flex items-center gap-3 font-sans-jp text-sm font-700 px-16 py-5 text-white transition-all hover:opacity-90" style={{background: "#e11d48", minWidth: "320px", justifyContent: "center"}}>
              お仕事のご依頼はこちら
            </span>
          </a>
        </div>
      </section>

      <Footer />
    </div>
  );
}
