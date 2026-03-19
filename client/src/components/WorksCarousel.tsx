/**
 * WorksCarousel Component
 * スクロール連動型のカルーセルレイアウト
 * 一度に1案件を大きく見せ、スクロールで次の事例が表示される形式
 */
import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface Work {
  id: number;
  title: string;
  client: string;
  category: string;
  tags: string[];
  img: string;
  credit: string;
  year: string;
}

interface WorksCarouselProps {
  works: Work[];
}

export default function WorksCarousel({ works }: WorksCarouselProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoScroll, setIsAutoScroll] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const scrollTimeoutRef = useRef<NodeJS.Timeout>();

  const currentWork = works[currentIndex];

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev === 0 ? works.length - 1 : prev - 1));
    setIsAutoScroll(false);
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev === works.length - 1 ? 0 : prev + 1));
    setIsAutoScroll(false);
  };

  // スクロール検出
  useEffect(() => {
    const handleWheel = (e: WheelEvent) => {
      if (!containerRef.current?.contains(e.target as Node)) return;

      e.preventDefault();

      // スクロール方向を検出
      if (e.deltaY > 0) {
        // 下スクロール
        handleNext();
      } else if (e.deltaY < 0) {
        // 上スクロール
        handlePrev();
      }
    };

    window.addEventListener("wheel", handleWheel, { passive: false });
    return () => window.removeEventListener("wheel", handleWheel);
  }, [currentIndex]);

  // タッチスワイプ対応
  const touchStartX = useRef(0);
  const touchStartY = useRef(0);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
    touchStartY.current = e.touches[0].clientY;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    const touchEndX = e.changedTouches[0].clientX;
    const touchEndY = e.changedTouches[0].clientY;

    const diffX = touchStartX.current - touchEndX;
    const diffY = touchStartY.current - touchEndY;

    // 縦スワイプを優先
    if (Math.abs(diffY) > Math.abs(diffX) && Math.abs(diffY) > 50) {
      if (diffY > 0) {
        handleNext(); // 上にスワイプ → 次へ
      } else {
        handlePrev(); // 下にスワイプ → 前へ
      }
    }
  };

  return (
    <div
      ref={containerRef}
      className="works-carousel relative w-full h-screen lg:h-[600px] bg-black overflow-hidden"
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      {/* メイン画像 */}
      <div className="absolute inset-0 transition-opacity duration-700 ease-out">
        <img
          src={currentWork.img}
          alt={currentWork.title}
          className="w-full h-full object-cover"
        />
        {/* オーバーレイ */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
      </div>

      {/* 情報パネル */}
      <div className="absolute bottom-0 left-0 right-0 p-6 lg:p-12 text-white">
        <div className="max-w-[600px]">
          {/* タグ */}
          <div className="flex flex-wrap gap-2 mb-4">
            {currentWork.tags.slice(0, 3).map((tag) => (
              <span
                key={tag}
                className="text-xs font-display font-600 text-white/70 border border-white/30 px-2.5 py-1"
              >
                {tag}
              </span>
            ))}
          </div>

          {/* クライアント */}
          <p className="text-sm font-sans-jp text-white/60 mb-2">
            {currentWork.client}
          </p>

          {/* タイトル */}
          <h3 className="font-display text-2xl lg:text-4xl font-800 leading-tight mb-4">
            {currentWork.title}
          </h3>

          {/* 年 */}
          <div className="flex items-center justify-end pt-4 border-t border-white/20">
            <span className="text-sm text-white/50 font-sans-jp">
              {currentWork.year}
            </span>
          </div>
        </div>
      </div>

      {/* ナビゲーションボタン */}
      <div className="absolute bottom-8 right-8 lg:bottom-12 lg:right-12 flex gap-3">
        <button
          onClick={handlePrev}
          className="w-12 h-12 rounded-full border border-white/30 flex items-center justify-center text-white hover:bg-white/10 transition-all duration-300 hover:border-white/50"
          aria-label="Previous work"
        >
          <ChevronLeft size={20} />
        </button>
        <button
          onClick={handleNext}
          className="w-12 h-12 rounded-full border border-white/30 flex items-center justify-center text-white hover:bg-white/10 transition-all duration-300 hover:border-white/50"
          aria-label="Next work"
        >
          <ChevronRight size={20} />
        </button>
      </div>

      {/* インジケーター */}
      <div className="absolute top-8 right-8 lg:top-12 lg:right-12 text-white/70 font-display text-sm">
        <span className="font-600">{String(currentIndex + 1).padStart(2, "0")}</span>
        <span className="text-white/40"> / </span>
        <span>{String(works.length).padStart(2, "0")}</span>
      </div>


    </div>
  );
}
