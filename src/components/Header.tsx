type HeaderProps = {
  favoriteCount: number;
  tab: "전체" | "찜";
  onTapChange: (tap: "전체" | "찜") => void;
};

function Header({ favoriteCount, tab, onTapChange }: HeaderProps) {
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
        <nav className="hidden gap-6 text-sm text-slate-300 sm:flex"></nav>
        <button
          onClick={() => onTabChange("전체")}
          className={
            tab === "전체"
              ? "rounded-full bg-yellow-400 px-3 py-1 text-sm text-black"
              : "px-3 py-1 text-sm text-slate-300"
          }
        >
          목록
        </button>
        <button
          onClick={() => onTabChange(___)}
          className={
            tab === "찜" ? "(위와 같은 선택 스타일)" : "(위와 같은 기본 스타일)"
          }
        >
          찜 ({favoriteCount})
        </button>
      </div>
    </header>
  );
}

export default Header;
