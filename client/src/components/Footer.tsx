/**
 * TOW Footer Component
 * Design: Editorial Motion — Dark background with structured navigation
 */
import { Link } from "wouter";

export default function Footer() {
  return (
    <footer className="bg-[oklch(0.12_0.005_285)] text-white">
      {/* Contact CTA */}
      <div id="contact" className="border-b border-white/10">
        <div className="max-w-[1400px] mx-auto px-5 lg:px-12 py-16 lg:py-20">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
            <div>
              <p className="section-label text-white mb-3">CONTACT</p>
              <h2 className="font-display text-3xl lg:text-4xl font-800 text-white leading-tight">
                プロジェクトのご相談は<br />
                お気軽にどうぞ
              </h2>
            </div>
            <div className="flex flex-col gap-4">
              <a
                href="tel:0357770125"
                className="inline-flex items-center gap-3 px-8 py-4 bg-white text-[oklch(0.12_0.005_285)] font-display text-sm font-700 tracking-wider hover:bg-[oklch(0.22_0.008_285)] hover:text-white transition-colors"
              >
                <span>お仕事のご相談はこちら</span>
              </a>
              <span className="text-sm text-white/60 font-sans-jp">
                03-5777-0125
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <div className="max-w-[1400px] mx-auto px-5 lg:px-12 py-12 lg:py-16">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8 mb-12">
          {/* WORKS */}
          <div>
            <Link href="/works">
              <p className="font-display text-xs font-700 tracking-widest text-white mb-4 hover:text-white/70 transition-colors cursor-pointer">
                WORKS
              </p>
            </Link>
          </div>

          {/* PROMOTION */}
          <div>
            <Link href="/promotion">
              <p className="font-display text-xs font-700 tracking-widest text-white mb-4 hover:text-white/70 transition-colors cursor-pointer">
                PROMOTION
              </p>
            </Link>
          </div>

          {/* REAL ENTERTAINMENT */}
          <div>
            <Link href="/real-entertainment">
              <p className="font-display text-xs font-700 tracking-widest text-white mb-4 hover:text-white/70 transition-colors cursor-pointer">
                REAL ENTERTAINMENT
              </p>
            </Link>
          </div>

          {/* MAGAZINE */}
          <div>
            <Link href="/magazine">
              <p className="font-display text-xs font-700 tracking-widest text-white mb-4 hover:text-white/70 transition-colors cursor-pointer">
                MAGAZINE
              </p>
            </Link>
          </div>

          {/* NEWS */}
          <div>
            <Link href="/news">
              <p className="font-display text-xs font-700 tracking-widest text-white mb-4 hover:text-white/70 transition-colors cursor-pointer">
                NEWS
              </p>
            </Link>
          </div>

          {/* IR */}
          <div>
            <Link href="/ir">
              <p className="font-display text-xs font-700 tracking-widest text-white mb-4 hover:text-white/70 transition-colors cursor-pointer">
                IR
              </p>
            </Link>
          </div>

          {/* COMPANY */}
          <div>
            <p className="font-display text-xs font-700 tracking-widest text-white mb-4">
              COMPANY
            </p>
            <ul className="space-y-2">
              <li>
                <Link href="/company">
                  <span className="text-xs text-white/40 hover:text-white/70 transition-colors cursor-pointer font-sans-jp">
                    会社情報
                  </span>
                </Link>
              </li>
              <li>
                <span className="text-xs text-white/40 hover:text-white/70 transition-colors cursor-pointer font-sans-jp">
                  代表のご挨拶
                </span>
              </li>
              <li>
                <span className="text-xs text-white/40 hover:text-white/70 transition-colors cursor-pointer font-sans-jp">
                  役員のご紹介
                </span>
              </li>
              <li>
                <span className="text-xs text-white/40 hover:text-white/70 transition-colors cursor-pointer font-sans-jp">
                  アクセスマップ
                </span>
              </li>
              <li>
                <span className="text-xs text-white/40 hover:text-white/70 transition-colors cursor-pointer font-sans-jp">
                  組織図
                </span>
              </li>
              <li>
                <span className="text-xs text-white/40 hover:text-white/70 transition-colors cursor-pointer font-sans-jp">
                  沿革
                </span>
              </li>
            </ul>
          </div>

          {/* RECRUIT */}
          <div>
            <p className="font-display text-xs font-700 tracking-widest text-white mb-4">
              RECRUIT
            </p>
            <ul className="space-y-2">
              <li>
                <Link href="/careers">
                  <span className="text-xs text-white/40 hover:text-white/70 transition-colors cursor-pointer font-sans-jp">
                    新卒採用
                  </span>
                </Link>
              </li>
              <li>
                <Link href="/careers">
                  <span className="text-xs text-white/40 hover:text-white/70 transition-colors cursor-pointer font-sans-jp">
                    キャリア採用
                  </span>
                </Link>
              </li>
              <li>
                <Link href="/careers">
                  <span className="text-xs text-white/40 hover:text-white/70 transition-colors cursor-pointer font-sans-jp">
                    社員紹介
                  </span>
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 pt-6 border-t border-white/10">
          <Link href="/">
            <img
              src="/tow-logo.png"
              alt="TOW GROUP"
              className="h-8 cursor-pointer hover:opacity-80 transition-opacity"
            />
          </Link>
          <div className="flex flex-wrap gap-4 text-[0.65rem] text-white/30 font-sans-jp">
            <span className="hover:text-white/60 cursor-pointer transition-colors">日本語</span>
            <span className="hover:text-white/60 cursor-pointer transition-colors">ENGLISH</span>
            <span className="hover:text-white/60 cursor-pointer transition-colors">中文</span>
          </div>
          <p className="text-[0.65rem] text-white/20 font-sans-jp">
            © 2024 TOW Co., Ltd. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
