/**
 * TOW Corporate Site — TOP Page
 * Design: Editorial Motion
 * Sections: Hero → Strategy → Works → Solution → Magazine → News → IR/Careers → Footer
 */
import { useEffect, useRef, useState } from "react";
import { Link } from "wouter";
import { ArrowRight, ChevronRight, Play, TrendingUp, Users, Globe, Zap } from "lucide-react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import WorksCarousel from "@/components/WorksCarousel";
import SolutionSection from "@/components/SolutionSection";
import GroupStructure from "@/components/GroupStructure";
import ClientLogoMarquee from "@/components/ClientLogoMarquee";

// Image CDN URLs
const HERO_IMG = "https://d2xsxph8kpxj0f.cloudfront.net/310519663415999735/nLjQoY9GBsRvWhzkEyrdEA/hero-fv-new_d66572ce.png";
const WORKS_EVENT1 = "/tokyo-future-tour-2035.png";
const WORKS_EVENT2 = "/dialogue-theater.png";
const WORKS_DIGITAL = "https://d2xsxph8kpxj0f.cloudfront.net/310519663415999735/nLjQoY9GBsRvWhzkEyrdEA/works-digital_483d8122.jpg";
const CAREERS_BG = "https://d2xsxph8kpxj0f.cloudfront.net/310519663415999735/nLjQoY9GBsRvWhzkEyrdEA/careers-bg_1362fa05.jpg";

const worksData = [
  {
    id: 1,
    title: "Tokyo Future Tour 2035",
    client: "一般社団法人 日本自動車工業会",
    category: "BrandExperience",
    tags: ["#演出", "#リアルデジタル", "#BrandExperience"],
    img: WORKS_EVENT1,
    credit: "TOW × T2",
    year: "2024",
  },
  {
    id: 2,
    title: "大阪・関西万博 シグネチャーパビリオン",
    client: "公益社団法人 2025年日本国際博覧会協会",
    category: "LiveEvent",
    tags: ["#LiveEvent", "#演出", "#都市体験"],
    img: WORKS_EVENT2,
    credit: "TOW",
    year: "2025",
  },
  {
    id: 3,
    title: "Immersive Digital Art Experience",
    client: "大手エンタメ企業（仮）",
    category: "DigitalIntegration",
    tags: ["#リアルデジタル", "#DigitalIntegration", "#IP"],
    img: WORKS_DIGITAL,
    credit: "TOW × Qetic",
    year: "2024",
  },
  {
    id: 4,
    title: "コクヨ120周年リブランディング発表会",
    client: "コクヨ株式会社",
    category: "プランニング",
    tags: ["#プランニング", "#BrandExperience"],
    img: "/kokuyo-rebranding.png",
    credit: "TOW",
    year: "2024",
  },
  {
    id: 5,
    title: "JR東日本 TOHOKU Relax 桜施策",
    client: "東日本旅客鉄道株式会社",
    category: "プロモーション",
    tags: ["#プランニング", "#都市体験"],
    img: "/tohoku-relax.png",
    credit: "TOW × MOTTO",
    year: "2024",
  },
  {
    id: 6,
    title: "matsukiyo Beauty School",
    client: "マツモトキヨシ",
    category: "BrandExperience",
    tags: ["#BrandExperience", "#デジタル"],
    img: "/matsukiyo-beauty-school.png",
    credit: "TOW × Qetic",
    year: "2024",
  },
];

const magazineData = [
  {
    id: 1,
    category: "プロジェクトストーリー",
    title: "万博パビリオンで問いかけた「いのちのあかし」——体験デザインの最前線",
    author: "山田 太郎 / プロデューサー",
    date: "2025.12.10",
    tags: ["#演出", "#都市体験", "#LiveEvent"],
    img: "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=600&q=80",
  },
  {
    id: 2,
    category: "プロデューサーインタビュー",
    title: "リアルとデジタルが溶け合う時代に、プロデューサーはどう進化するか",
    author: "佐藤 花子 / シニアプロデューサー",
    date: "2025.11.28",
    tags: ["#プランニング", "#リアルデジタル"],
    img: "https://images.unsplash.com/photo-1559136555-9303baea8ebd?w=600&q=80",
  },
  {
    id: 3,
    category: "リアルエンタメ最前線",
    title: "DeNAとの業務提携が拓く、IPコンテンツ×リアルの新地平",
    author: "編集部",
    date: "2025.11.15",
    tags: ["#IP", "#リアルデジタル", "#BrandExperience"],
    img: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=600&q=80",
  },
  {
    id: 4,
    category: "ナレッジ",
    title: "体験設計の5原則——TOWが実践する「感動の構造化」",
    author: "鈴木 一郎 / クリエイティブディレクター",
    date: "2025.10.30",
    tags: ["#プランニング", "#演出"],
    img: "https://images.unsplash.com/photo-1553877522-43269d4ea984?w=600&q=80",
  },
];

