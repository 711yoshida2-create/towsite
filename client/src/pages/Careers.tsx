/**
 * TOW Careers Page
 * Design: Editorial Motion — Human-centered recruitment
 */
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { ArrowRight, ChevronRight, Heart, Lightbulb, Users, Globe } from "lucide-react";

const CAREERS_BG = "https://d2xsxph8kpxj0f.cloudfront.net/310519663415999735/nLjQoY9GBsRvWhzkEyrdEA/careers-bg_1362fa05.jpg";

const values = [
  { icon: <Heart size={24} />, title: "体験への情熱", desc: "「感動の現場」を創ることへの純粋な情熱を大切にしています。" },
  { icon: <Lightbulb size={24} />, title: "創造的思考", desc: "前例にとらわれず、新しい体験価値を生み出す発想力を歓迎します。" },
  { icon: <Users size={24} />, title: "チームワーク", desc: "グループ横断で協力し、シナジーを生み出せる人材を求めています。" },
  { icon: <Globe size={24} />, title: "社会への貢献", desc: "体験を通じて社会を豊かにするという使命感を共有できる方と。" },
];

const jobCategories = [
  { title: "プロデューサー", dept: "プロモーション事業部", type: "新卒・キャリア", desc: "イベント・体験デザインのプロデュースを担当。クライアントとの折衝から現場統括まで。" },
  { title: "クリエイティブディレクター", dept: "クリエイティブ本部", type: "キャリア", desc: "空間・映像・グラフィックの統括ディレクション。ブランドの世界観を体験に落とし込む。" },
  { title: "デジタルプランナー", dept: "Qetic（グループ会社）", type: "新卒・キャリア", desc: "SNS・デジタルコンテンツのプランニング。リアルとデジタルを繋ぐ企画立案。" },
  { title: "エンタメプロデューサー", dept: "T2（グループ会社）", type: "キャリア", desc: "音楽・スポーツ・IPコンテンツのリアルイベント制作。リアルエンタメ領域の拡大を牽引。" },
  { title: "テクニカルディレクター", dept: "プロモーション事業部", type: "キャリア", desc: "映像・照明・音響・デジタル演出の技術統括。最新技術を体験に活かす。" },
  { title: "コーポレートスタッフ", dept: "管理本部", type: "新卒・キャリア", desc: "経営企画・人事・財務など、グループを支えるコーポレート機能を担当。" },
];

