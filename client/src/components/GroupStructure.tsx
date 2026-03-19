/*
 * GROUP STRUCTURE Component
 * コンパクト横並びUI — 1行5社、正方形カード、ロゴ画像表示
 */

interface Company {
  name: string;
  role: string;
  desc: string;
  logo: string;
  logoSize?: "sm" | "lg" | "xl";
  hideArrow?: boolean;
}

interface GroupStructureProps {
  companies: Company[];
}

export default function GroupStructure({ companies }: GroupStructureProps) {
  return (
    <section className="py-10 lg:py-14 bg-[oklch(0.97_0.002_285)]">
      <div className="max-w-[1400px] mx-auto px-5 lg:px-12">
        {/* Section Header */}
        <div className="flex items-center gap-6 mb-6 fade-in-up">
          <p className="whitespace-nowrap font-display text-3xl lg:text-4xl font-800 text-[oklch(0.15_0.005_285)]">TOWグループ</p>
          <div className="flex-1 h-px bg-[oklch(0.88_0.004_285)]" />
        </div>

        {/* Lead Text */}
        <p className="font-sans-jp text-center text-sm lg:text-base text-[oklch(0.4_0.01_285)] leading-relaxed mb-8 fade-in-up">
          各社の専門性を組み合わせることで<br />
          企画から制作・運営・デジタル展開までワンストップで対応できる体制を実現しています。
        </p>

        {/* Companies — 横並び1行、正方形カード */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 stagger-children">
          {companies.map((co) => (
            <div
              key={co.name}
              className="group cursor-pointer border border-[oklch(0.88_0.004_285)] bg-white flex flex-col hover:border-[oklch(0.22_0.008_285)] hover:shadow-sm transition-all duration-200"
              style={{ aspectRatio: "1 / 1" }}
            >
              {/* Logo エリア — カード上部 */}
              <div className="flex-1 flex items-center justify-center px-3 pt-3">
                <img
                  src={co.logo}
                  alt={co.name}
                  className={`w-auto object-contain ${
                    co.logoSize === "xl"
                      ? "max-h-44 max-w-[90%]"
                      : co.logoSize === "lg"
                      ? "max-h-28 max-w-[85%]"
                      : "max-h-16 max-w-[75%]"
                  }`}
                />
              </div>
              {/* Description + Arrow — カード下部 */}
              <div className="flex items-end justify-between gap-1 px-3 pb-3">
                <p className="font-sans-jp text-[0.9rem] text-[oklch(0.55_0.01_285)] leading-snug flex-1 whitespace-pre-line">
                  {co.desc}
                </p>
                {!co.hideArrow && (
                  <span className="text-[oklch(0.22_0.008_285)] text-sm group-hover:translate-x-0.5 transition-transform shrink-0">→</span>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