const topicsData = [
  {
    id: 1,
    category: "News",
    title: "TOWとDeNA、IPコンテンツ・スポーツを中心とした リアルエンタメ領域の強化に向けて業務提携に合意",
    img: "/topics/tow-dena.png",
    hasPdf: true,
    objectFit: "contain",
  },
  {
    id: 2,
    category: "News",
    title: "TOW、「食」をテーマとしたリアルエンタメ領域拡大に向けて フードフェス主催大手のブルースモービルを連結子会社化",
    img: "/topics/blues-mobile.png",
    hasPdf: true,
    objectFit: "contain",
  },
  {
    id: 3,
    category: "News",
    title: "～業界一体となって取り組む脱炭素アクション～ TOW、イベント業界におけるカーボンカリキュレーター標準化 一般社団法人日本イベント産業振興協会（JACE）加盟12社で開発を開始",
    img: "/topics/jace.png",
    hasPdf: true,
    objectFit: "contain",
  },
  {
    id: 4,
    category: "News",
    title: "TOW、新しい時代の映像体験を創り、体験価値向上を実現するため、動画ビジネス拡大に向けて江口航治氏が執行役員に就任",
    img: "/topics/profile.jpg",
    hasPdf: false,
    objectFit: "cover",
  },
  {
    id: 5,
    category: "News",
    title: "TOW、AI技術を活用した画像生成ソリューション「AI-Me（アイミー）」を開発 ～特定キャラクターに変身体験を提供するプリントサービス～",
    img: "/topics/ai-me.jpg",
    hasPdf: true,
    objectFit: "cover",
  },
  {
    id: 6,
    category: "News",
    title: "TOW、SNS領域に強いデジタル制作会社Qeticの株式取得（子会社化）を完了",
    img: "/topics/qetic.png",
    hasPdf: true,
    objectFit: "contain",
  },
  {
    id: 7,
    category: "News",
    title: "TOW、女性活躍推進法に基づく厚生労働大臣認定の「えるぼし」認定を取得",
    img: "/topics/eruboshi.png",
    hasPdf: true,
    objectFit: "contain",
  },
  {
    id: 8,
    category: "News",
    title: "イベントCO2排出量可視化ツール「EventGX」を提供開始",
    img: "/topics/eventgx.png",
    hasPdf: false,
    objectFit: "contain",
  },
];

const newsData = [
  { date: "2026.02.13", category: "News", title: "TOWとDeNA、IPコンテンツ・スポーツを中心としたリアルエンタメ領域の強化に向けて業務提携に合意" },
  { date: "2026.02.13", category: "News", title: "TOW、「食」をテーマとしたリアルエンタメ領域拡大に向けてフードフェス主催大手のブルースモービルを連結子会社化" },
  { date: "2026.02.13", category: "IR", title: "2026年6月期 第2四半期決算説明会資料" },
  { date: "2025.12.20", category: "News", title: "TOW、AI技術を活用した画像生成ソリューション「AI-Me（アイミー）」を開発" },
  { date: "2025.11.10", category: "News", title: "イベントCO2排出量可視化ツール「EventGX」を提供開始" },
];

