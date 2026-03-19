/**
 * TOW News Page
 * Design: Editorial Motion — Clean news list
 */
import { useState } from "react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { ChevronRight, FileText } from "lucide-react";

const newsCategories = ["ALL", "News", "IR", "受賞", "登壇・セミナー", "お知らせ"];

const allNews = [
  { date: "2026.02.13", category: "News", title: "TOWとDeNA、IPコンテンツ・スポーツを中心としたリアルエンタメ領域の強化に向けて業務提携に合意", hasPdf: false },
  { date: "2026.02.13", category: "News", title: "TOW、「食」をテーマとしたリアルエンタメ領域拡大に向けてフードフェス主催大手のブルースモービルを連結子会社化", hasPdf: false },
  { date: "2026.02.13", category: "IR", title: "2026年6月期 第2四半期決算説明会資料", hasPdf: true },
  { date: "2026.02.13", category: "IR", title: "第50期 半期報告書", hasPdf: true },
  { date: "2026.02.13", category: "IR", title: "株式会社ブルースモービルの株式取得（連結子会社化）に関するお知らせ", hasPdf: true },
  { date: "2026.02.13", category: "IR", title: "第50期 2026年6月期 第2四半期（中間期）決算短信（連結）", hasPdf: true },
  { date: "2025.12.20", category: "News", title: "TOW、AI技術を活用した画像生成ソリューション「AI-Me（アイミー）」を開発", hasPdf: false },
  { date: "2025.12.01", category: "News", title: "TOW、SNS領域に強いデジタル制作会社Qeticの株式取得（子会社化）を完了", hasPdf: false },
  { date: "2025.11.10", category: "News", title: "イベントCO2排出量可視化ツール「EventGX」を提供開始", hasPdf: false },
  { date: "2025.10.15", category: "受賞", title: "「Tokyo Future Tour 2035」がイベント産業振興協会 優秀賞を受賞", hasPdf: false },
  { date: "2025.09.30", category: "登壇・セミナー", title: "代表取締役 山田が「体験デザインサミット2025」に登壇", hasPdf: false },
  { date: "2025.09.15", category: "News", title: "TOW、女性活躍推進法に基づく厚生労働大臣認定の「えるぼし」認定を取得", hasPdf: false },
  { date: "2025.08.20", category: "お知らせ", title: "夏季休業のお知らせ（2025年8月13日〜16日）", hasPdf: false },
  { date: "2025.07.10", category: "News", title: "TOW、新しい時代の映像体験を創り、体験価値向上を実現するため、動画ビジネス拡大に向けて江口航治氏が執行役員に就任", hasPdf: false },
];

const categoryColor: Record<string, string> = {
  News: "bg-[oklch(0.22_0.008_285)] text-white",
  IR: "bg-[oklch(0.15_0.005_285)] text-white",
  受賞: "bg-[oklch(0.6_0.15_80)] text-white",
  "登壇・セミナー": "bg-[oklch(0.5_0.12_250)] text-white",
  お知らせ: "bg-[oklch(0.7_0.01_285)] text-white",
};

export default function NewsPage() {
  const [activeCategory, setActiveCategory] = useState("ALL");

  const filtered = activeCategory === "ALL"
    ? allNews
    : allNews.filter((n) => n.category === activeCategory);

  // Group by year
  const grouped: Record<string, typeof allNews> = {};
  filtered.forEach((item) => {
    const year = item.date.split(".")[0];
    if (!grouped[year]) grouped[year] = [];
    grouped[year].push(item);
  });

  return (
    <div className="min-h-screen bg-white">
      <Navigation />

      {/* Page Header */}
      <div className="pt-32 pb-16 bg-[oklch(0.12_0.005_285)]">
        <div className="max-w-[1400px] mx-auto px-5 lg:px-12">
          <p className="section-label text-white/60 mb-3">NEWS</p>
          <h1 className="font-display text-5xl lg:text-6xl font-900 text-white">最新情報</h1>
          <p className="mt-4 text-sm font-sans-jp text-white/50">
            プレスリリース、IR情報、受賞・登壇情報などをお知らせします。
          </p>
        </div>
      </div>

      {/* Category Filter */}
      <div className="sticky top-16 lg:top-20 z-30 bg-white border-b border-[oklch(0.88_0.004_285)]">
        <div className="max-w-[1400px] mx-auto px-5 lg:px-12">
          <div className="flex items-center gap-1 overflow-x-auto py-3 scrollbar-hide">
            {newsCategories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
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

      {/* News List */}
      <div className="py-12 lg:py-16">
        <div className="max-w-[1400px] mx-auto px-5 lg:px-12">
          {Object.keys(grouped).sort((a, b) => Number(b) - Number(a)).map((year) => (
            <div key={year} className="mb-12">
              <h2 className="font-display text-4xl font-900 text-[oklch(0.88_0.004_285)] mb-6">{year}</h2>
              <div className="divide-y divide-[oklch(0.88_0.004_285)]">
                {grouped[year].map((item, i) => (
                  <div
                    key={i}
                    className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-6 py-4 group cursor-pointer hover:bg-[oklch(0.97_0.002_285)] -mx-4 px-4 transition-colors"
                  >
                    <span className="text-[0.65rem] font-display text-[oklch(0.55_0.01_285)] whitespace-nowrap">{item.date}</span>
                    <span className={`text-[0.6rem] font-display font-700 tracking-wider px-2 py-0.5 whitespace-nowrap ${categoryColor[item.category] || "bg-gray-200 text-gray-700"}`}>
                      {item.category}
                    </span>
                    <p className="font-sans-jp text-sm text-[oklch(0.25_0.01_285)] group-hover:text-[oklch(0.22_0.008_285)] transition-colors leading-relaxed flex-1">
                      {item.title}
                    </p>
                    <div className="flex items-center gap-2 ml-auto flex-shrink-0">
                      {item.hasPdf && (
                        <span className="hidden sm:flex items-center gap-1 text-[0.55rem] font-display text-[oklch(0.55_0.01_285)] border border-[oklch(0.88_0.004_285)] px-1.5 py-0.5">
                          <FileText size={10} /> PDF
                        </span>
                      )}
                      <ChevronRight size={14} className="hidden sm:block text-[oklch(0.7_0.01_285)] group-hover:text-[oklch(0.22_0.008_285)] transition-colors" />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
          {filtered.length === 0 && (
            <div className="text-center py-20 text-[oklch(0.55_0.01_285)] font-sans-jp text-sm">
              該当するニュースが見つかりませんでした
            </div>
          )}
        </div>
      </div>

      <Footer />
    </div>
  );
}
