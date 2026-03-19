/**
 * TOW Promotion Page
 * Design: Editorial Motion — Service-focused layout with grid and icons
 * Reference: https://www.hakuten.co.jp/service
 */
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Link } from "wouter";
import { ArrowRight, Users, Building2, Zap, TrendingUp } from "lucide-react";

export default function Promotion() {
  const services = [
    {
      id: 1,
      title: "イベント\nプロモーション",
      description: "ブランド認知から顧客体験まで、統合的なイベント企画・制作",
      icon: "🎪",
    },
    {
      id: 2,
      title: "商談会・\nプライベートショー",
      description: "BtoB・BtoCの商機を最大化する専門的な企画・運営",
      icon: "🤝",
    },
    {
      id: 3,
      title: "セミナー・\nカンファレンス",
      description: "知見共有と顧客育成を実現する高品質なセミナー運営",
      icon: "🎤",
    },
    {
      id: 4,
      title: "展示会出展",
      description: "マーケティング成果を最大化する展示会戦略・施工",
      icon: "🏢",
    },
    {
      id: 5,
      title: "ポップアップ\nストア",
      description: "新商品ローンチや期間限定の体験を創造",
      icon: "🛍️",
    },
    {
      id: 6,
      title: "デジタルコンテンツ\n＆マーケティング",
      description: "リアルとデジタルを融合させた統合的なプロモーション",
      icon: "💻",
    },
  ];

  const businessAreas = [
    {
      title: "BtoCマーケティング",
      description: "消費者向けブランド体験の創造",
      icon: <Building2 className="w-12 h-12" />,
      link: "/works",
    },
    {
      title: "BtoBマーケティング",
      description: "企業間の信頼構築と商機創出",
      icon: <Users className="w-12 h-12" />,
      link: "/works",
    },
    {
      title: "行政・自治体関連",
      description: "街づくりと地域活性化への貢献",
      icon: <Zap className="w-12 h-12" />,
      link: "/works",
    },
  ];

  const steps = [
    {
      number: "01",
      title: "認知拡大",
      description: "話題を生み、多くの人にブランドを知ってもらう",
      tactics: ["SNSキャンペーン", "PR", "OOH"],
    },
    {
      number: "02",
      title: "理解・共感",
      description: "ブランドの価値やストーリーを体験として伝える",
      tactics: [
        "リアルイベント × デジタルコンテンツ",
        "映像やインタラクティブ装置で体験を深化",
        "参加型コンテンツ",
      ],
      highlight: true,
    },
    {
      number: "03",
      title: "ファン化",
      description: "接点をつくり続けてブランドに愛着を持ち、継続的な関係へ",
      tactics: ["SNS発信", "SNSキャンペーン", "恒例イベント"],
    },
  ];

  return (
    <div className="min-h-screen bg-white">
      <Navigation />

      {/* ============================================================
          1. ページヘッダー
          ============================================================ */}
      <div className="pt-32 pb-12 bg-[oklch(0.12_0.005_285)]">
        <div className="max-w-[1400px] mx-auto px-5 lg:px-12">
          <p className="section-label text-white/60 mb-3">PROMOTION</p>
          <h1 className="font-display text-5xl lg:text-6xl font-900 text-white">プロモーション</h1>
          <p className="mt-4 text-sm font-sans-jp text-white/50 max-w-lg leading-relaxed">
            TOWは、単なるイベント制作会社ではありません。<br />
            プロモーションを通じて生活者がブランドと出会い、<br />
            共感し、広がっていく体験をつくっている会社です。
          </p>
        </div>
      </div>





      {/* ============================================================
          2. TOWのプロモーションとは
          ============================================================ */}
      <section className="py-20 lg:py-28 bg-white">
        <div className="max-w-[1400px] mx-auto px-5 lg:px-12">
          {/* Section Header */}
          <div className="mb-16 lg:mb-20">
            <h2 className="font-display text-3xl lg:text-4xl font-800 text-[oklch(0.15_0.005_285)] mb-4">
              TOWのプロモーションとは
            </h2>
            <p className="font-sans-jp text-base lg:text-lg text-[oklch(0.35_0.01_285)] max-w-[900px] leading-[1.8]">
              クライアント視点と生活者視点の両方を大切にしながら、<br className="hidden sm:block" />
              イベント・デジタル・コンテンツを横断して体験を設計し、<br className="hidden sm:block" />
              生活者の行動や感情の変化に合わせて効果的なプロモーションを設計・製作します。
            </p>
          </div>

          {/* Three Points Section */}
          <div className="mb-20 lg:mb-28">
            {/* Point 01 */}
            <div className="mb-16 lg:mb-24">
              <div className="flex flex-col lg:flex-row items-center gap-8 lg:gap-12">
                <div className="w-full lg:w-1/2">
                  <div className="mb-6">
                    <span className="font-display text-sm font-700 tracking-wider text-[oklch(0.55_0.01_285)] mr-4">01</span>
                    <span className="font-display text-2xl lg:text-3xl font-800 text-[oklch(0.15_0.005_285)]">人が集まる"場"をつくる</span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <span className="inline-block px-4 py-2 bg-[oklch(0.65_0.06_285)] text-white text-xs rounded-full font-sans-jp">プロジェクト補助・管理</span>
                    <span className="inline-block px-4 py-2 bg-[oklch(0.65_0.06_285)] text-white text-xs rounded-full font-sans-jp">展示会</span>
                    <span className="inline-block px-4 py-2 bg-[oklch(0.65_0.06_285)] text-white text-xs rounded-full font-sans-jp">カンファレンス</span>
                    <span className="inline-block px-4 py-2 bg-[oklch(0.65_0.06_285)] text-white text-xs rounded-full font-sans-jp">街頭イベント</span>
                    <span className="inline-block px-4 py-2 bg-[oklch(0.65_0.06_285)] text-white text-xs rounded-full font-sans-jp">ポップアップ</span>
                    <span className="inline-block px-4 py-2 bg-[oklch(0.65_0.06_285)] text-white text-xs rounded-full font-sans-jp">ブランド施設</span>
                    <span className="inline-block px-4 py-2 bg-[oklch(0.65_0.06_285)] text-white text-xs rounded-full font-sans-jp">自治体イベント</span>
                  </div>
                </div>
                <div className="w-full lg:w-1/2">
                  <img src="/tow_point_01.webp" alt="人が集まる場をつくる" className="w-full h-auto object-contain" />
                </div>
              </div>
            </div>

            {/* Point 02 */}
            <div className="mb-16 lg:mb-24">
              <div className="flex flex-col lg:flex-row-reverse items-center gap-8 lg:gap-12">
                <div className="w-full lg:w-1/2">
                  <div className="mb-6">
                    <span className="font-display text-sm font-700 tracking-wider text-[oklch(0.55_0.01_285)] mr-4">02</span>
                    <span className="font-display text-2xl lg:text-3xl font-800 text-[oklch(0.15_0.005_285)]">リアルを拡張する</span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <span className="inline-block px-4 py-2 bg-[oklch(0.65_0.06_285)] text-white text-xs rounded-full font-sans-jp">ハイブリッド配信イベント</span>
                    <span className="inline-block px-4 py-2 bg-[oklch(0.65_0.06_285)] text-white text-xs rounded-full font-sans-jp">XR</span>
                    <span className="inline-block px-4 py-2 bg-[oklch(0.65_0.06_285)] text-white text-xs rounded-full font-sans-jp">インタラクティブ装置</span>
                  </div>
                </div>
                <div className="w-full lg:w-1/2">
                  <img src="/tow_point_02.webp" alt="リアルを拡張する" className="w-full h-auto object-contain" />
                </div>
              </div>
            </div>

            {/* Point 03 */}
            <div>
              <div className="flex flex-col lg:flex-row items-center gap-8 lg:gap-12">
                <div className="w-full lg:w-1/2">
                  <div className="mb-6">
                    <span className="font-display text-sm font-700 tracking-wider text-[oklch(0.55_0.01_285)] mr-4">03</span>
                    <span className="font-display text-2xl lg:text-3xl font-800 text-[oklch(0.15_0.005_285)]">体験を社会に広げる</span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <span className="inline-block px-4 py-2 bg-[oklch(0.65_0.06_285)] text-white text-xs rounded-full font-sans-jp">SNS運用</span>
                    <span className="inline-block px-4 py-2 bg-[oklch(0.65_0.06_285)] text-white text-xs rounded-full font-sans-jp">オウンドメディア</span>
                    <span className="inline-block px-4 py-2 bg-[oklch(0.65_0.06_285)] text-white text-xs rounded-full font-sans-jp">デジタルコンテンツ</span>
                    <span className="inline-block px-4 py-2 bg-[oklch(0.65_0.06_285)] text-white text-xs rounded-full font-sans-jp">オンライン動画</span>
                    <span className="inline-block px-4 py-2 bg-[oklch(0.65_0.06_285)] text-white text-xs rounded-full font-sans-jp">TVCM</span>
                  </div>
                </div>
                <div className="w-full lg:w-1/2">
                  <img src="/tow_point_03.webp" alt="体験を社会に広げる" className="w-full h-auto object-contain" />
                </div>
              </div>
            </div>
          </div>

          {/* Steps Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-6">
            {steps.map((step, index) => (
              <div key={index} className="relative">
                {/* Step Card */}
                <div
                  className={`relative p-8 lg:p-10 transition-all duration-300 ${
                    step.highlight
                      ? "bg-[oklch(0.97_0.002_285)] border-2 border-[oklch(0.22_0.008_285)]"
                      : "bg-white border border-[oklch(0.88_0.004_285)]"
                  }`}
                >


                  {/* Title */}
                  <h3 className="font-display text-2xl lg:text-xl font-800 text-[oklch(0.15_0.005_285)] mb-4">
                    {step.title}
                  </h3>

                  {/* Description */}
                  <p className="font-sans-jp text-sm lg:text-base text-[oklch(0.35_0.01_285)] leading-[1.7] mb-6">
                    {step.description}
                  </p>

                  {/* Tactics */}
                  <div className="space-y-2">
                    {step.tactics.map((tactic, tacticIndex) => (
                      <div
                        key={tacticIndex}
                        className="flex items-start gap-2 font-sans-jp text-xs lg:text-sm text-[oklch(0.55_0.01_285)]"
                      >
                        <span className="text-[oklch(0.22_0.008_285)] font-bold mt-0.5">
                          /
                        </span>
                        <span>{tactic}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Arrow Connector (PC only) */}
                {index < steps.length - 1 && (
                  <div className="hidden lg:flex absolute -right-8 top-1/2 transform -translate-y-1/2 items-center justify-center w-16 h-16">
                    <div className="w-8 h-0.5 bg-[oklch(0.22_0.008_285)]" />
                    <div className="absolute right-0 w-2 h-2 bg-[oklch(0.22_0.008_285)] transform rotate-45" />
                  </div>
                )}

                {/* Step Connector (SP only) */}
                {index < steps.length - 1 && (
                  <div className="lg:hidden flex justify-center my-4">
                    <div className="w-0.5 h-8 bg-[oklch(0.22_0.008_285)]" />
                  </div>
                )}
              </div>
            ))}
          </div>


        </div>
      </section>

      {/* ============================================================
          3. プロモーション領域
          ============================================================ */}
      <section className="py-20 lg:py-28 bg-white">
        <div className="max-w-[1400px] mx-auto px-5 lg:px-12">
          {/* Section Header */}
          <div className="mb-16 lg:mb-20">
            <h2 className="font-display text-3xl lg:text-4xl font-800 text-[oklch(0.15_0.005_285)] mb-4">
              プロモーション領域
            </h2>
          </div>

          {/* BtoB Event */}
          <div className="mb-20">
            <div className="flex items-center gap-4 mb-6 pb-4 border-b-2 border-[oklch(0.22_0.008_285)]">
              <h3 className="font-display text-2xl lg:text-3xl font-700 text-[oklch(0.15_0.005_285)]">
                BtoBイベント
              </h3>
            </div>
            <p className="font-sans-jp text-sm lg:text-base text-[oklch(0.35_0.01_285)] mb-8 leading-[1.7]">
              企業・ブランドのメッセージをビジネスシーンで最大化する
            </p>
            <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
              <div className="border border-[oklch(0.55_0.01_285)] p-6 text-center hover:bg-[oklch(0.97_0.002_285)] transition-all duration-300 cursor-pointer">
                <p className="font-display text-base lg:text-lg font-600 text-[oklch(0.15_0.005_285)]">
                  メディア発表会
                </p>
              </div>
              <div className="border border-[oklch(0.55_0.01_285)] p-6 text-center hover:bg-[oklch(0.97_0.002_285)] transition-all duration-300 cursor-pointer">
                <p className="font-display text-base lg:text-lg font-600 text-[oklch(0.15_0.005_285)]">
                  カンファレンス
                </p>
              </div>
              <div className="border border-[oklch(0.55_0.01_285)] p-6 text-center hover:bg-[oklch(0.97_0.002_285)] transition-all duration-300 cursor-pointer">
                <p className="font-display text-base lg:text-lg font-600 text-[oklch(0.15_0.005_285)]">
                  周年イベント
                </p>
              </div>
              <div className="border border-[oklch(0.55_0.01_285)] p-6 text-center hover:bg-[oklch(0.97_0.002_285)] transition-all duration-300 cursor-pointer">
                <p className="font-display text-base lg:text-lg font-600 text-[oklch(0.15_0.005_285)]">
                  アワード
                </p>
              </div>
              <div className="border border-[oklch(0.55_0.01_285)] p-6 text-center hover:bg-[oklch(0.97_0.002_285)] transition-all duration-300 cursor-pointer">
                <p className="font-display text-base lg:text-lg font-600 text-[oklch(0.15_0.005_285)]">
                  インナーイベント
                </p>
              </div>
            </div>
          </div>

          {/* BtoC Event */}
          <div className="mb-20">
            <div className="flex items-center gap-4 mb-6 pb-4 border-b-2 border-[oklch(0.22_0.008_285)]">
              <h3 className="font-display text-2xl lg:text-3xl font-700 text-[oklch(0.15_0.005_285)]">
                BtoCイベント
              </h3>
            </div>
            <p className="font-sans-jp text-sm lg:text-base text-[oklch(0.35_0.01_285)] mb-8 leading-[1.7]">
              生活者とブランドの接点をつくる
            </p>
            <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
              <div className="border border-[oklch(0.55_0.01_285)] p-6 text-center hover:bg-[oklch(0.97_0.002_285)] transition-all duration-300 cursor-pointer">
                <p className="font-display text-base lg:text-lg font-600 text-[oklch(0.15_0.005_285)]">
                  ポップアップストア
                </p>
              </div>
              <div className="border border-[oklch(0.55_0.01_285)] p-6 text-center hover:bg-[oklch(0.97_0.002_285)] transition-all duration-300 cursor-pointer">
                <p className="font-display text-base lg:text-lg font-600 text-[oklch(0.15_0.005_285)]">
                  街頭イベント
                </p>
              </div>
              <div className="border border-[oklch(0.55_0.01_285)] p-6 text-center hover:bg-[oklch(0.97_0.002_285)] transition-all duration-300 cursor-pointer">
                <p className="font-display text-base lg:text-lg font-600 text-[oklch(0.15_0.005_285)]">
                  サンプリング
                </p>
              </div>
              <div className="border border-[oklch(0.55_0.01_285)] p-6 text-center hover:bg-[oklch(0.97_0.002_285)] transition-all duration-300 cursor-pointer">
                <p className="font-display text-base lg:text-lg font-600 text-[oklch(0.15_0.005_285)]">
                  ファンイベント
                </p>
              </div>
              <div className="border border-[oklch(0.55_0.01_285)] p-6 text-center hover:bg-[oklch(0.97_0.002_285)] transition-all duration-300 cursor-pointer">
                <p className="font-display text-base lg:text-lg font-600 text-[oklch(0.15_0.005_285)]">
                  展示会ブース
                </p>
              </div>
            </div>
          </div>

          {/* Integrated Promotion */}
          <div className="mb-12">
            <div className="flex items-center gap-4 mb-6 pb-4 border-b-2 border-[oklch(0.22_0.008_285)]">
              <h3 className="font-display text-2xl lg:text-3xl font-700 text-[oklch(0.15_0.005_285)]">
                統合プロモーション
              </h3>
            </div>
            <p className="font-sans-jp text-sm lg:text-base text-[oklch(0.35_0.01_285)] mb-8 leading-[1.7]">
              リアルの体験をデジタル・メディア・コンテンツで拡張する
            </p>
            <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
              <div className="border border-[oklch(0.55_0.01_285)] p-6 text-center hover:bg-[oklch(0.97_0.002_285)] transition-all duration-300 cursor-pointer">
                <p className="font-display text-base lg:text-lg font-600 text-[oklch(0.15_0.005_285)]">
                  デジタルコンテンツ
                </p>
              </div>
              <div className="border border-[oklch(0.55_0.01_285)] p-6 text-center hover:bg-[oklch(0.97_0.002_285)] transition-all duration-300 cursor-pointer">
                <p className="font-display text-base lg:text-lg font-600 text-[oklch(0.15_0.005_285)]">
                  SNS / インフルエンサー
                </p>
              </div>
              <div className="border border-[oklch(0.55_0.01_285)] p-6 text-center hover:bg-[oklch(0.97_0.002_285)] transition-all duration-300 cursor-pointer">
                <p className="font-display text-base lg:text-lg font-600 text-[oklch(0.15_0.005_285)]">
                  映像 / 動画
                </p>
              </div>
              <div className="border border-[oklch(0.55_0.01_285)] p-6 text-center hover:bg-[oklch(0.97_0.002_285)] transition-all duration-300 cursor-pointer">
                <p className="font-display text-base lg:text-lg font-600 text-[oklch(0.15_0.005_285)]">
                  PR
                </p>
              </div>
              <div className="border border-[oklch(0.55_0.01_285)] p-6 text-center hover:bg-[oklch(0.97_0.002_285)] transition-all duration-300 cursor-pointer">
                <p className="font-display text-base lg:text-lg font-600 text-[oklch(0.15_0.005_285)]">
                  流通 / 店頭
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================
          4. プロフェッショナルなチームで向き合う
          ============================================================ */}
      <section className="py-20 lg:py-28 bg-[oklch(0.97_0.002_285)]">
        <div className="max-w-[1400px] mx-auto px-5 lg:px-12">
          {/* Section Header */}
          <div className="mb-16 lg:mb-20">
            <h2 className="font-display text-3xl lg:text-4xl font-800 text-[oklch(0.15_0.005_285)] mb-4">
              プロフェッショナルなチームで向き合う
            </h2>
          </div>

          {/* Content */}
          <div className="max-w-[900px]">
            <p className="font-sans-jp text-base lg:text-lg text-[oklch(0.35_0.01_285)] mb-8 leading-[1.8]">
              企画を考えるプランナー、全体の統括を行うプロデューサー、デジタル領域に専門性があるデジタルアクティベーションプロデューサーなど、それぞれ専門分野を持つメンバーが一貫した製作推進を行います。
            </p>
            <p className="font-sans-jp text-base lg:text-lg text-[oklch(0.35_0.01_285)] leading-[1.8]">
              さらに、TOWグループの映像製作のMOTTOやデジタル領域のQeticと連携することでチームで向き合いながらクオリティの高いアウトプットを生み出しています。
            </p>
          </div>
        </div>
      </section>

      {/* ============================================================
          5. CTA — WORKSへの導線
          ============================================================ */}
      <section className="py-16 lg:py-20 bg-[oklch(0.97_0.002_285)]">
        <div className="max-w-[1400px] mx-auto px-5 lg:px-12 text-center">
          <p className="font-sans-jp text-base text-[oklch(0.55_0.01_285)] mb-6">
            TOWのプロモーション実績をご覧ください
          </p>
          <Link href="/works">
            <span className="btn-tow-outline inline-flex items-center gap-2">
              実績を見る
              <ArrowRight size={14} />
            </span>
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
}