const groupCompanies = [
  { name: "TOW", role: "Plunning & Produce", desc: "イベント・プロモーションの\nプランニング&プロデュース", logo: "/logos/tow-logo.png", logoSize: "sm", hideArrow: true },
  { name: "T2 Creative", role: "Event Direction & Production", desc: "イベント演出・制作・運営", logo: "/logos/t2-creative-logo.png", logoSize: "lg" },
  { name: "Qetic", role: "Digital / Culture", desc: "SNS領域に強いデジタル制作", logo: "/logos/qetic-logo.png", logoSize: "xl" },
  { name: "MOTTO", role: "Movie", desc: "映像コンテンツ制作", logo: "/logos/motto-logo.png", logoSize: "xl" },
  { name: "BLUES MOBILE", role: "Food Entertainment", desc: "「食」分野に特化した\nエンターテイメント", logo: "/logos/blues-mobile-logo.png", logoSize: "xl" },
];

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

export default function Home() {
  useIntersection();
  const [activeTag, setActiveTag] = useState<string | null>(null);
  const heroRef = useRef<HTMLDivElement>(null);
  const [heroLoaded, setHeroLoaded] = useState(false);

  useEffect(() => {
    setHeroLoaded(true);
  }, []);

  const allTags = ["#プランニング", "#演出", "#リアルデジタル", "#BrandExperience", "#LiveEvent", "#DigitalIntegration", "#IP", "#都市体験", "#プロデューサー"];

  const filteredMagazine = activeTag
    ? magazineData.filter((a) => a.tags.includes(activeTag))
    : magazineData;

  return (
    <div className="min-h-screen bg-white">
      <Navigation />

      {/* ============================================================
          1. HERO — ファーストビュー
          ============================================================ */}
      <section
        ref={heroRef}
        className="relative h-screen min-h-[600px] max-h-[900px] overflow-hidden bg-[oklch(0.1_0.005_285)]"
      >
        {/* Background Image */}
        <div className="absolute inset-0">
          <img
            src={HERO_IMG}
            alt="TOW Group — Experience Partner"
            className={`w-full h-full object-cover transition-opacity duration-1000 ${heroLoaded ? "opacity-60" : "opacity-0"}`}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[oklch(0.95_0.005_285/0.85)] via-[oklch(0.95_0.005_285/0.5)] to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-[oklch(0.95_0.005_285/0.7)] via-transparent to-transparent" />
        </div>

        {/* Hero Content */}
        <div className="relative z-10 h-full flex flex-col justify-center pb-16 lg:pb-20">
          <div className="max-w-[1400px] mx-auto px-5 lg:px-12 w-full">
            <div
              className={`transition-all duration-1000 delay-300 ${heroLoaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
            >
              <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl xl:text-8xl font-900 text-[oklch(0.22_0.008_285)] leading-[0.95] tracking-tight mb-6">
                新しい時代の<br />
                体験を創る
              </h1>
              <p className="text-[oklch(0.35_0.01_285)] text-sm lg:text-base font-sans-jp mb-8 max-w-md leading-relaxed">
                「体験」をコアに<br />
                人のココロとカラダを動かす
              </p>
              <div className="flex flex-wrap gap-4">
                <Link href="/works">
                  <span className="btn-tow-outline bg-[oklch(0.22_0.008_285)] border-[oklch(0.22_0.008_285)] text-white hover:bg-[oklch(0.15_0.005_285)] hover:border-[oklch(0.15_0.005_285)] inline-flex items-center gap-2">
                    WORKS
                    <ArrowRight size={14} />
                  </span>
                </Link>
                <Link href="/promotion">
                  <span className="btn-tow-outline bg-[oklch(0.22_0.008_285)] border-[oklch(0.22_0.008_285)] text-white hover:bg-[oklch(0.15_0.005_285)] hover:border-[oklch(0.15_0.005_285)] inline-flex items-center gap-2">
                    PROMOTION
                    <ArrowRight size={14} />
                  </span>
                </Link>
                <Link href="/real-entertainment">
                  <span className="btn-tow-outline bg-[oklch(0.22_0.008_285)] border-[oklch(0.22_0.008_285)] text-white hover:bg-[oklch(0.15_0.005_285)] hover:border-[oklch(0.15_0.005_285)] inline-flex items-center gap-2">
                    REAL ENTERTAINMENT
                    <ArrowRight size={14} />
                  </span>
                </Link>
              </div>
            </div>

            {/* Domain Tags - Removed */}
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 right-8 lg:right-12 flex flex-col items-center gap-2">
          <span className="text-[0.6rem] font-display tracking-widest text-white/40 rotate-90 origin-center mb-6">SCROLL</span>
          <div className="w-px h-12 bg-gradient-to-b from-white/40 to-transparent" />
        </div>
      </section>



      {/* ============================================================
          2. STRATEGY — TOWの現在地
          ============================================================ */}
      <section className="py-20 lg:py-32 bg-white">
        <div className="max-w-[1400px] mx-auto px-5 lg:px-12">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-start">
            {/* Left: Vision Text */}
            <div className="fade-in-up">
              <p className="section-label mb-4">OUR VISION</p>
              <h2 className="font-display text-5xl lg:text-6xl font-800 text-[oklch(0.15_0.005_285)] leading-tight mb-6">
                Experience<br />
                <span className="text-[oklch(0.22_0.008_285)]">Partner</span>
              </h2>
              <p className="font-sans-jp text-[oklch(0.35_0.01_285)] leading-[2] text-sm lg:text-base mb-6">
                TOWグループは、体験デザインを起点に<br />
                プロモーションとリアルエンターテインメントを横断するエクスペリエンス・パートナーです。
              </p>
              <p className="font-sans-jp text-[oklch(0.35_0.01_285)] leading-[2] text-sm lg:text-base mb-6">
                ブランド価値向上と事業成長に貢献するプロモーション領域と、<br />
                生活者の共感や感動、ワクワクを生み出すリアルエンターテインメント領域。
              </p>
              <p className="font-sans-jp text-[oklch(0.35_0.01_285)] leading-[2] text-sm lg:text-base">
                両領域の相乗効果によって、クライアントの成果と生活者の心を動かすリアル体験を創出し、グループ各社のシナジーを活かしながら、新しい体験価値を社会に届けていきます。
              </p>
              <div className="mt-8">
                <Link href="/about">
                  <span className="btn-tow-outline inline-flex items-center gap-2">
                    体験デザインの考え方
                    <ArrowRight size={14} />
                  </span>
                </Link>
              </div>
            </div>

            {/* Right: Experience Design Diagram */}
            <div className="fade-in-up" style={{ transitionDelay: "0.2s" }}>
              <img
                src="/experience-design-diagram.png"
                alt="体験デザイン - プロモーション領域とリアルエンタメ領域"
                className="w-full h-auto object-contain"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================
          2.5 TOPICS
          ============================================================ */}
      <section className="py-20 lg:py-28 bg-white">
        <div className="max-w-[1400px] mx-auto px-5 lg:px-12">
          <div className="mb-10 fade-in-up">
            <h2 className="font-display text-4xl lg:text-5xl font-900 text-[oklch(0.15_0.005_285)] tracking-tight">
              TOPICS
            </h2>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 stagger-children">
            {topicsData.map((item) => (
              <div key={item.id} className="group cursor-pointer">
                <div className="overflow-hidden mb-3 aspect-[4/3] bg-[oklch(0.95_0.002_285)] flex items-center justify-center">
                  <img
                    src={item.img}
                    alt={item.title}
                    className={`w-full h-full group-hover:scale-105 transition-transform duration-500 ${
                      item.objectFit === 'cover'
                        ? 'object-cover'
                        : 'object-contain p-4'
                    }`}
                  />
                </div>
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-[0.6rem] font-display font-700 tracking-wider px-2 py-0.5 bg-[oklch(0.22_0.008_285)] text-white">
                    {item.category}
                  </span>
                </div>
                <p className="font-sans-jp text-xs text-[oklch(0.25_0.01_285)] leading-relaxed">
                  {item.title}
                  {item.hasPdf && (
                    <span className="inline-flex items-center ml-1 text-[0.55rem] border border-[oklch(0.55_0.01_285)] text-[oklch(0.55_0.01_285)] px-1 py-0.5">
                      PDF
                    </span>
                  )}
                </p>
              </div>
            ))}
          </div>

          <div className="text-center mt-12 lg:mt-16 fade-in-up">
            <Link href="/news">
              <span className="btn-tow-outline inline-flex items-center gap-2">
                もっと見る
                <ArrowRight size={14} />
              </span>
            </Link>
          </div>
        </div>
      </section>

      {/* ============================================================
          4. SOLUTION — ソリューション
          ============================================================ */}
      <SolutionSection />

      {/* ============================================================
          4.5 WORKS — 実績
          ============================================================ */}
      <section className="py-20 lg:py-28 bg-[oklch(0.97_0.002_285)]">
        <div className="max-w-[1400px] mx-auto px-5 lg:px-12">
          {/* Section Header */}
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10 fade-in-up">
            <div>
              <span className="red-accent-line" />
              <p className="section-label mb-2">WORKS</p>
              <h2 className="font-display text-3xl lg:text-4xl font-800 text-[oklch(0.15_0.005_285)]">
                実績・事例
              </h2>
            </div>

          </div>

          {/* Works Carousel */}
          <WorksCarousel works={worksData} />


          <div className="mt-8 text-center fade-in-up">
            <Link href="/works">
              <span className="btn-tow-outline inline-flex items-center gap-2">
                すべての実績を見る
                <ArrowRight size={14} />
              </span>
            </Link>
          </div>
        </div>
      </section>

      {/* ============================================================
          5. MAGAZINE — 体験デザインMAGAZINE
          ============================================================ */}
      <section className="py-20 lg:py-28 bg-[oklch(0.97_0.002_285)]">
        <div className="max-w-[1400px] mx-auto px-5 lg:px-12">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6 fade-in-up">
            <div>
              <span className="red-accent-line" />
              <p className="section-label mb-2">MAGAZINE</p>
              <h2 className="font-display text-3xl lg:text-4xl font-800 text-[oklch(0.15_0.005_285)]">
                TOW MAGAZINE
              </h2>
              <p className="text-sm font-sans-jp text-[oklch(0.55_0.01_285)] mt-2">
                TOWグループをさまざまな角度から紹介
              </p>
            </div>

          </div>



          {/* Article Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 stagger-children">
            {filteredMagazine.map((article) => (
              <div key={article.id} className="magazine-card group cursor-pointer pt-4">
                <div className="overflow-hidden mb-4 aspect-[4/3]">
                  <img
                    src={article.img}
                    alt={article.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-[0.6rem] font-display font-700 text-[oklch(0.22_0.008_285)] tracking-wider">
                    {article.category}
                  </span>
                  <span className="text-[0.6rem] text-[oklch(0.7_0.01_285)] font-sans-jp">{article.date}</span>
                </div>
                <h3 className="font-serif-jp text-sm font-600 text-[oklch(0.15_0.005_285)] leading-relaxed mb-3 group-hover:text-[oklch(0.22_0.008_285)] transition-colors">
                  {article.title}
                </h3>
                <p className="text-[0.65rem] font-sans-jp text-[oklch(0.55_0.01_285)] mb-3">{article.author}</p>
                <div className="flex flex-wrap gap-1">
                  {article.tags.map((tag) => (
                    <span key={tag} className="tag text-[0.55rem]">{tag}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {filteredMagazine.length === 0 && (
            <div className="text-center py-16 text-[oklch(0.55_0.01_285)] font-sans-jp text-sm">
              該当する記事が見つかりませんでした
            </div>
          )}

          {/* More Button */}
          <div className="text-center mt-12 lg:mt-16 fade-in-up">
            <Link href="/magazine">
              <span className="btn-tow-outline inline-flex items-center gap-2">
                ALL MAGAZINE
                <ArrowRight size={14} />
              </span>
            </Link>
          </div>
        </div>
      </section>

      {/* ============================================================
          6. NEWS
          ============================================================ */}
      <section className="py-20 lg:py-24 bg-white">
        <div className="max-w-[1400px] mx-auto px-5 lg:px-12">
          <div className="mb-8 fade-in-up">
            <span className="red-accent-line" />
            <p className="section-label mb-2">NEWS</p>
            <h2 className="font-display text-3xl lg:text-4xl font-800 text-[oklch(0.15_0.005_285)]">
              最新情報
            </h2>
          </div>

          <div className="divide-y divide-[oklch(0.88_0.004_285)] stagger-children">
            {newsData.map((item, i) => (
              <div
                key={i}
                className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-6 py-4 group cursor-pointer hover:bg-[oklch(0.97_0.002_285)] -mx-4 px-4 transition-colors"
              >
                <span className="text-[0.65rem] font-display text-[oklch(0.55_0.01_285)] whitespace-nowrap">
                  {item.date}
                </span>
                <span
                  className={`text-[0.6rem] font-display font-700 tracking-wider px-2 py-0.5 whitespace-nowrap ${
                    item.category === "IR"
                      ? "bg-[oklch(0.15_0.005_285)] text-white"
                      : "bg-[oklch(0.22_0.008_285)] text-white"
                  }`}
                >
                  {item.category}
                </span>
                <p className="font-sans-jp text-sm text-[oklch(0.25_0.01_285)] group-hover:text-[oklch(0.22_0.008_285)] transition-colors leading-relaxed">
                  {item.title}
                </p>
                <ChevronRight size={14} className="hidden sm:block ml-auto flex-shrink-0 text-[oklch(0.7_0.01_285)] group-hover:text-[oklch(0.22_0.008_285)] transition-colors" />
              </div>
            ))}
          </div>

          {/* All News Button */}
          <div className="text-center mt-12 lg:mt-16 fade-in-up">
            <Link href="/news">
              <span className="btn-tow-outline inline-flex items-center gap-2">
                ALL NEWS
                <ArrowRight size={14} />
              </span>
            </Link>
          </div>
        </div>
      </section>

      {/* ============================================================
          6.4 CLIENT LOGO MARQUEE — パートナーロゴ
          ============================================================ */}
      <ClientLogoMarquee />

      {/* ============================================================
          6.5 GROUP STRUCTURE — グループ構成
          ============================================================ */}
      <GroupStructure companies={groupCompanies} />

      {/* ============================================================
          7. IR / CAREERS — 信頼と参加の入口
          ============================================================ */}
      <section className="py-20 lg:py-24 bg-[oklch(0.97_0.002_285)]">
        <div className="max-w-[1400px] mx-auto px-5 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* IR Card */}
            <Link href="/ir">
              <div className="group relative overflow-hidden bg-[oklch(0.15_0.005_285)] p-10 lg:p-12 cursor-pointer h-full min-h-[280px] flex flex-col justify-between">
                <div>
                  <p className="section-label text-white/60 mb-4">IR</p>
                  <h3 className="font-display text-2xl lg:text-3xl font-800 text-white mb-4">
                    投資家の皆様へ
                  </h3>
                  <p className="text-sm font-sans-jp text-white/60 leading-relaxed">
                    上場企業として、透明性の高い情報開示を行い、<br />
                    持続的な企業価値向上を目指します。
                  </p>
                </div>
                <div className="flex items-center gap-2 text-[0.7rem] font-display font-700 tracking-wider text-white/60 mt-6">
                  IR情報を見る
                  <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                </div>
                <div className="absolute bottom-0 right-0 w-32 h-32 bg-white/5 rounded-full translate-x-8 translate-y-8 group-hover:scale-150 transition-transform duration-500" />
              </div>
            </Link>

            {/* CAREERS Card */}
            <Link href="/careers">
              <div className="group relative overflow-hidden cursor-pointer h-full min-h-[280px]">
                <img
                  src={CAREERS_BG}
                  alt="CAREERS"
                  className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-br from-[oklch(0.1_0.005_285/0.85)] to-[oklch(0.1_0.005_285/0.5)]" />
                <div className="relative z-10 p-10 lg:p-12 flex flex-col justify-between h-full min-h-[280px]">
                  <div>
                    <p className="section-label text-white/60 mb-4">CAREERS</p>
                    <h3 className="font-display text-2xl lg:text-3xl font-800 text-white mb-4">
                      採用情報
                    </h3>
                    <p className="text-sm font-sans-jp text-white/70 leading-relaxed">
                      体験をつくる仕事に、情熱を持って取り組む<br />
                      仲間を募集しています。
                    </p>
                  </div>
                  <div className="flex items-center gap-2 text-[0.7rem] font-display font-700 tracking-wider text-white mt-6">
                    採用情報を見る
                    <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </div>
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
