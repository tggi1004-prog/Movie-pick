import type { CastMember } from "../types";

type CastListProps = {
  cast: CastMember[];
};

// 1차 미션 조건: 반복되는 카드는 map 없이 복사하여 직접 작성
function CastList({ cast }: CastListProps) {
  return (
    <section id="cast" className="mx-auto max-w-6xl px-4 py-10 md:px-8">
      <h2 className="text-2xl font-bold">출연진</h2>

      <div className="mt-6 grid grid-cols-2 gap-4 md:grid-cols-4">
        {/* 출연진 카드 1 */}
        <div className="rounded-2xl bg-white/5 p-5 text-center transition hover:bg-white/10">
          <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-linear-to-br from-amber-400 to-orange-600 text-2xl font-bold">
            {cast[0].name.slice(0, 1)}
          </div>
          <p className="mt-4 font-semibold">{cast[0].name}</p>
          <p className="mt-1 text-sm text-slate-400">{cast[0].character} 역</p>
          <span className="mt-3 inline-block rounded-full bg-amber-400/15 px-2 py-0.5 text-xs text-amber-300">
            {cast[0].isLead ? "주연" : "조연"}
          </span>
        </div>

        {/* 출연진 카드 2 */}
        <div className="rounded-2xl bg-white/5 p-5 text-center transition hover:bg-white/10">
          <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-linear-to-br from-sky-400 to-indigo-600 text-2xl font-bold">
            {cast[1].name.slice(0, 1)}
          </div>
          <p className="mt-4 font-semibold">{cast[1].name}</p>
          <p className="mt-1 text-sm text-slate-400">{cast[1].character} 역</p>
          <span className="mt-3 inline-block rounded-full bg-amber-400/15 px-2 py-0.5 text-xs text-amber-300">
            {cast[1].isLead ? "주연" : "조연"}
          </span>
        </div>

        {/* 출연진 카드 3 */}
        <div className="rounded-2xl bg-white/5 p-5 text-center transition hover:bg-white/10">
          <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-linear-to-br from-emerald-400 to-teal-600 text-2xl font-bold">
            {cast[2].name.slice(0, 1)}
          </div>
          <p className="mt-4 font-semibold">{cast[2].name}</p>
          <p className="mt-1 text-sm text-slate-400">{cast[2].character} 역</p>
          <span className="mt-3 inline-block rounded-full bg-white/10 px-2 py-0.5 text-xs text-slate-300">
            {cast[2].isLead ? "주연" : "조연"}
          </span>
        </div>
      </div>
    </section>
  );
}

export default CastList;
