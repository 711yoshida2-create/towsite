/**
 * TOW Magazine Page
 * Design: Editorial Motion — Media-style article layout
 */
import { useState } from "react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { ArrowRight } from "lucide-react";

const categories = ["ALL", "プロジェクトストーリー", "プロデューサーインタビュー", "ナレッジ", "顧客対談", "イベントレポート", "リアルエンタメ最前線"];
const allTags = ["#プランニング", "#演出", "#リアルデジタル", "#BrandExperience", "#LiveEvent", "#DigitalIntegration", "#IP", "#都市体験", "#プロデューサー"];

const articles = [
  { id: 1, category: "プロジェクトストーリー", title: "万博パビリオンで問いかけた「いのちのあかし」——体験デザインの最前線", author: "山田 太郎 / プロデューサー", date: "2025.12.10", tags: ["#演出", "#都市体験", "#LiveEvent"], img: "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=600&q=80", featured: true },
  { id: 2, category: "プロデューサーインタビュー", title: "リアルとデジタルが溶け合う時代に、プロデューサーはどう進化するか", author: "佐藤 花子 / シニアプロデューサー", date: "2025.11.28", tags: ["#プランニング", "#リアルデジタル", "#プロデューサー"], img: "https://images.unsplash.com/photo-1559136555-9303baea8ebd?w=600&q=80", featured: false },
  { id: 3, category: "リアルエンタメ最前線", title: "DeNAとの業務提携が拓く、IPコンテンツ×リアルの新地平", author: "編集部", date: "2025.11.15", tags: ["#IP", "#リアルデジタル", "#BrandExperience"], img: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=600&q=80", featured: false },
  { id: 4, category: "ナレッジ", title: "体験設計の5原則——TOWが実践する「感動の構造化」", author: "鈴木 一郎 / クリエイティブディレクター", date: "2025.10.30", tags: ["#プランニング", "#演出"], img: "https://images.unsplash.com/photo-1553877522-43269d4ea984?w=600&q=80", featured: false },
  { id: 5, category: "顧客対談", title: "コクヨ × TOW——120周年リブランディングの舞台裏", author: "編集部", date: "2025.10.15", tags: ["#BrandExperience", "#プランニング"], img: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=600&q=80", featured: false },
  { id: 6, category: "イベントレポート", title: "フードフェスティバル2025 開催レポート——3万人が集った食の体験空間", author: "レポート班", date: "2025.09.20", tags: ["#LiveEvent", "#都市体験"], img: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=600&q=80", featured: false },
  { id: 7, category: "プロデューサーインタビュー", title: "「現場感」こそが価値——ベテランプロデューサーが語るTOWの強み", author: "田中 次郎 / エグゼクティブプロデューサー", date: "2025.09.05", tags: ["#プロデューサー", "#プランニング"], img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&q=80", featured: false },
  { id: 8, category: "ナレッジ", title: "デジタルとリアルの融合——ハイブリッドイベントの設計思想", author: "木村 三郎 / テクニカルディレクター", date: "2025.08.25", tags: ["#リアルデジタル", "#DigitalIntegration"], img: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=80", featured: false },
];

export default function Magazine() {
  const [activeCategory, setActiveCategory] = useState("ALL");
  const [activeTag, setActiveTag] = useState<string | null>(null);

  const filtered = articles.filter((a) => {
    const catMatch = activeCategory === "ALL" || a.category === activeCategory;
    const tagMatch = !activeTag || a.tags.includes(activeTag);
    return catMatch && tagMatch;
  });

  const featured = articles.find((a) => a.featured);
  const rest = filtered.filter((a) => !a.featured || activeCategory !== "ALL" || activeTag);

  return (
    <div className="min-h-screen bg-white">
      <Navigation />

      {/* Page Header */}
      <div className="pt-32 pb-16 bg-[oklch(0.12_0.005_285)]">
        <div className="max-w-[1400px] mx-auto px-5 lg:px-12">
          <p className="section-label text-white/60 mb-3">MAGAZINE</p>
          <h1 className="font-display text-5xl lg:text-6xl font-900 text-white mb-2">体験をつくる現場から</h1>
          <p className="text-sm font-sans-jp text-white/50 mt-3">
            プロジェクトストーリー、インタビュー、ナレッジを継続発信するメディア
          </p>
        </div>
      </div>

      {/* Featured Article */}
      {featured && activeCategory === "ALL" && !activeTag && (
        <div className="bg-[oklch(0.97_0.002_285)] py-12 lg:py-16">
          <div className="max-w-[1400px] mx-auto px-5 lg:px-12">
            <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
              <div className="overflow-hidden aspect-[16/10]">
                <img src={featured.img} alt={featured.title} className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" />
              </div>
              <div>
                <div className="flex items-center gap-3 mb-4">
                  <span className="text-[0.6rem] font-display font-700 tracking-wider text-white bg-[oklch(0.22_0.008_285)] px-2 py-1">FEATURED</span>
                  <span className="text-[0.65rem] font-display font-700 tracking-wider text-[oklch(0.22_0.008_285)]">{featured.category}</span>
                </div>
                <h2 className="font-serif-jp text-xl lg:text-2xl font-700 text-[oklch(0.15_0.005_285)] leading-relaxed mb-4">
                  {featured.title}
                </h2>
                <p className="text-xs font-sans-jp text-[oklch(0.55_0.01_285)] mb-2">{featured.author}</p>
                <p className="text-xs font-sans-jp text-[oklch(0.7_0.01_285)] mb-6">{featured.date}</p>
                <div className="flex flex-wrap gap-2 mb-6">
                  {featured.tags.map((tag) => (
                    <span key={tag} className="tag">{tag}</span>
                  ))}
                </div>
                <button className="btn-tow inline-flex items-center gap-2">
                  記事を読む <ArrowRight size={14} />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Filters */}
      <div className="sticky top-16 lg:top-20 z-30 bg-white border-b border-[oklch(0.88_0.004_285)]">
        <div className="max-w-[1400px] mx-auto px-5 lg:px-12">
          <div className="flex items-center gap-1 overflow-x-auto py-3 scrollbar-hide">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => { setActiveCategory(cat); setActiveTag(null); }}
                className={`flex-shrink-0 px-4 py-1.5 text-[0.65rem] font-display font-700 tracking-wider transition-all ${
                  activeCategory === cat ? "bg-[oklch(0.15_0.005_285)] text-white" : "text-[oklch(0.55_0.01_285)] hover:text-[oklch(0.15_0.005_285)]"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Tag Filter */}
      <div className="py-6 border-b border-[oklch(0.88_0.004_285)]">
        <div className="max-w-[1400px] mx-auto px-5 lg:px-12">
          <div className="flex flex-wrap gap-2">
            {allTags.map((tag) => (
              <button
                key={tag}
                onClick={() => setActiveTag(activeTag === tag ? null : tag)}
                className={`tag ${activeTag === tag ? "tag-red" : ""}`}
              >
                {tag}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Articles Grid */}
      <div className="py-12 lg:py-16">
        <div className="max-w-[1400px] mx-auto px-5 lg:px-12">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {rest.map((article) => (
              <div key={article.id} className="magazine-card group cursor-pointer pt-4">
                <div className="overflow-hidden mb-4 aspect-[4/3]">
                  <img src={article.img} alt={article.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                </div>
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-[0.6rem] font-display font-700 text-[oklch(0.22_0.008_285)] tracking-wider">{article.category}</span>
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
          {rest.length === 0 && (
            <div className="text-center py-20 text-[oklch(0.55_0.01_285)] font-sans-jp text-sm">
              該当する記事が見つかりませんでした
            </div>
          )}
        </div>
      </div>

      <Footer />
    </div>
  );
}
