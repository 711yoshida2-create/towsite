/**
 * PromotionItemsSection Component
 * プロモーション領域の個別項目表示（ピクトグラム付き）
 */

/* ── SVG ピクトグラム定義 ── */
const Pictograms: Record<string, JSX.Element> = {
  // BtoB
  "メディア発表会": (
    <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-8 h-8">
      <rect x="6" y="10" width="36" height="22" rx="2" />
      <line x1="16" y1="38" x2="32" y2="38" />
      <line x1="24" y1="32" x2="24" y2="38" />
      <circle cx="24" cy="21" r="5" />
      <path d="M14 21 Q14 14 24 14 Q34 14 34 21" />
    </svg>
  ),
  "カンファレンス": (
    <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-8 h-8">
      <rect x="4" y="8" width="40" height="26" rx="2" />
      <line x1="4" y1="18" x2="44" y2="18" />
      <circle cx="12" cy="13" r="2" />
      <circle cx="20" cy="13" r="2" />
      <line x1="10" y1="28" x2="38" y2="28" />
      <line x1="10" y1="23" x2="30" y2="23" />
      <line x1="16" y1="34" x2="32" y2="34" />
      <line x1="24" y1="34" x2="24" y2="40" />
    </svg>
  ),
  "周年イベント": (
    <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-8 h-8">
      <circle cx="24" cy="26" r="16" />
      <path d="M24 10 L24 4" />
      <path d="M16 6 Q24 2 32 6" />
      <path d="M24 26 L24 16" />
      <path d="M24 26 L31 20" />
      <circle cx="24" cy="26" r="2" fill="currentColor" />
    </svg>
  ),
  "アワード": (
    <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-8 h-8">
      <path d="M24 6 L27.5 17 L39 17 L29.5 24 L33 35 L24 28 L15 35 L18.5 24 L9 17 L20.5 17 Z" />
      <line x1="18" y1="38" x2="30" y2="38" />
      <line x1="24" y1="35" x2="24" y2="38" />
    </svg>
  ),
  "インナーイベント": (
    <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-8 h-8">
      <circle cx="16" cy="14" r="5" />
      <circle cx="32" cy="14" r="5" />
      <circle cx="24" cy="30" r="5" />
      <line x1="16" y1="19" x2="21" y2="26" />
      <line x1="32" y1="19" x2="27" y2="26" />
      <line x1="19" y1="30" x2="29" y2="30" />
    </svg>
  ),
  // BtoC
  "ポップアップストア": (
    <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-8 h-8">
      <path d="M8 20 L12 8 H36 L40 20" />
      <rect x="8" y="20" width="32" height="20" rx="1" />
      <path d="M8 20 Q24 26 40 20" />
      <rect x="20" y="28" width="8" height="12" />
    </svg>
  ),
  "街頭イベント": (
    <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-8 h-8">
      <circle cx="24" cy="18" r="6" />
      <path d="M24 24 L24 36" />
      <path d="M18 30 L24 28 L30 30" />
      <path d="M10 42 Q24 36 38 42" />
      <path d="M6 16 Q10 8 18 12" />
      <path d="M42 16 Q38 8 30 12" />
    </svg>
  ),
  "サンプリング": (
    <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-8 h-8">
      <rect x="16" y="6" width="16" height="22" rx="3" />
      <path d="M20 28 L16 42 H32 L28 28" />
      <line x1="16" y1="14" x2="32" y2="14" />
      <circle cx="24" cy="10" r="2" />
    </svg>
  ),
  "ファンイベント": (
    <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-8 h-8">
      <path d="M24 10 C24 10 12 16 12 26 C12 32 17 36 24 36 C31 36 36 32 36 26 C36 16 24 10 24 10Z" />
      <path d="M18 22 L22 26 L30 18" />
    </svg>
  ),
  "展示会ブース": (
    <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-8 h-8">
      <rect x="6" y="20" width="36" height="20" />
      <path d="M6 20 L24 8 L42 20" />
      <rect x="14" y="28" width="8" height="12" />
      <rect x="26" y="24" width="10" height="8" />
    </svg>
  ),
  // 統合プロモーション
  "デジタルコンテンツ": (
    <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-8 h-8">
      <rect x="6" y="8" width="36" height="24" rx="2" />
      <line x1="16" y1="38" x2="32" y2="38" />
      <line x1="24" y1="32" x2="24" y2="38" />
      <polyline points="14,26 20,18 26,22 32,14 38,20" />
    </svg>
  ),
  "SNS / インフルエンサー": (
    <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-8 h-8">
      <circle cx="10" cy="24" r="5" />
      <circle cx="38" cy="12" r="5" />
      <circle cx="38" cy="36" r="5" />
      <line x1="15" y1="22" x2="33" y2="14" />
      <line x1="15" y1="26" x2="33" y2="34" />
    </svg>
  ),
  "映像 / 動画": (
    <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-8 h-8">
      <rect x="4" y="12" width="28" height="24" rx="2" />
      <path d="M32 18 L44 12 L44 36 L32 30 Z" />
      <circle cx="18" cy="24" r="5" />
      <polygon points="16,21 16,27 22,24" fill="currentColor" stroke="none" />
    </svg>
  ),
  "PR": (
    <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-8 h-8">
      <path d="M8 14 H40 Q42 14 42 16 V30 Q42 32 40 32 H28 L20 40 V32 H8 Q6 32 6 30 V16 Q6 14 8 14Z" />
      <line x1="14" y1="22" x2="34" y2="22" />
      <line x1="14" y1="27" x2="26" y2="27" />
    </svg>
  ),
  "流通 / 店頭": (
    <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-8 h-8">
      <path d="M6 10 H14 L18 28 H38 L42 16 H18" />
      <circle cx="22" cy="34" r="4" />
      <circle cx="36" cy="34" r="4" />
      <path d="M26 22 L30 18 L34 22" />
    </svg>
  ),
};

