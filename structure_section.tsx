      {/* ============================================================
          4. リアルエンタメ領域に向けた体制
          ============================================================ */}
      <section className="py-20 lg:py-28" style={{background: "oklch(0.97 0.003 285)"}}>
        <div className="max-w-[1400px] mx-auto px-5 lg:px-12">
          <div className="mb-14 lg:mb-20 fade-in-up">
            <p className="section-label mb-2" style={{color: "#7c3aed"}}>STRUCTURE</p>
            <h2 className="font-display text-3xl lg:text-4xl font-800 text-[oklch(0.15_0.005_285)]">
              リアルエンタメ領域に向けた体制
            </h2>
          </div>

          {/* DeNA業務提携 */}
          <div className="mb-12 lg:mb-16 fade-in-up overflow-hidden rounded-3xl" style={{background: "#fff", boxShadow: "0 4px 40px rgba(124,58,237,0.08), 0 1px 4px rgba(0,0,0,0.04)"}}>
            {/* ヘッダー帯 */}
            <div className="px-8 lg:px-12 py-7 flex items-center gap-8" style={{background: "linear-gradient(135deg, oklch(0.18 0.01 285), oklch(0.25 0.02 285))"}}>
              <div className="flex-shrink-0 bg-white rounded-xl px-4 py-3 flex items-center justify-center" style={{minWidth: "160px"}}>
                <img src="/tow-dena-logo.png" alt="TOW × DeNA" className="h-14 object-contain" />
              </div>
              <div>
                <p className="font-sans-jp text-xs font-600 tracking-[0.18em] mb-2" style={{color: "rgba(167,139,250,0.85)"}}>BUSINESS ALLIANCE</p>
                <h3 className="font-display text-xl lg:text-2xl font-700 text-white leading-[1.3] mb-1">
                  DeNA社との業務提携
                </h3>
                <p className="font-display text-base lg:text-lg font-600 leading-[1.4]" style={{color: "rgba(255,255,255,0.75)"}}>
                  IPコンテンツ・スポーツのリアルエンターテインメント領域強化
                </p>
              </div>
            </div>

            {/* ボディ */}
            <div className="px-8 lg:px-12 py-10">
              {/* 概要テキスト */}
              <div className="mb-10 pb-10" style={{borderBottom: "1px solid oklch(0.92 0.005 285)"}}>
                <p className="font-sans-jp text-sm leading-[1.9] text-[oklch(0.25_0.01_285)] mb-3">
                  2026年4月1日、DeNA社内にREACT（Real Entertainment ACTivation）を<br />
                  DeNA社とTOW２社の協力体制のもと新設・運営。
                </p>
                <p className="font-sans-jp text-sm leading-[1.9] text-[oklch(0.40_0.01_285)]">
                  DeNAが持つIPコンテンツ・スポーツのアセットとTOWのイベント・プロモーション制作力を掛け合わせることで、生活者に新たなリアル体験を届けていきます。
                </p>
              </div>

              {/* DeNAとは + 提供するソリューション 横並び */}
              <div className="grid lg:grid-cols-2 gap-6 mb-10">
                {/* DeNAとは */}
                <div className="rounded-2xl p-7 h-full" style={{background: "oklch(0.97 0.005 285)", border: "1px solid oklch(0.90 0.01 285)"}}>
                  <div className="flex items-center gap-2 mb-5">
                    <span className="w-1 h-5 rounded-full" style={{background: "linear-gradient(180deg, #7c3aed, #a78bfa)"}}></span>
                    <p className="font-sans-jp text-xs font-700 tracking-widest" style={{color: "#7c3aed"}}>DeNAとは</p>
                  </div>
                  <p className="font-sans-jp text-sm leading-[1.9] text-[oklch(0.30_0.01_285)] mb-3">
                    インターネット領域で培った技術力とデータ活用を基盤に、スポーツチームやスタジアム・アリーナなどのリアルアセットを一体的に運営し、ファン体験の高度化と賁わい創出を推進している企業です。
                  </p>
                  <p className="font-sans-jp text-sm leading-[1.9] text-[oklch(0.30_0.01_285)] mb-3">
                    また、ゲーム・アニメなどの有力IPを活用したエンターテインメント領域においても豊富な実績を有し、リアルとデジタルを横断した体験価値の創出を実現しています。
                  </p>
                  <p className="font-sans-jp text-sm leading-[1.9] text-[oklch(0.30_0.01_285)]">
                    これらの取り組みを通じて培われた、AIをはじめとするデジタルテクノロジーの実装力と事業開発力を強みとしています。
                  </p>
                </div>

                {/* 提供するソリューション */}
                <div className="h-full">
                  <div className="flex items-center gap-2 mb-5">
                    <span className="w-1 h-5 rounded-full" style={{background: "linear-gradient(180deg, #7c3aed, #a78bfa)"}}></span>
                    <p className="font-sans-jp text-xs font-700 tracking-widest" style={{color: "#7c3aed"}}>提供するソリューション</p>
                  </div>
                  <div className="space-y-3">
                    {[
                      {title: "イベントのトータルプロデュース", desc: "ゲーム・アニメ・スポーツ等のIPコンテンツを活用したイベントの企画から運営・分析までワンストップでサポート", num: "01"},
                      {title: "イベント収益最大化サービス", desc: "MD・チケッティング・協賛営業等、イベント収益を最大化するサービスにより、事業成長を支援", num: "02"},
                      {title: "AI・テクノロジーによる体験価値向上ソリューション", desc: "AI技術やソフトウェア開発力を活かした、イベントの体験価値を高めるデジタルソリューションの開発・提供", num: "03"},
                    ].map((item) => (
                      <div key={item.num} className="flex gap-4 rounded-xl p-5" style={{background: "#fff", border: "1px solid oklch(0.90 0.01 285)"}}>
                        <span className="flex-shrink-0 font-display text-xs font-800 mt-0.5" style={{color: "#a78bfa"}}>{item.num}</span>
                        <div>
                          <p className="font-sans-jp text-sm font-700 text-[oklch(0.15_0.005_285)] mb-1">{item.title}</p>
                          <p className="font-sans-jp text-xs leading-[1.8] text-[oklch(0.45_0.01_285)]">{item.desc}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* ボタン */}
              <div>
                <a href="https://dena.com" target="_blank" rel="noopener noreferrer">
                  <span className="inline-flex items-center gap-3 font-sans-jp text-sm font-600 px-10 py-4 border border-[oklch(0.20_0.005_285)] text-[oklch(0.15_0.005_285)] hover:bg-[oklch(0.15_0.005_285)] hover:text-white transition-all" style={{minWidth: "280px", justifyContent: "center"}}>
                    REACT公式サイト　→
                  </span>
                </a>
              </div>
            </div>
          </div>

          {/* ブルースモービル連結子会社化 */}
          <div className="fade-in-up overflow-hidden rounded-3xl" style={{background: "#fff", boxShadow: "0 4px 40px rgba(234,88,12,0.07), 0 1px 4px rgba(0,0,0,0.04)"}}>
            {/* ヘッダー帯 */}
            <div className="px-8 lg:px-12 py-7 flex items-center gap-8" style={{background: "linear-gradient(135deg, #431407, #7c2d12)"}}>
              <div className="flex-shrink-0 bg-white rounded-xl px-4 py-3 flex items-center justify-center" style={{minWidth: "160px"}}>
                <img src="/blues-mobile-logo.png" alt="BLUES MOBILE" className="h-14 object-contain" />
              </div>
              <div>
                <p className="font-sans-jp text-xs font-600 tracking-[0.18em] mb-2" style={{color: "rgba(253,186,116,0.85)"}}>CONSOLIDATED SUBSIDIARY</p>
                <h3 className="font-display text-xl lg:text-2xl font-700 text-white leading-[1.3] mb-1">
                  ブルースモービル連結子会社化
                </h3>
                <p className="font-display text-base lg:text-lg font-600 leading-[1.4]" style={{color: "rgba(255,255,255,0.75)"}}>
                  「食」をテーマとしたリアルエンターテインメント領域強化
                </p>
              </div>
            </div>

            {/* ボディ */}
            <div className="px-8 lg:px-12 py-10">
              {/* ブルースモービルカード + 領域タグ 横並び */}
              <div className="grid lg:grid-cols-2 gap-6 mb-10 pb-10" style={{borderBottom: "1px solid oklch(0.92 0.005 285)"}}>
                {/* ノウハウカード */}
                <div className="rounded-2xl p-7" style={{background: "#fff7ed", border: "1px solid #fed7aa"}}>
                  <div className="flex items-center gap-2 mb-4">
                    <span className="w-1 h-5 rounded-full" style={{background: "linear-gradient(180deg, #ea580c, #fb923c)"}}></span>
                    <p className="font-sans-jp text-xs font-700 tracking-widest" style={{color: "#ea580c"}}>ブルースモービル</p>
                  </div>
                  <p className="font-display text-base font-700 text-[oklch(0.15_0.005_285)] mb-4">「食」エンターテインメントノウハウ</p>
                  <ul className="font-sans-jp text-sm leading-[1.9] text-[oklch(0.40_0.01_285)] space-y-2 list-none">
                    <li className="flex items-start gap-2"><span style={{color: "#ea580c"}}>—</span>全国で年間30件以上のフードフェス主催・興行における豊富な実績とノウハウ</li>
                    <li className="flex items-start gap-2"><span style={{color: "#ea580c"}}>—</span>全国規模でのイベント運営を可能とする企画・制作・運営体制</li>
                    <li className="flex items-start gap-2"><span style={{color: "#ea580c"}}>—</span>食を起点としたリアルエンタメ領域のネットワーク力・実装力</li>
                  </ul>
                </div>

                {/* 領域タグ */}
                <div>
                  <div className="flex items-center gap-2 mb-5">
                    <span className="w-1 h-5 rounded-full" style={{background: "linear-gradient(180deg, #ea580c, #fb923c)"}}></span>
                    <p className="font-sans-jp text-xs font-700 tracking-widest" style={{color: "#ea580c"}}>TOW × ブルースモービルの領域</p>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {["飲食収益", "協賛収益", "物販収益", "リーシング・出展交渉", "集客", "制作・運営", "会場交渉", "全国展開"].map((tag) => (
                      <span key={tag} className="inline-flex items-center px-4 py-2 rounded-full font-sans-jp text-sm font-600" style={{background: "#fff7ed", border: "1px solid #fed7aa", color: "#c2410c"}}>
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* 提供する価値・ソリューション */}
              <div>
                <div className="flex items-center gap-2 mb-6">
                  <span className="w-1 h-5 rounded-full" style={{background: "linear-gradient(180deg, #ea580c, #fb923c)"}}></span>
                  <p className="font-sans-jp text-xs font-700 tracking-widest" style={{color: "#ea580c"}}>提供する価値・ソリューション</p>
                </div>
                <div className="grid lg:grid-cols-3 gap-4">
                  {[
                    "ブルースモービルが主催する既存のフードフェスを当社グループの体験デザイン力、プロモーション設計力によって、集客力・体験価値・収益を向上させて、主催イベント事業を拡大する",
                    "フードフェスを活用したマーケティング価値の向上",
                    "両社の強みを掛け合わせ、当社グループ主催共催による新たな興行型イベントの創出",
                  ].map((item, i) => (
                    <div key={i} className="rounded-2xl p-6" style={{background: "linear-gradient(135deg, #fff7ed, #ffedd5)", border: "1px solid #fed7aa"}}>
                      <span className="inline-flex items-center justify-center w-8 h-8 rounded-full font-display text-sm font-800 text-white mb-4" style={{background: "linear-gradient(135deg, #fb923c, #ea580c)"}}>{i + 1}</span>
                      <p className="font-sans-jp text-sm leading-[1.9] text-[oklch(0.25_0.01_285)]">{item}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