const employees = [
  { name: "山田 太郎", role: "プロデューサー / 入社5年目", quote: "「感動の現場」を設計する仕事は、毎回が新しい挑戦。チームで作り上げる達成感がたまらない。", img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&q=80" },
  { name: "佐藤 花子", role: "クリエイティブディレクター / 入社8年目", quote: "デジタルとリアルが融合する時代、TOWでしかできない体験を創れることが誇り。", img: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=300&q=80" },
  { name: "鈴木 一郎", role: "デジタルプランナー / 入社2年目", quote: "Qeticのデジタル力とTOWのリアル力を掛け合わせた企画ができる。グループの強みを実感する毎日。", img: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=300&q=80" },
];

export default function Careers() {
  return (
    <div className="min-h-screen bg-white">
      <Navigation />

      {/* Hero */}
      <div className="relative pt-32 pb-24 overflow-hidden">
        <img src={CAREERS_BG} alt="Careers" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-[oklch(0.08_0.005_285/0.9)] to-[oklch(0.08_0.005_285/0.6)]" />
        <div className="relative z-10 max-w-[1400px] mx-auto px-5 lg:px-12">
          <p className="section-label text-white/60 mb-3">CAREERS</p>
          <h1 className="font-display text-5xl lg:text-6xl font-900 text-white mb-4">
            体験をつくる仕事に、<br />
            情熱を持って。
          </h1>
          <p className="text-sm font-sans-jp text-white/70 max-w-xl leading-relaxed mb-8">
            TOWグループは、感動の現場を設計し続けるプロフェッショナルを求めています。<br />
            プロモーション、リアルエンタメ、デジタル——あなたの情熱を活かせる場所があります。
          </p>
          <div className="flex flex-wrap gap-4">
            <a href="#jobs" className="btn-tow inline-flex items-center gap-2">
              求人を見る <ArrowRight size={14} />
            </a>
            <a href="#about" className="btn-tow-outline border-white/50 text-white hover:bg-white hover:text-[oklch(0.15_0.005_285)] inline-flex items-center gap-2">
              TOWで働くとは <ArrowRight size={14} />
            </a>
          </div>
        </div>
      </div>

      {/* Values */}
      <div id="about" className="py-16 lg:py-20 bg-[oklch(0.97_0.002_285)]">
        <div className="max-w-[1400px] mx-auto px-5 lg:px-12">
          <div className="mb-10">
            <span className="red-accent-line" />
            <p className="section-label mb-2">OUR VALUES</p>
            <h2 className="font-display text-2xl lg:text-3xl font-800 text-[oklch(0.15_0.005_285)]">TOWが大切にすること</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {values.map((v) => (
              <div key={v.title} className="p-6 bg-white border border-[oklch(0.88_0.004_285)]">
                <div className="text-[oklch(0.22_0.008_285)] mb-4">{v.icon}</div>
                <h3 className="font-sans-jp text-sm font-700 text-[oklch(0.15_0.005_285)] mb-2">{v.title}</h3>
                <p className="text-xs font-sans-jp text-[oklch(0.55_0.01_285)] leading-relaxed">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Employee Voices */}
      <div className="py-16 lg:py-20">
        <div className="max-w-[1400px] mx-auto px-5 lg:px-12">
          <div className="mb-10">
            <span className="red-accent-line" />
            <p className="section-label mb-2">EMPLOYEE VOICES</p>
            <h2 className="font-display text-2xl lg:text-3xl font-800 text-[oklch(0.15_0.005_285)]">社員の声</h2>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {employees.map((emp) => (
              <div key={emp.name} className="border border-[oklch(0.88_0.004_285)] p-6">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-14 h-14 rounded-full overflow-hidden flex-shrink-0">
                    <img src={emp.img} alt={emp.name} className="w-full h-full object-cover" />
                  </div>
                  <div>
                    <p className="font-sans-jp text-sm font-700 text-[oklch(0.15_0.005_285)]">{emp.name}</p>
                    <p className="text-[0.65rem] font-sans-jp text-[oklch(0.55_0.01_285)]">{emp.role}</p>
                  </div>
                </div>
                <p className="text-sm font-serif-jp text-[oklch(0.25_0.01_285)] leading-relaxed">
                  「{emp.quote}」
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Job Listings */}
      <div id="jobs" className="py-16 lg:py-20 bg-[oklch(0.97_0.002_285)]">
        <div className="max-w-[1400px] mx-auto px-5 lg:px-12">
          <div className="mb-10">
            <span className="red-accent-line" />
            <p className="section-label mb-2">OPEN POSITIONS</p>
            <h2 className="font-display text-2xl lg:text-3xl font-800 text-[oklch(0.15_0.005_285)]">募集職種</h2>
          </div>
          <div className="space-y-3">
            {jobCategories.map((job) => (
              <div
                key={job.title}
                className="flex flex-col sm:flex-row sm:items-center gap-3 p-5 bg-white border border-[oklch(0.88_0.004_285)] hover:border-[oklch(0.22_0.008_285)] group cursor-pointer transition-all"
              >
                <div className="flex-1">
                  <div className="flex flex-wrap items-center gap-2 mb-1">
                    <h3 className="font-sans-jp text-sm font-700 text-[oklch(0.15_0.005_285)]">{job.title}</h3>
                    <span className="text-[0.6rem] font-display font-700 text-[oklch(0.22_0.008_285)] border border-[oklch(0.22_0.008_285)] px-1.5 py-0.5">{job.type}</span>
                  </div>
                  <p className="text-[0.65rem] font-sans-jp text-[oklch(0.55_0.01_285)] mb-1">{job.dept}</p>
                  <p className="text-xs font-sans-jp text-[oklch(0.45_0.01_285)]">{job.desc}</p>
                </div>
                <ChevronRight size={16} className="text-[oklch(0.7_0.01_285)] group-hover:text-[oklch(0.22_0.008_285)] transition-colors flex-shrink-0" />
              </div>
            ))}
          </div>
          <div className="mt-8 text-center">
            <p className="text-xs font-sans-jp text-[oklch(0.55_0.01_285)] mb-4">
              ※ 上記はデモサイト用の仮求人です。実際の採用情報は現行サイトをご確認ください。
            </p>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
