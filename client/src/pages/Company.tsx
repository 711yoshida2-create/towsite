import { Link } from "wouter";
import { ArrowRight } from "lucide-react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";

export default function Company() {
  return (
    <>
      <Navigation />
      <main className="min-h-screen bg-white">
        {/* Hero Section */}
        <section className="py-20 lg:py-28 bg-white">
          <div className="max-w-[1400px] mx-auto px-5 lg:px-12">
            <h1 className="font-display text-4xl lg:text-5xl font-800 text-[oklch(0.15_0.005_285)] mb-6">
              会社情報
            </h1>
            <p className="text-lg text-[oklch(0.55_0.01_285)] max-w-2xl">
              TOWグループについての詳細情報をご紹介します。
            </p>
          </div>
        </section>

        {/* Company Info Grid */}
        <section className="py-16 lg:py-24 bg-[oklch(0.98_0.001_285)]">
          <div className="max-w-[1400px] mx-auto px-5 lg:px-12">
            <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
              {/* Company Overview */}
              <div className="space-y-6">
                <div>
                  <h3 className="font-display text-xl font-700 text-[oklch(0.15_0.005_285)] mb-3">
                    代表のご挨拶
                  </h3>
                  <p className="text-sm text-[oklch(0.55_0.01_285)] leading-relaxed">
                    TOWグループのビジョンと経営方針についてご紹介します。
                  </p>
                </div>
                <div>
                  <h3 className="font-display text-xl font-700 text-[oklch(0.15_0.005_285)] mb-3">
                    役員のご紹介
                  </h3>
                  <p className="text-sm text-[oklch(0.55_0.01_285)] leading-relaxed">
                    TOWグループの経営陣をご紹介します。
                  </p>
                </div>
              </div>

              {/* Company Details */}
              <div className="space-y-6">
                <div>
                  <h3 className="font-display text-xl font-700 text-[oklch(0.15_0.005_285)] mb-3">
                    アクセスマップ
                  </h3>
                  <p className="text-sm text-[oklch(0.55_0.01_285)] leading-relaxed">
                    TOWグループの本社所在地をご案内します。
                  </p>
                </div>
                <div>
                  <h3 className="font-display text-xl font-700 text-[oklch(0.15_0.005_285)] mb-3">
                    組織図
                  </h3>
                  <p className="text-sm text-[oklch(0.55_0.01_285)] leading-relaxed">
                    TOWグループの組織構成をご紹介します。
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 lg:py-24 bg-white">
          <div className="max-w-[1400px] mx-auto px-5 lg:px-12 text-center">
            <h2 className="font-display text-2xl lg:text-3xl font-800 text-[oklch(0.15_0.005_285)] mb-8">
              TOWグループについてもっと知る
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
