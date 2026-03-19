/**
 * TOW Works Page
 * Design: Editorial Motion — Asymmetric grid with dark cards
 */
import { useState } from "react";
import { ArrowRight, Filter, ChevronDown } from "lucide-react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";

const WORKS_EVENT1 = "/tokyo-future-tour-2035.png";
const WORKS_EVENT2 = "/dialogue-theater.png";
const WORKS_DIGITAL = "https://d2xsxph8kpxj0f.cloudfront.net/310519663415999735/nLjQoY9GBsRvWhzkEyrdEA/works-digital_483d8122.jpg";

const allWorks = [
  { id: 1, title: "Tokyo Future Tour 2035", client: "一般社団法人 日本自動車工業会", category: "BtoB", tags: ["#演出", "#リアルデジタル", "#BrandExperience"], img: WORKS_EVENT1, credit: "TOW × T2", year: "2024" },
  { id: 2, title: "大阪・関西万博 シグネチャーパビリオン", client: "公益社団法人 2025年日本国際博覧会協会", category: "BtoC", tags: ["#LiveEvent", "#演出", "#都市体験"], img: WORKS_EVENT2, credit: "TOW", year: "2025" },
  { id: 3, title: "Immersive Digital Art Experience", client: "大手エンタメ企業（仮）", category: "Keyword", tags: ["#リアルデジタル", "#DigitalIntegration", "#IP"], img: WORKS_DIGITAL, credit: "TOW × Qetic", year: "2024" },
  { id: 4, title: "コクヨ120周年リブランディング発表会", client: "コクヨ株式会社", category: "Business", tags: ["#プランニング", "#BrandExperience"], img: "/kokuyo-rebranding.png", credit: "TOW", year: "2024" },
  { id: 5, title: "JR東日本 TOHOKU Relax 桜施策", client: "東日本旅客鉄道株式会社", category: "BtoB", tags: ["#プランニング", "#都市体験"], img: "/tohoku-relax.png", credit: "TOW × MOTTO", year: "2024" },
  { id: 6, title: "matsukiyo Beauty School", client: "株式会社MCCマネジメント", category: "BtoC", tags: ["#BrandExperience", "#演出"], img: "/matsukiyo-beauty-school.png", credit: "TOW", year: "2023" },
  { id: 7, title: "フードフェスティバル 2025", client: "ブルースモービル株式会社", category: "BtoC", tags: ["#LiveEvent", "#都市体験"], img: "/food-festival-2025.png", credit: "TOW × Blues Mobile", year: "2025" },
  { id: 8, title: "スポーツ × IPイベント", client: "株式会社 DeNA（仆）", category: "Business", tags: ["#IP", "#LiveEvent", "#リアルデジタル"], img: "/sports-ip-event.png", credit: "TOW × T2", year: "2025" },
  { id: 9, title: "SNSキャンペーン × リアルイベント連動", client: "大手消費財メーカー（仆）", category: "Keyword", tags: ["#DigitalIntegration", "#プランニング"], img: "/sns-campaign-event.png", credit: "TOW × Qetic", year: "2024" },
  { id: 10, title: "プロジェクト10", client: "クライアント10", category: "BtoB", tags: ["#タグ"], img: "/project-10.png", credit: "TOW", year: "2024" },
  { id: 11, title: "プロジェクト11", client: "クライアント11", category: "BtoC", tags: ["#タグ"], img: "/project-11.png", credit: "TOW", year: "2024" },
  { id: 12, title: "プロジェクト12", client: "クライアント12", category: "Business", tags: ["#タグ"], img: "/project-12.png", credit: "TOW", year: "2024" },
];

const filterCategories = [
  {
    title: "領域から選ぶ",
    tags: [
      "#メディア発表会",
      "#カンファレンス",
      "#周年イベント",
      "#アワード",
      "#インナーイベント",
      "#ポップアップストア",
      "#街頭イベント",
      "#サンプリング",
      "#ファンイベント",
      "#展示会ブース",
      "#デジタルコンテンツ",
      "#キャスティング",
      "#キャンペーン",
      "#プランニング",
      "#施工",
      "#演出",
      "#テクニカル",
      "#運営",
      "#空間デザイン",
      "#プロダクトデザイン",
      "#グラフィックデザイン",
      "#映像制作",
      "#WEBサイト制作",
      "#SNS拡散",
      "#印刷",
      "#ノベルティ",
      "#店頭ツール",
      "#事務局",
      "#メディアプロモート",
      "#協賛/タイアップコーディネート",
      "#インタラクティブ",
      "#XR",
      "#AI活用",
      "#SNSプロモーション",
      "#PR",
      "#配信",
      "#番組制作",
      "#アートディレクション",
      "#システム開発",
      "#データ活用",
    ],
  },
  {
    title: "マーケ課題から選ぶ",
    tags: [
      "#ブランド認知向上",
      "#新商品ローンチ",
      "#ファンコミュニティ",
      "#話題化",
      "#SNS拡散",
      "#顧客体験向上",
      "#若年層アプローチ",
    ],
  },
  {
    title: "経営課題から選ぶ",
    tags: [
      "#採用ブランディング",
      "#インナーブランディング",
      "#周年施策",
      "#DX推進",
      "#企業価値向上",
    ],
  },
  {
    title: "フリーワード",
    tags: [
      "#体験デザイン",
      "#プランニング",
      "#サステナビリティ",
      "#プロモーション",
      "#リアルエンターテインメント",
      "#教育",
      "#地域活性化",
      "#カルチャー",
    ],
  },
];

