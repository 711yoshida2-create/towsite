import { useState } from "react";
import { Link } from "wouter";
import { ChevronDown, ArrowRight } from "lucide-react";
import Footer from "@/components/Footer";
import Navigation from "@/components/Navigation";

export default function Promotion() {
  const [expandedCategory, setExpandedCategory] = useState<string | null>(null);

  const categories = [
    {
      id: "area",
      title: "領域から選ぶ",
      items: [
        "メディア発表会",
        "カンファレンス",
        "周年イベント",
        "アワード",
        "インナーイベント",
        "ポップアップストア",
        "街頭イベント",
        "サンプリング",
        "ファンイベント",
        "展示会ブース",
        "デジタルコンテンツ",
        "キャスティング",
        "キャンペーン",
        "プランニング",
        "施工",
        "演出",
        "テクニカル",
        "運営",
        "空間デザイン",
        "プロダクトデザイン",
        "グラフィックデザイン",
        "WEBサイト制作",
        "SNS拡散",
        "印刷",
        "ノベルティ",
        "店頭ツール",
        "事務局",
        "メディアプロモート",
        "協賛/タイアップコーディネート",
        "インタラクティブ",
        "XR",
        "AI活用",
        "SNSプロモーション",
        "PR",
        "配信",
        "番組制作",
        "アートディレクション",
        "システム開発",
        "データ活用",
      ],
    },
    {
      id: "marketing",
      title: "マーケ課題から選ぶ",
      items: [
        "ブランド認知向上",
        "新商品ローンチ",
        "ファンコミュニティ",
        "話題化",
        "SNS拡散",
        "顧客体験向上",
        "若年層アプローチ",
      ],
    },
    {
      id: "management",
      title: "経営課題から選ぶ",
      items: [
        "採用ブランディング",
        "インナーブランディング",
        "周年施策",
        "DX推進",
        "企業価値向上",
      ],
    },
    {
      id: "freeword",
      title: "フリーワード",
      items: [
        "体験デザイン",
        "プランニング",
        "サステナビリティ",
        "プロモーション",
        "リアルエンターテインメント",
        "教育",
        "地域活性化",
        "カルチャー",
      ],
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
      <div className="pt-28 pb-10 bg-[oklch(0.12_0.005_285)]">
        <div className="max-w-[1400px] mx-auto px-5 lg:px-12">
          <p className="section-label text-white/60 mb-3">PROMOTION</p>
          <h1 className="font-display text-5xl lg:text-6xl font-900 text-white">プロモーション</h1>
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
            <p className="font-sans-jp text-base lg:text-lg text-[oklch(0.35_0.01_285)] max-w-[900px] leading-[1.8] mb-8">
              クライアント視点と生活者視点の両方を大切にしながら、<br className="hidden sm:block" />
              生活者の行動や感情の変化に合わせてリアル・デジタルを横断した<br className="hidden sm:block" />
              効果的なプロモーションを設計・制作します。
            </p>
          </div>

          {/* Three Points Section */}
          <div className="mb-20 lg:mb-28">
            {/* Point 01 */}
            <div className="mb-16 lg:mb-24">
              <div className="flex flex-col lg:flex-row items-center gap-8 lg:gap-12">
                <div className="w-full lg:w-1/2">
                  <div className="mb-8">
                    <span className="font-display text-sm font-700 tracking-wider text-[oklch(0.55_0.01_285)] mr-4">01</span>
                    <span className="font-display text-2xl lg:text-3xl font-800 text-[oklch(0.15_0.005_285)]">人が集まる"場"をつくる</span>
                  </div>
                  
                  {/* BtoB Events */}
                  <div className="mb-6">
                    <h4 className="font-display text-sm font-700 text-[oklch(0.15_0.005_285)] mb-3">BtoBイベント</h4>
                    <div className="flex flex-wrap gap-2">
                      <span className="inline-block px-4 py-2 bg-[oklch(0.65_0.06_285)] text-white text-xs rounded-full font-sans-jp">メディア発表会</span>
                      <span className="inline-block px-4 py-2 bg-[oklch(0.65_0.06_285)] text-white text-xs rounded-full font-sans-jp">カンファレンス</span>
                      <span className="inline-block px-4 py-2 bg-[oklch(0.65_0.06_285)] text-white text-xs rounded-full font-sans-jp">周年イベント</span>
                      <span className="inline-block px-4 py-2 bg-[oklch(0.65_0.06_285)] text-white text-xs rounded-full font-sans-jp">アワード</span>
                      <span className="inline-block px-4 py-2 bg-[oklch(0.65_0.06_285)] text-white text-xs rounded-full font-sans-jp">インナーイベント</span>
                    </div>
                  </div>
                  
                  {/* BtoC Events */}
                  <div>
                    <h4 className="font-display text-sm font-700 text-[oklch(0.15_0.005_285)] mb-3">BtoCイベント</h4>
                    <div className="flex flex-wrap gap-2">
                      <span className="inline-block px-4 py-2 bg-[oklch(0.65_0.06_285)] text-white text-xs rounded-full font-sans-jp">ポップアップストア</span>
                      <span className="inline-block px-4 py-2 bg-[oklch(0.65_0.06_285)] text-white text-xs rounded-full font-sans-jp">街頭イベント</span>
                      <span className="inline-block px-4 py-2 bg-[oklch(0.65_0.06_285)] text-white text-xs rounded-full font-sans-jp">サンプリング</span>
                      <span className="inline-block px-4 py-2 bg-[oklch(0.65_0.06_285)] text-white text-xs rounded-full font-sans-jp">ファンイベント</span>
                      <span className="inline-block px-4 py-2 bg-[oklch(0.65_0.06_285)] text-white text-xs rounded-full font-sans-jp">展示会ブース</span>
                    </div>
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
                    <span className="inline-block px-4 py-2 bg-[oklch(0.65_0.06_285)] text-white text-xs rounded-full font-sans-jp">PR</span>
                    <span className="inline-block px-4 py-2 bg-[oklch(0.65_0.06_285)] text-white text-xs rounded-full font-sans-jp">インフルエンサー</span>
                  </div>
                </div>
                <div className="w-full lg:w-1/2">
                  <img src="/tow_point_03.webp" alt="体験を社会に広げる" className="w-full h-auto object-contain" />
                </div>
              </div>
            </div>
          </div>


        </div>
      </section>


      {/* ============================================================
          4a. リアル領域の強み
          ============================================================ */}
      <section className="py-20 lg:py-28 bg-white">
        <div className="max-w-[1400px] mx-auto px-5 lg:px-12">
          <div className="mb-6 lg:mb-8">
            <h2 className="font-display text-3xl lg:text-4xl font-800 text-[oklch(0.15_0.005_285)] mb-0">
              リアル領域の強み
            </h2>
          </div>
          {/* コンテンツは後日追加予定 */}
          <div className="min-h-[200px] flex items-center justify-center border-2 border-dashed border-[oklch(0.80_0.004_285)] rounded-lg">
            <p className="font-sans-jp text-sm text-[oklch(0.65_0.01_285)]">コンテンツ準備中</p>
          </div>
        </div>
      </section>

      {/* ============================================================
          4b. デジタル領域の強み
          ============================================================ */}
      <section className="py-20 lg:py-28 bg-[oklch(0.97_0.002_285)]">
        <div className="max-w-[1400px] mx-auto px-5 lg:px-12">
          <div className="mb-6 lg:mb-8">
            <h2 className="font-display text-3xl lg:text-4xl font-800 text-[oklch(0.15_0.005_285)] mb-0">
              デジタル領域の強み
            </h2>
          </div>
          {/* コンテンツは後日追加予定 */}
          <div className="min-h-[200px] flex items-center justify-center border-2 border-dashed border-[oklch(0.80_0.004_285)] rounded-lg">
            <p className="font-sans-jp text-sm text-[oklch(0.65_0.01_285)]">コンテンツ準備中</p>
          </div>
        </div>
      </section>

      {/* ============================================================
          4. プロフェッショナルなチームで向き合う
          ============================================================ */}
      <section className="py-20 lg:py-28 bg-[oklch(0.97_0.002_285)]">
        <div className="max-w-[1400px] mx-auto px-5 lg:px-12">
          {/* Section Header */}
          <div className="mb-6 lg:mb-8">
            <h2 className="font-display text-3xl lg:text-4xl font-800 text-[oklch(0.15_0.005_285)] mb-0">
              プロフェッショナルなチームで向き合う
            </h2>
          </div>

          {/* Content — 2 column layout */}
          <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16">
            <div className="w-full lg:w-1/2">
              <p className="font-sans-jp text-base lg:text-lg text-[oklch(0.35_0.01_285)] mb-8 leading-[1.8]">
                企画を考えるプランナー、全体の統括を行うプロデューサー、デジタル領域に専門性があるデジタルアクティベーションプロデューサーなど、それぞれ専門分野を持つメンバーが一貫した製作推進を行います。
              </p>
              <p className="font-sans-jp text-base lg:text-lg text-[oklch(0.35_0.01_285)] leading-[1.8]">
                さらに、TOWグループの映像製作のMOTTOやデジタル領域のQeticと連携することでチームで向き合いながらクオリティの高いアウトプットを生み出しています。
              </p>
            </div>
            <div className="w-full lg:w-1/2 flex justify-center">
              <img
                src="/tow_group_diagram.png"
                alt="TOWグループ構成図"
                className="w-full max-w-[480px] h-auto object-contain"
              />
            </div>
          </div>
        </div>
      </section>


      {/* ============================================================
          5. WORKS
          ============================================================ */}
      <section className="py-20 lg:py-28 bg-white">
        <div className="max-w-[1400px] mx-auto px-5 lg:px-12">
          <div className="mb-10 lg:mb-12">
            <h2 className="font-display text-3xl lg:text-4xl font-800 text-[oklch(0.15_0.005_285)]">
              WORKS
            </h2>
          </div>
          <img
            src="/promotion_works_grid.png"
            alt="WORKS 実績一覧"
            className="w-full h-auto object-contain mb-12"
          />
          <div className="text-center">
            <Link href="/works">
              <span className="btn-tow-outline inline-flex items-center gap-2">
                WORKSを見る
                <ArrowRight size={14} />
              </span>
            </Link>
          </div>
        </div>
      </section>

      {/* ============================================================
          6. イベント・プロモーション制作の流れ
          ============================================================ */}
      <section className="py-20 lg:py-28 bg-[oklch(0.97_0.002_285)]">
        <div className="max-w-[1400px] mx-auto px-5 lg:px-12">
          <div className="mb-10 lg:mb-12">
            <h2 className="font-display text-3xl lg:text-4xl font-800 text-[oklch(0.15_0.005_285)]">
              イベント・プロモーション制作の流れ
            </h2>
          </div>
          <img
            src="/promotion_process.png"
            alt="イベント・プロモーション制作の流れ"
            className="w-full h-auto object-contain"
          />
        </div>
      </section>

      {/* ============================================================
          7. 体験デザイン図 + 説明文
          ============================================================ */}
      <section className="py-20 lg:py-28 bg-white">
        <div className="max-w-[1400px] mx-auto px-5 lg:px-12">
          <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16">
            {/* 説明文 */}
            <div className="w-full lg:w-1/2">
              <p className="font-sans-jp text-base lg:text-lg text-[oklch(0.35_0.01_285)] leading-[1.9] mb-6">
                TOWグループは、体験デザインを起点にプロモーションとリアルエンターテインメントを横断するエクスペリエンス・パートナーです。
              </p>
              <p className="font-sans-jp text-base lg:text-lg text-[oklch(0.35_0.01_285)] leading-[1.9] mb-6">
                クライアントのブランド価値向上と事業成長に貢献するプロモーション領域と、生活者の共感・感動・ワクワクを生み出すリアルエンターテインメント領域。
              </p>
              <p className="font-sans-jp text-base lg:text-lg text-[oklch(0.35_0.01_285)] leading-[1.9] mb-10">
                二つの領域が互いに相乗効果を生むことで、クライアントの成果と生活者の感動、共感、ワクワクの双方を実現したリアル体験をプロデュースします。
              </p>
              {/* 導線ボタン */}
              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="/real-entertainment">
                  <span className="btn-tow-outline inline-flex items-center gap-2">
                    REAL ENTERTAINMENTの詳細を見る
                    <ArrowRight size={14} />
                  </span>
                </Link>
                <Link href="/contact">
                  <span className="inline-flex items-center gap-2 px-6 py-3 bg-[oklch(0.50_0.22_25)] text-white font-sans-jp text-sm font-600 tracking-wide hover:bg-[oklch(0.44_0.22_25)] transition-colors">
                    お仕事のご依頼はこちら
                    <ArrowRight size={14} />
                  </span>
                </Link>
              </div>
            </div>
            {/* 画像 */}
            <div className="w-full lg:w-1/2 flex justify-center">
              <img
                src="/promotion_experience_design.png"
                alt="体験デザイン図"
                className="w-full max-w-[480px] h-auto object-contain"
              />
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
