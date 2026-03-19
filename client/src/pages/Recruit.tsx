import { Link } from "wouter";
import { ArrowRight } from "lucide-react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";

export default function Recruit() {
  return (
    <>
      <Navigation />
      <main className="min-h-screen bg-white">
        {/* Hero Section */}
        <section className="py-20 lg:py-28 bg-white">
          <div className="max-w-[1400px] mx-auto px-5 lg:px-12">
            <h1 className="font-display text-4xl lg:text-5xl font-800 text-[oklch(0.15_0.005_285)] mb-6">
              採用情報
            </h1>
            <p className="text-lg text-[oklch(0.55_0.01_285)] max-w-2xl">
              TOWグループでの就職・キャリア採用情報をご紹介します。
            </p>
          </div>
        </section>

        {/* Recruitment Info Grid */}
        <section className="py-16 lg:py-24 bg-[oklch(0.98_0.001_285)]">
          <div className="max-w-[1400px] mx-auto px-5 lg:px-12">
            <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
              {/* New Graduate Recruitment */}
              <div className="space-y-6">
                <div className="p-8 bg-white border-2 border-[oklch(0.22_0.008_285)]">
                  <h3 className="font-display text-xl font-700 text-[oklch(0.15_0.005_285)] mb-3">
                    新卒採用
                  </h3>
                  <p className="text-sm text-[oklch(0.55_0.01_285)] leading-relaxed mb-4">
                    TOWグループでは、新卒採用を行っています。
                  </p>
                  <p className="text-xs text-[oklch(0.55_0.01_285)]">
                    詳細はお問い合わせください。
                  </p>
                </div>
              </div>

              {/* Career Recruitment */}
              <div className="space-y-6">
                <div className="p-8 bg-white border-2 border-[oklch(0.22_0.008_285)]">
                  <h3 className="font-display text-xl font-700 text-[oklch(0.15_0.005_285)] mb-3">
                    キャリア採用
                  </h3>
                  <p className="text-sm text-[oklch(0.55_0.01_285)] leading-relaxed mb-4">
                    経験者向けのキャリア採用を随時募集しています。
                  </p>
                  <p className="text-xs text-[oklch(0.55_0.01_285)]">
                    詳細はお問い合わせください。
                  </p>
                </div>
              </div>
            </div>

            {/* Employee Introduction */}
            <div className="mt-12 p-8 bg-white border-2 border-[oklch(0.22_0.008_285)]">
              <h3 className="font-display text-xl font-700 text-[oklch(0.15_0.005_285)] mb-3">
                社員紹介
              </h3>
              <p className="text-sm text-[oklch(0.55_0.01_285)] leading-relaxed">
                TOWグループで活躍する社員をご紹介します。
              </p>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 lg:py-24 bg-white">
          <div className="max-w-[1400px] mx-auto px-5 lg:px-12 text-center">
            <h2 className="font-display text-2xl lg:text-3xl font-800 text-[oklch(0.15_0.005_285)] mb-8">
              TOWグループで働く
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
