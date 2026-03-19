/**
 * RealEntertainmentSection Component
 * リアルエンタメ領域セクション
 */

export default function RealEntertainmentSection() {
  const realEntertainmentCategories = [
    {
      title: "IPコンテンツ",
      desc: "商品・ブランドを価値をIPコンテンツで最大化",
      image: "/real-ip-content.jpg",
    },
    {
      title: "音楽",
      desc: "音楽文脈で商品ブランドの価値を最大化",
      image: "/real-music-event.png",
    },
    {
      title: "スポーツ",
      desc: "スポーツ文脈で商品・ブランドの価値を最大化",
      image: "/real-sports-event.webp",
    },
    {
      title: "食",
      desc: "飲食提供と出展料で収益化を目指す興行型イベント",
      image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663322998013/XCdsSzcUabR5RUjUbpJCCa/food-event-F7nQpzWbE84Mrdw8cFwn5z.webp",
    },
    {
      title: "都市／商業施設",
      desc: "街・都市を巻き込み商品・ブランドの価値を最大化",
      image: "/real-urban-event.png",
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6 lg:gap-4 stagger-children">
      {realEntertainmentCategories.map((category, idx) => (
        <div
          key={idx}
          className="fade-in-up group cursor-pointer overflow-hidden rounded-lg border-2 border-[oklch(0.85_0.01_285)] hover:border-[oklch(0.22_0.008_285)] transition-all duration-300"
        >
          {/* Image Container */}
          <div className="relative h-40 lg:h-48 overflow-hidden bg-[oklch(0.85_0.01_285)]">
            <img
              src={category.image}
              alt={category.title}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            />
            {/* Dark Overlay */}
            <div className="absolute inset-0 bg-black/20 group-hover:bg-black/30 transition-colors duration-300" />
          </div>

          {/* Content Container */}
          <div className="p-5 lg:p-4">
            <h4 className="font-display text-lg lg:text-base font-700 text-[oklch(0.15_0.005_285)] mb-3 group-hover:text-[oklch(0.22_0.008_285)] transition-colors duration-300">
              {category.title}
            </h4>
            <p className="text-xs lg:text-xs font-sans-jp text-[oklch(0.55_0.01_285)] leading-relaxed group-hover:text-[oklch(0.22_0.008_285)] transition-colors duration-300">
              {category.desc}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
}
