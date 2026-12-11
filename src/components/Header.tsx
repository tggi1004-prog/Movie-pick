type HeaderProps = {
  favoriteCount: number;
  tab: "전체" | "찜";
  // [6단계 수정] onTapChange → onTabChange 오타 통일
  onTabChange: (tab: "전체" | "찜") => void;
  // [6단계 추가] 상세 화면에서만 줄거리·출연진·리뷰 링크를 보여 주는 스위치 (기본값 false)
  showSectionNav?: boolean;
};

function Header({
  favoriteCount,
  tab,
  onTabChange,
  showSectionNav = false,
}: HeaderProps) {
  // [6단계 추가] 탭 버튼 스타일을 변수로 묶어서 삼항 연산자를 짧게
  const selected = "rounded-full bg-yellow-400 px-3 py-1 text-sm text-black";
  const normal =
    "rounded-full px-3 py-1 text-sm text-slate-300 hover:text-white";

  return (
    <header className="sticky top-0 z-10 border-b border-white/10 bg-slate-950/80 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 md:px-8">
        <a href="#" className="text-xl font-extrabold tracking-tight">
          <span
            className="relative inline-block -rotate-3 bg-yellow-400 px-3 py-1.5 font-black tracking-wider text-black shadow-md
    before:absolute before:inset-x-0 before:top-0 before:h-1 before:bg-[repeating-linear-gradient(45deg,#000_0_6px,transparent_6px_12px)]
    after:absolute after:inset-x-0 after:bottom-0 after:h-1 after:bg-[repeating-linear-gradient(45deg,#000_0_6px,transparent_6px_12px)]"
          >
            <span className="text-red-600">스포</span>주의
          </span>
        </a>

        {/* [6단계 수정] 오른쪽 영역: 링크 + 탭 버튼을 한 묶음으로 → 로고 반대편(오른쪽)에 정렬 */}
        <div className="flex items-center gap-6">
          {/* [6단계 수정] 상세 화면일 때만 섹션 링크 표시 (추천 영화 링크는 섹션이 없어서 삭제) */}
          {showSectionNav && (
            <nav className="hidden gap-6 text-sm text-slate-300 sm:flex">
              <a href="#synopsis" className="hover:text-white">
                줄거리
              </a>
              <a href="#cast" className="hover:text-white">
                출연진
              </a>
              <a href="#reviews" className="hover:text-white">
                리뷰
              </a>
            </nav>
          )}

          {/* [6단계 추가] 목록 / 찜 탭 버튼 (선택된 탭은 노란 알약) */}
          <div className="flex gap-2">
            <button
              onClick={() => onTabChange("전체")}
              className={tab === "전체" ? selected : normal}
            >
              목록
            </button>
            <button
              onClick={() => onTabChange("찜")}
              className={tab === "찜" ? selected : normal}
            >
              찜 ({favoriteCount})
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}

export default Header;