export default function Works() {
  const [activeCategory, setActiveCategory] = useState("ALL");
  const [expandedCategory, setExpandedCategory] = useState<number | null>(null);

  const filtered = activeCategory === "ALL"
    ? allWorks
    : allWorks.filter((w) => w.category === activeCategory);

  return (
    <div className="min-h-screen bg-white">
      <Navigation />

      {/* Page Header */}
      <div className="pt-32 pb-12 bg-[oklch(0.12_0.005_285)]">
        <div className="max-w-[1400px] mx-auto px-5 lg:px-12">
          <p className="section-label text-white/60 mb-3">WORKS</p>
          <h1 className="font-display text-5xl lg:text-6xl font-900 text-white">実績・事例</h1>
          <p className="mt-4 text-sm font-sans-jp text-white/50 max-w-lg leading-relaxed">
            プロモーション、リアルエンタメ、体験デザイン——<br />
            TOWグループが手がけた代表的なプロジェクトをご紹介します。
          </p>
        </div>
      </div>



      {/* Works Grid */}
      <div className="py-12 lg:py-16">
        <div className="max-w-[1400px] mx-auto px-5 lg:px-12">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-12">
            {filtered.map((work) => (
              <div
                key={work.id}
                className="works-card group cursor-pointer aspect-[4/3]"
              >
                <img src={work.img} alt={work.title} className="w-full h-full object-cover" />
                <div className="works-card-overlay" />
                <div className="absolute bottom-0 left-0 right-0 p-5 lg:p-6">
                  <div className="flex flex-wrap gap-1 mb-2">
                    {work.tags.map((tag) => (
                      <span key={tag} className="text-[0.55rem] font-display font-600 text-white/70 border border-white/30 px-1.5 py-0.5">{tag}</span>
                    ))}
                  </div>
                  <p className="text-[0.6rem] font-sans-jp text-white/50 mb-1">{work.client}</p>
                  <h3 className="font-display font-700 text-white leading-tight mb-2 text-sm">
                    {work.title}
                  </h3>
                  <div className="flex items-center justify-between">
                    <span className="text-[0.55rem] font-display text-white border border-white/30 px-1.5 py-0.5">{work.credit}</span>
                    <span className="text-[0.55rem] text-white/40 font-sans-jp">{work.year}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* ALL WORKS Button */}
          <div className="text-center mb-12">
            <span className="btn-tow-outline inline-flex items-center gap-2">
              ALL WORKS
              <ArrowRight size={14} />
            </span>
          </div>

          {/* Filter Section */}
          <div className="border-t border-[oklch(0.88_0.004_285)] pt-8">
            <h2 className="text-2xl lg:text-3xl font-display font-700 text-[oklch(0.15_0.005_285)] mb-8">キーワードで絞りこむ</h2>
            <div className="space-y-4">
              {filterCategories.map((category, idx) => (
                <div key={idx} className="border-b border-[oklch(0.88_0.004_285)] pb-4">
                  <button
                    onClick={() => setExpandedCategory(expandedCategory === idx ? null : idx)}
                    className="flex items-center justify-between w-full text-left"
                  >
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <span className="text-base lg:text-lg font-display font-700 text-[oklch(0.15_0.005_285)]">
                          {category.title}
                        </span>
                        <ChevronDown
                          size={16}
                          className={`text-[oklch(0.55_0.01_285)] transition-transform flex-shrink-0 ${
                            expandedCategory === idx ? "rotate-180" : ""
                          }`}
                        />
                      </div>
                      {/* Preview Tags (always visible) */}
                      <div className="flex flex-wrap gap-2">
                        {category.tags.slice(0, 3).map((tag) => (
                          <span
                            key={tag}
                            className="text-sm lg:text-base font-display font-600 text-[oklch(0.55_0.01_285)]"
                          >
                            {tag}
                          </span>
                        ))}
                        {!expandedCategory || expandedCategory !== idx ? (
                          <span className="text-sm lg:text-base font-display font-600 text-[oklch(0.55_0.01_285)]">
                            ...
                          </span>
                        ) : null}
                      </div>
                    </div>
                  </button>

                  {/* Expanded Tags */}
                  {expandedCategory === idx && (
                    <div className="mt-4 flex flex-wrap gap-2">
                      {category.tags.map((tag) => (
                        <button
                          key={tag}
                          className="px-3 py-1 text-sm lg:text-base font-display font-600 text-[oklch(0.55_0.01_285)] border border-[oklch(0.85_0.01_285)] hover:bg-[oklch(0.98_0.001_285)] transition-colors"
                        >
                          {tag}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
