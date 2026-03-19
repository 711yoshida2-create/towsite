/**
 * TOW IR Page
 * Design: Editorial Motion — Trust, Clarity, Professionalism
 * Purpose: Provide comprehensive IR information for shareholders and investors
 */
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Link } from "wouter";
import { ArrowRight, FileText } from "lucide-react";

export default function IR() {
  // Main IR Resources
  const mainResources = [
    {
      title: "最新 決算短信",
      description: "最新の決算情報をコンパクトに",
      icon: "📊",
      href: "#",
    },
    {
      title: "最新 決算説明会資料",
      description: "投資家向けの詳細説明資料",
      icon: "📈",
      href: "#",
    },
    {
      title: "最新 事業報告書",
      description: "事業内容と成果の詳細報告",
      icon: "📄",
      href: "#",
    },
  ];

  // Latest IR News
  const irNews = [
    {
      date: "2024.03.15",
      category: "決算説明資料",
      title: "2024年度通期決算説明会資料を公開しました",
      pdf: true,
    },
    {
      date: "2024.03.10",
      category: "IRニュース",
      title: "新中期経営計画を発表",
      pdf: true,
    },
    {
      date: "2024.03.01",
      category: "決算説明資料",
      title: "2024年度Q4決算短信を公開",
      pdf: true,
    },
    {
      date: "2024.02.20",
      category: "IRニュース",
      title: "株主総会開催のお知らせ",
      pdf: false,
    },
    {
      date: "2024.02.10",
      category: "決算説明資料",
      title: "2024年度Q3決算説明会資料を公開",
      pdf: true,
    },
  ];

  // IR Information Categories
  const irCategories = [
    {
      title: "IR資料室",
      items: [
        "決算短信",
        "有価証券報告書／四半期報告書",
        "事業報告書",
        "決算説明会資料",
        "決算説明会動画",
        "電子公告",
      ],
    },
    {
      title: "各種IR情報",
      items: [
        "最新株式情報",
        "東証スケジュール",
        "IRカレンダー",
        "財務・業績情報",
        "よくあるご質問",
        "ディスクロージャーポリシー",
        "免責事項",
      ],
    },
    {
      title: "株主情報",
      items: [
        "株主総会",
        "株主還元率",
        "株主メモ／株式手続きのご案内",
      ],
    },
  ];

  // Additional Links
  const additionalLinks = [
    {
      title: "株主の皆様へ",
      subtitle: "代表のご挨拶",
      href: "#",
    },
    {
      title: "会社の取り組み",
      subtitle: "サステナビリティ",
      href: "#",
    },
    {
      title: "TOWとは",
      subtitle: "COMPANY",
      href: "/company",
    },
  ];

  return (
    <div className="min-h-screen bg-white">
      <Navigation />

      {/* ============================================================
          1. KV — ファーストビュー
          ============================================================ */}
      <section className="pt-32 pb-20 lg:pb-28 bg-[oklch(0.97_0.002_285)]">
        <div className="max-w-[1400px] mx-auto px-5 lg:px-12">
          <div>
            <span className="red-accent-line" />
            <p className="section-label mb-2">IR</p>
            <h1 className="font-display text-4xl lg:text-5xl font-800 text-[oklch(0.15_0.005_285)] mb-4">
              株主・投資家向け情報
            </h1>
            <p className="text-base font-sans-jp text-[oklch(0.55_0.01_285)] max-w-2xl">
              TOWグループの企業情報、財務情報、株主情報を一元的にご提供しています。
            </p>
          </div>
        </div>
      </section>

      {/* ============================================================
          2. 主要IR導線（3カラムカード）
          ============================================================ */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-[1400px] mx-auto px-5 lg:px-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {mainResources.map((resource, index) => (
              <a
                key={index}
                href={resource.href}
                className="group bg-[oklch(0.25_0.08_250)] hover:bg-[oklch(0.35_0.08_250)] text-white p-8 lg:p-10 transition-all duration-300 hover:shadow-lg hover:-translate-y-1 cursor-pointer"
              >
                <div className="text-4xl mb-4">{resource.icon}</div>
                <h3 className="font-display text-lg font-700 mb-2">
                  {resource.title}
                </h3>
                <p className="text-sm font-sans-jp text-white/70 mb-4">
                  {resource.description}
                </p>
                <div className="flex items-center gap-2 text-sm font-display font-600 group-hover:gap-3 transition-all">
                  詳しく見る
                  <ArrowRight size={14} />
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* ============================================================
          3. 最新IRニュース
          ============================================================ */}
      <section className="py-16 lg:py-24 bg-[oklch(0.97_0.002_285)]">
        <div className="max-w-[1400px] mx-auto px-5 lg:px-12">
          <div className="mb-12">
            <span className="red-accent-line" />
            <h2 className="font-display text-3xl lg:text-4xl font-800 text-[oklch(0.15_0.005_285)]">
              最新IRニュース
            </h2>
          </div>

          <div className="space-y-0 mb-12">
            {irNews.map((news, index) => (
              <div
                key={index}
                className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-6 py-5 px-4 border-b border-[oklch(0.88_0.004_285)] hover:bg-white transition-colors group cursor-pointer"
              >
                <span className="text-[0.65rem] font-display text-[oklch(0.55_0.01_285)] whitespace-nowrap font-600">
                  {news.date}
                </span>
                <span className="text-[0.6rem] font-display font-700 tracking-wider px-2 py-0.5 whitespace-nowrap bg-[oklch(0.25_0.08_250)] text-white">
                  {news.category}
                </span>
                <p className="font-sans-jp text-sm text-[oklch(0.25_0.01_285)] group-hover:text-[oklch(0.22_0.008_285)] transition-colors leading-relaxed flex-1">
                  {news.title}
                </p>
                {news.pdf && (
                  <FileText
                    size={16}
                    className="flex-shrink-0 text-[oklch(0.55_0.01_285)] group-hover:text-[oklch(0.22_0.008_285)] transition-colors"
                  />
                )}
              </div>
            ))}
          </div>

          <div className="text-center">
            <Link href="/news">
              <span className="btn-tow-outline inline-flex items-center gap-2">
                IRニュース一覧
                <ArrowRight size={14} />
              </span>
            </Link>
          </div>
        </div>
      </section>

      {/* ============================================================
          4. IR INFORMATION（カテゴリ一覧）
          ============================================================ */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-[1400px] mx-auto px-5 lg:px-12">
          <div className="mb-12">
            <h2 className="font-display text-3xl lg:text-4xl font-800 text-[oklch(0.15_0.005_285)]">
              IR INFORMATION
            </h2>
          </div>

          {/* Main Categories Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            {irCategories.map((category, catIndex) => (
              <div
                key={catIndex}
                className="bg-[oklch(0.25_0.08_250)] hover:bg-[oklch(0.35_0.08_250)] text-white p-8 lg:p-10 transition-all duration-300 hover:shadow-lg hover:-translate-y-1"
              >
                <h3 className="font-display text-lg font-700 mb-6 pb-4 border-b border-white/20">
                  {category.title}
                </h3>
                <ul className="space-y-3">
                  {category.items.map((item, itemIndex) => (
                    <li
                      key={itemIndex}
                      className="text-sm font-sans-jp text-white/80 hover:text-white transition-colors cursor-pointer group flex items-center gap-2"
                    >
                      <span className="text-white/40 group-hover:text-white/60 transition-colors">
                        →
                      </span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Additional Links */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {additionalLinks.map((link, index) => (
              <Link key={index} href={link.href}>
                <div
                  className="bg-[oklch(0.97_0.002_285)] hover:bg-[oklch(0.92_0.004_285)] border border-[oklch(0.88_0.004_285)] p-8 lg:p-10 transition-all duration-300 hover:shadow-md hover:-translate-y-1 cursor-pointer"
                >

                  <p className="font-display text-sm font-700 text-[oklch(0.55_0.01_285)] mb-2 tracking-wider">
                    {link.title}
                  </p>
                  <h4 className="font-display text-lg font-700 text-[oklch(0.15_0.005_285)] group-hover:text-[oklch(0.22_0.008_285)] transition-colors flex items-center gap-2">
                    {link.subtitle}
                    <ArrowRight size={14} />
                  </h4>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
