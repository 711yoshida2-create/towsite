/**
 * PromotionSection Component
 * プロモーション領域セクション
 */

export default function PromotionSection() {
  const promotionCategories = [
    {
      title: "[ BtoBイベント ]",
      image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663322998013/XCdsSzcUabR5RUjUbpJCCa/btob-event-custom_68240b6f.jpg",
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
      image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663322998013/XCdsSzcUabR5RUjUbpJCCa/btoc-event-926UfpYJnk7PQdzFeRN4xr.webp",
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
      image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663322998013/XCdsSzcUabR5RUjUbpJCCa/integrated-promotion-custom_108257ca.jpg",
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
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-6 stagger-children">
      {promotionCategories.map((category, idx) => (
        <div
          key={idx}
          className="fade-in-up group cursor-pointer overflow-hidden rounded-lg border-2 border-[oklch(0.85_0.01_285)] hover:border-[oklch(0.22_0.008_285)] transition-all duration-300"
        >
          {/* Image Container */}
          <div className="relative h-48 lg:h-56 overflow-hidden bg-[oklch(0.85_0.01_285)]">
            <img
              src={category.image}
              alt={category.title}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            />
            {/* Dark Overlay */}
            <div className="absolute inset-0 bg-black/20 group-hover:bg-black/30 transition-colors duration-300" />
          </div>

          {/* Content Container */}
          <div className="p-6 lg:p-5">
            <h3 className="font-display text-lg lg:text-base font-700 text-[oklch(0.15_0.005_285)] mb-4 group-hover:text-[oklch(0.22_0.008_285)] transition-colors duration-300">
              {category.title}
            </h3>
            <ul className="space-y-2">
              {category.items.map((item) => (
                <li
                  key={item}
                  className="text-sm lg:text-xs font-sans-jp text-[oklch(0.55_0.01_285)] group-hover:text-[oklch(0.22_0.008_285)] transition-colors duration-300"
                >
                  <span className="inline-block">• {item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      ))}
    </div>
  );
}