export default function PromotionItemsSection() {
  const categories = [
    {
      name: "BtoBイベント",
      description: "企業・ブランドのメッセージをビジネスシーンで最大化する",
      items: [
        "メディア発表会",
        "カンファレンス",
        "周年イベント",
        "アワード",
        "インナーイベント",
      ],
    },
    {
      name: "BtoCイベント",
      description: "生活者とブランドの接点をつくる",
      items: [
        "ポップアップストア",
        "街頭イベント",
        "サンプリング",
        "ファンイベント",
        "展示会ブース",
      ],
    },
    {
      name: "統合プロモーション",
      description: "リアルの体験をデジタル・メディア・コンテンツで拡張する",
      items: [
        "デジタルコンテンツ",
        "SNS / インフルエンサー",
        "映像 / 動画",
        "PR",
        "流通 / 店頭",
      ],
    },
  ];

  return (
    <div className="space-y-8 lg:space-y-10">
      {categories.map((category, catIdx) => (
        <div key={catIdx} className="fade-in-up">
          {/* Category Title and Description */}
          <div className="mb-4 lg:mb-5">
            <h3 className="font-display text-base lg:text-lg font-700 text-[oklch(0.15_0.005_285)] pb-2 border-b-2 border-[oklch(0.22_0.008_285)]">
              {category.name}
            </h3>
            <p className="font-sans-jp text-sm text-[oklch(0.55_0.01_285)] mt-2">
              {category.description}
            </p>
          </div>

          {/* Items Grid with Pictograms */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3 lg:gap-4 stagger-children">
            {category.items.map((item, idx) => (
              <div
                key={idx}
                className="fade-in-up group cursor-pointer flex flex-col items-center justify-center gap-3 rounded-lg border-2 border-[oklch(0.85_0.01_285)] hover:border-[oklch(0.22_0.008_285)] hover:bg-[oklch(0.22_0.008_285)]/5 transition-all duration-300 p-4 py-5"
              >
                {/* Pictogram */}
                <div className="text-[oklch(0.45_0.01_285)] group-hover:text-[oklch(0.22_0.008_285)] transition-colors duration-300">
                  {Pictograms[item] ?? (
                    <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="2" className="w-8 h-8">
                      <circle cx="24" cy="24" r="16" />
                    </svg>
                  )}
                </div>
                {/* Label */}
                <h4 className="font-display text-xs lg:text-sm font-700 text-[oklch(0.15_0.005_285)] group-hover:text-[oklch(0.22_0.008_285)] transition-colors duration-300 text-center leading-tight">
                  {item}
                </h4>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
