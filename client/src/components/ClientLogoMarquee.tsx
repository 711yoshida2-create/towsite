// 1列の無限横スクロールマーキー（KOKUYOロゴ × 10枚）
const logos = Array(10).fill({ src: "/kokuyo-logo.jpg", alt: "KOKUYO" });

export default function ClientLogoMarquee() {
  // 3倍複製してシームレスなループを実現
  const tripled = [...logos, ...logos, ...logos];

  return (
    <section className="py-12 lg:py-16 bg-[oklch(0.97_0.002_285)] overflow-hidden">
      {/* Section Header */}
      <div className="max-w-[1400px] mx-auto px-5 lg:px-12 mb-6 fade-in-up">
        <div className="flex items-center gap-6 mb-4">
          <p className="whitespace-nowrap font-display text-3xl lg:text-4xl font-800 text-[oklch(0.15_0.005_285)]">お取引企業様</p>
          <div className="flex-1 h-px bg-[oklch(0.88_0.004_285)]" />
        </div>
        <p className="text-base lg:text-lg font-sans-jp text-[oklch(0.45_0.01_285)] text-center">
          さまざまな業界の企業様とパートナーシップを築いています。
        </p>
      </div>

      {/* 1列マーキー */}
      <div className="overflow-hidden w-full">
        <div
          className="flex items-center gap-10"
          style={{
            animation: "marquee 40s linear infinite",
            width: "max-content",
          }}
        >
          {tripled.map((logo, i) => (
            <div
              key={i}
              className="flex-shrink-0 flex items-center justify-center bg-white rounded-lg px-6 py-3 shadow-sm"
              style={{ minWidth: 160, height: 80 }}
            >
              <img
                src={logo.src}
                alt={logo.alt}
                className="max-h-10 max-w-[140px] object-contain grayscale hover:grayscale-0 transition-all duration-300"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
