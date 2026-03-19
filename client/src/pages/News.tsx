import { Link } from "wouter";
import { ArrowRight } from "lucide-react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";

export default function News() {
  const newsItems = [
    {
      date: "2026.03.18",
      category: "ニュース",
      title: "TOWグループ新サービス開始のお知らせ",
    },
    {
      date: "2026.03.10",
      category: "プレスリリース",
      title: "リアルエンタメ領域での新プロジェクト立ち上げ",
    },
    {
      date: "2026.02.28",
      category: "ニュース",
      title: "グループ各社のシナジー最大化に向けた取り組み",
    },
    {
      date: "2026.02.15",
      category: "イベント",
      title: "体験デザイン セミナー開催のご案内",
    },
    {
      date: "2026.02.01",
      category: "プレスリリース",
      title: "新しい体験価値を社会に届けるための戦略発表",
    },
  ];

  return (
    <>
      <Navigation />
      <main className="min-h-screen bg-white">
        {/* Hero Section */}
        <section className="py-20 lg:py-28 bg-white">
          <div className="max-w-[1400px] mx-auto px-5 lg:px-12">
            <h1 className="font-display text-4xl lg:text-5xl font-800 text-[oklch(0.15_0.005_285)] mb-6">
              最新情報
            </h1>
            <p className="text-lg text-[oklch(0.55_0.01_285)] max-w-2xl">
              TOWグループの最新ニュースとプレスリリースをご紹介します。
            </p>
          </div>
        </section>

        {/* News List */}
        <section className="py-16 lg:py-24 bg-[oklch(0.98_0.001_285)]">
          <div className="max-w-[1400px] mx-auto px-5 lg:px-12">
            <div className="space-y-4">
              {newsItems.map((item, idx) => (
                <div
                  key={idx}
                  className="p-6 bg-white border-b-2 border-[oklch(0.85_0.01_285)] hover:bg-[oklch(0.98_0.001_285)] transition-colors"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <span className="text-xs font-700 text-[oklch(0.55_0.01_285)]">
                          {item.date}
                        </span>
                        <span className="inline-block px-2 py-1 bg-[oklch(0.22_0.008_285)] text-white text-xs font-700">
                          {item.category}
                        </span>
                      </div>
                      <h3 className="font-display text-base font-700 text-[oklch(0.15_0.005_285)]">
                        {item.title}
                      </h3>
                    </div>
                    <div className="flex-shrink-0">
                      <ArrowRight size={18} className="text-[oklch(0.22_0.008_285)]" />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 lg:py-24 bg-white">
          <div className="max-w-[1400px] mx-auto px-5 lg:px-12 text-center">
            <h2 className="font-display text-2xl lg:text-3xl font-800 text-[oklch(0.15_0.005_285)] mb-8">
              TOWグループの最新情報
            </h2>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/">
                <span className="btn-tow-outline inline-flex items-center gap-2">
                  ホームページに戻る
                  <ArrowRight size={14} />
                </span>
              </Link>
              <Link href="/works">
                <span className="btn-tow-outline inline-flex items-center gap-2">
                  実績を見る
                  <ArrowRight size={14} />
                </span>
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
