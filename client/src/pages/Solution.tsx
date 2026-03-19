/**
 * TOW Solution Page
 * Design: Editorial Motion — Structured service presentation
 */
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { ArrowRight, ChevronRight, Zap, Play, TrendingUp, Globe, Users, Network, Settings, BarChart3, Workflow } from "lucide-react";

const solutions = [
  {
    en: "Experience Design",
    ja: "体験デザイン",
    icon: <Zap size={32} />,
    desc: "ブランドと生活者を繋ぐ、感動体験の設計・実装。コンセプト立案から空間設計、デジタル連携まで一貫して担います。",
    points: ["コンセプト設計", "空間・演出設計", "体験フロー設計", "効果測定"],
  },
  {
    en: "Event",
    ja: "イベント",
    icon: <Play size={32} />,
    desc: "発表会・展示会・アワード・カンファレンスまで、あらゆる規模・形式のイベントをワンストップで実現します。",
    points: ["企画・プランニング", "会場設計・施工", "運営・スタッフィング", "配信・記録"],
  },
  {
    en: "Entertainment",
    ja: "エンタメ",
    icon: <TrendingUp size={32} />,
    desc: "音楽・スポーツ・IPコンテンツのリアルイベント化。DeNA、ブルースモービルとの連携でリアルエンタメ領域を拡大中。",
    points: ["ライブイベント制作", "スポーツイベント", "フードフェス", "IPコンテンツ展開"],
  },
  {
    en: "Digital",
    ja: "デジタル",
    icon: <Globe size={32} />,
    desc: "SNS・映像・インタラクティブコンテンツ制作。Qeticのデジタル力とTOWのリアル力を掛け合わせます。",
    points: ["SNSキャンペーン", "映像制作", "インタラクティブ", "データ分析"],
  },
  {
    en: "Content / Production",
    ja: "コンテンツ制作",
    icon: <Users size={32} />,
    desc: "映像・グラフィック・空間のプロダクション。MOTTOのクリエイティブ力でブランドの世界観を表現します。",
    points: ["映像・動画制作", "グラフィック制作", "空間デザイン", "ブランディング"],
  },
];

const frameworks = [
  { icon: <Settings size={20} />, title: "提供メニュー", desc: "課題に応じた最適なサービスパッケージをご提案。単発から継続支援まで柔軟に対応します。" },
  { icon: <Users size={20} />, title: "体制", desc: "プロデューサー・クリエイティブ・テクニカルの専門チームが連携。最適な体制でプロジェクトを推進します。" },
  { icon: <Network size={20} />, title: "グループ連携", desc: "TOW・T2・Qetic・MOTTOの各社機能を横断的に組み合わせ、シナジーを最大化します。" },
  { icon: <BarChart3 size={20} />, title: "ネットワーク", desc: "全国・海外のパートナーネットワークを活用。あらゆる規模・地域のプロジェクトに対応できます。" },
  { icon: <Workflow size={20} />, title: "ワークフロー", desc: "企画→設計→制作→実施→評価の一貫したプロセス管理で、品質と効率を両立します。" },
];

export default function Solution() {
  return (
    <div className="min-h-screen bg-white">
      <Navigation />

      {/* Page Header */}
      <div className="pt-32 pb-16 bg-[oklch(0.12_0.005_285)]">
        <div className="max-w-[1400px] mx-auto px-5 lg:px-12">
          <p className="section-label text-white/60 mb-3">SOLUTION</p>
          <h1 className="font-display text-5xl lg:text-6xl font-900 text-white mb-4">何ができる会社か</h1>
          <p className="text-sm font-sans-jp text-white/50 max-w-xl leading-relaxed">
            体験デザインを軸に、プロモーションからリアルエンタメまで。<br />
            TOWグループが提供できるソリューションをご紹介します。
          </p>
        </div>
      </div>

      {/* Solutions */}
      <div className="py-16 lg:py-24">
        <div className="max-w-[1400px] mx-auto px-5 lg:px-12">
          <div className="space-y-0">
            {solutions.map((sol, i) => (
              <div
                key={sol.en}
                className={`grid lg:grid-cols-2 gap-0 border-b border-[oklch(0.88_0.004_285)] group cursor-pointer ${
                  i % 2 === 1 ? "lg:flex-row-reverse" : ""
                }`}
              >
                <div className={`p-8 lg:p-12 ${i % 2 === 1 ? "lg:order-2" : ""}`}>
                  <div className="text-[oklch(0.22_0.008_285)] mb-4">{sol.icon}</div>
                  <p className="font-display text-[0.65rem] font-700 tracking-widest text-[oklch(0.55_0.01_285)] mb-1">{sol.en}</p>
                  <h2 className="font-display text-2xl lg:text-3xl font-800 text-[oklch(0.15_0.005_285)] mb-4">{sol.ja}</h2>
                  <p className="font-sans-jp text-sm text-[oklch(0.35_0.01_285)] leading-relaxed mb-6">{sol.desc}</p>
                  <div className="grid grid-cols-2 gap-2">
                    {sol.points.map((p) => (
                      <div key={p} className="flex items-center gap-2 text-xs font-sans-jp text-[oklch(0.35_0.01_285)]">
                        <span className="w-1 h-1 bg-[oklch(0.22_0.008_285)] rounded-full flex-shrink-0" />
                        {p}
                      </div>
                    ))}
                  </div>
                </div>
                <div className={`bg-[oklch(0.97_0.002_285)] flex items-center justify-center p-12 min-h-[200px] lg:min-h-[280px] ${i % 2 === 1 ? "lg:order-1" : ""}`}>
                  <div className="text-center">
                    <div className="text-[oklch(0.22_0.008_285)] flex justify-center mb-4 scale-150">{sol.icon}</div>
                    <p className="font-display text-4xl font-900 text-[oklch(0.15_0.005_285)] opacity-10">{String(i + 1).padStart(2, "0")}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Framework */}
      <div className="py-16 lg:py-20 bg-[oklch(0.97_0.002_285)]">
        <div className="max-w-[1400px] mx-auto px-5 lg:px-12">
          <div className="mb-10">
            <span className="red-accent-line" />
            <p className="section-label mb-2">FRAMEWORK</p>
            <h2 className="font-display text-3xl lg:text-4xl font-800 text-[oklch(0.15_0.005_285)]">提供の考え方</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {frameworks.map((fw) => (
              <div key={fw.title} className="p-6 bg-white border border-[oklch(0.88_0.004_285)] hover:border-[oklch(0.22_0.008_285)] transition-colors group">
                <div className="text-[oklch(0.22_0.008_285)] mb-3">{fw.icon}</div>
                <h3 className="font-sans-jp text-sm font-700 text-[oklch(0.15_0.005_285)] mb-2">{fw.title}</h3>
                <p className="text-xs font-sans-jp text-[oklch(0.55_0.01_285)] leading-relaxed">{fw.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
