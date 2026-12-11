type HeaderProps = {
  favoriteCount: number;
};

function Header({ favoriteCount }: HeaderProps) {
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
          <a href="#recommended" className="hover:text-white">
            추천 영화
          </a>
        </nav>
      </div>
      <span className="text-sm text-slate-300">찜 ({favoriteCount})</span>
    </header>
  );
}

export default Header;
