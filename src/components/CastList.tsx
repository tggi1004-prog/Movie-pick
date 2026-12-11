import type { CastMember } from "../types";

type CastListProps = {
  cast: CastMember[];
};

function CastList({ cast }: CastListProps) {
  return (
    <section id="cast" className="mx-auto max-w-6xl px-4 py-10 md:px-8">
      <h2 className="text-2xl font-bold">출연진</h2>

      {cast.length === 0 ? (
        <p className="mt-6 text-slate-400">출연진 정보가 없습니다</p>
      ) : (
        <div className="mt-6 grid grid-cols-2 gap-4 md:grid-cols-4">
          {cast.map((member) => (
            <div
              key={member.id}
              className="rounded-2xl bg-white/5 p-5 text-center transition hover:bg-white/10"
            >
              <img
                src={member.photoUrl}
                alt={`${member.character} 사진`}
                className="mx-auto h-20 w-20 rounded-full object-cover"
              />
              <p className="mt-1 text-sm text-slate-400">
                {member.character} 역
              </p>
              <span className="mt-3 inline-block rounded-full bg-amber-400/15 px-2 py-0.5 text-xs text-amber-300">
                {member.isLead ? "주연" : "조연"}
              </span>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}

export default CastList;
