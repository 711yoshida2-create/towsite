/**
 * SolutionSection Component
 * 何ができる会社かセクション
 */
import { Link } from "wouter";
import { ArrowRight } from "lucide-react";
import PromotionItemsSection from "./PromotionItemsSection";
import RealEntertainmentSection from "./RealEntertainmentSection";

export default function SolutionSection() {
  const promotionCategories = [
    {
      title: "[ BtoBイベント ]",
      items: [
        "メディア発表会",
        "カンファレンス",
        "周年イベント",
        "アワード",
        "インナーイベント",
      ],
    },
    {
      title: "[ BtoCイベント ]",
      items: [
        "ポップアップストア",
        "街頭イベント",
        "サンプリング",
        "ファンイベント",
        "展示会ブース",
      ],
    },
    {
      title: "[ 統合プロモーション ]",
      items: [
        "デジタルコンテンツ",
        "SNS / インフルエンサー",
        "映像 / 動画",
        "PR",
        "流通 / 店頭",
      ],
    },
  ];

  const realEntertainmentCategories = [
    {
      title: "IPコンテンツ",
      items: [
        "商品・ブランドを価値をIPコンテンツで最大化",
      ],
    },
    {
      title: "音楽",
      items: [
        "音楽文脈で商品ブランドの価値を最大化",
      ],
    },
    {
      title: "スポーツ",
      items: [
        "スポーツ文脈で商品・ブランドの価値を最大化",
      ],
    },
    {
      title: "食",
      items: [
        "飲食提供と出展料で収益化を目指す興行型イベント",
      ],
    },
    {
      title: "都市／商業施設",
      items: [
        "街・都市を巻き込み商品・ブランドの価値を最大化",
      ],
    },
  ];

  return (
    <section className="py-20 lg:py-28 bg-white">
      <div className="max-w-[1400px] mx-auto px-5 lg:px-12">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12 fade-in-up">
          <div>
            <span className="red-accent-line" />
            <p className="section-label mb-2">SOLUTION</p>
            <h2 className="font-display text-3xl lg:text-4xl font-800 text-[oklch(0.15_0.005_285)]">
              TOWのソリューション
            </h2>
            <div className="mt-4 inline-block">
              <span className="inline-block px-4 py-2 bg-[oklch(0.22_0.008_285)] text-white font-display text-sm lg:text-base font-700 tracking-wider">
                プロモーション領域
              </span>
            </div>
            <p className="text-sm font-sans-jp text-[oklch(0.55_0.01_285)] mt-4 leading-relaxed max-w-2xl">
              ブランドと人をつなぐ体験を、
              <br className="hidden sm:block" />
              イベント・デジタル・コンテンツを横断して設計します。
            </p>
          </div>

        </div>

        {/* Promotion Categories Grid */}
        <div className="mb-12 lg:mb-16">
          <PromotionItemsSection />
        </div>

        {/* Promotion CTA Button */}
        <div className="text-center mb-16 lg:mb-24 fade-in-up">
          <Link href="/promotion">
            <span className="btn-tow-outline inline-flex items-center gap-2">
              詳しく見る
              <ArrowRight size={14} />
            </span>
          </Link>
        </div>

        {/* Real Entertainment Section */}
        <div className="border-t-2 border-[oklch(0.85_0.01_285)] pt-16 lg:pt-24">
          <div className="mb-12 fade-in-up">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6 mb-8">
              <div>
                <div className="mt-4 inline-block mb-4">
                  <span className="inline-block px-4 py-2 bg-[oklch(0.22_0.008_285)] text-white font-display text-sm lg:text-base font-700 tracking-wider">
                    リアルエンタメ領域
                  </span>
                </div>
                <p className="text-sm font-sans-jp text-[oklch(0.55_0.01_285)] leading-relaxed max-w-3xl">
                  マーケティング発想とエンターテインメント発想を掛け合わせ、
                  <br className="hidden sm:block" />
                  クライアントの成果と生活者の感動、共感、ワクワクの双方を実現したリアル体験をプロデュース。
                </p>
              </div>

            </div>
          </div>

          {/* Real Entertainment Categories Grid */}
          <RealEntertainmentSection />
        </div>

        {/* Real Entertainment CTA Buttons */}
        <div className="text-center mt-12 lg:mt-16 fade-in-up flex flex-col items-center justify-center gap-4">
          <Link href="/real-entertainment">
            <span className="btn-tow-outline inline-flex items-center gap-2">
              詳しく見る
              <ArrowRight size={14} />
            </span>
          </Link>
          <Link href="/contact">
            <span className="inline-flex items-center gap-2 px-8 py-3 bg-[#C8102E] text-white font-display text-sm font-700 tracking-wider hover:bg-[#a00d25] transition-colors duration-200">
              お仕事のご依頼はこちら
              <ArrowRight size={14} />
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
}
