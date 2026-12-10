import type { Movie } from "../types";
import { formatRuntime } from "../utils/movie";

type RecommendedMoviesProps = {
  movies: Movie[];
};

// 1차 미션 조건: 반복되는 카드는 map 없이 복사하여 직접 작성
function RecommendedMovies({ movies }: RecommendedMoviesProps) {
  return (
    <section id="recommended" className="mx-auto max-w-6xl px-4 py-10 md:px-8">
      <h2 className="text-2xl font-bold">이런 영화는 어때요?</h2>

      <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {/* 추천 영화 카드 1 */}
        <article className="group overflow-hidden rounded-2xl bg-white/5 transition hover:-translate-y-1 hover:bg-white/10">
          <div className="relative">
            {" "}
            <img
              src={movies[0].posterUrl}
              alt={`${movies[0].title} 포스터`}
              className="aspect-[3/2] w-full object-cover" // 3/3 → 2/1
            />
            <span className="absolute bottom-3 left-3 rounded bg-black/60 px-2 py-0.5 text-xs">
              {movies[0].status}
            </span>
          </div>
          <div className="p-5">
            <h3 className="text-lg font-bold">{movies[0].title}</h3>
            <p className="mt-1 text-sm text-slate-400">{movies[0].tagline}</p>
            <p className="mt-3 text-xs text-slate-500">
              {movies[0].genres.join(" · ")} |{" "}
              {formatRuntime(movies[0].runtime)} | {movies[0].ageRating}
            </p>
          </div>
        </article>

        {/* 추천 영화 카드 2 */}
        <article className="group overflow-hidden rounded-2xl bg-white/5 transition hover:-translate-y-1 hover:bg-white/10">
          <div className="relative">
            <img
              src={movies[1].posterUrl}
              alt={`${movies[1].title} 포스터`}
              className="aspect-[3/2] w-full object-cover" // 3/3 → 2/1
            />
            <span className="rounded bg-black/40 px-2 py-0.5 text-xs">
              {movies[1].status}
            </span>
          </div>
          <div className="p-5">
            <h3 className="text-lg font-bold">{movies[1].title}</h3>
            <p className="mt-1 text-sm text-slate-400">{movies[1].tagline}</p>
            <p className="mt-3 text-xs text-slate-500">
              {movies[1].genres.join(" · ")} |{" "}
              {formatRuntime(movies[1].runtime)} | {movies[1].ageRating}
            </p>
          </div>
        </article>

        {/* 추천 영화 카드 3 */}
        <article className="group overflow-hidden rounded-2xl bg-white/5 transition hover:-translate-y-1 hover:bg-white/10">
          <div className="relative">
            <img
              src={movies[2].posterUrl}
              alt={`${movies[2].title} 포스터`}
              className="aspect-[3/2] w-full object-cover" // 3/3 → 2/1
            />
            <span className="rounded bg-black/40 px-2 py-0.5 text-xs">
              {movies[2].status}
            </span>
          </div>
          <div className="p-5">
            <h3 className="text-lg font-bold">{movies[2].title}</h3>
            <p className="mt-1 text-sm text-slate-400">{movies[2].tagline}</p>
            <p className="mt-3 text-xs text-slate-500">
              {movies[2].genres.join(" · ")} |{" "}
              {formatRuntime(movies[2].runtime)} | {movies[2].ageRating}
            </p>
          </div>
        </article>
      </div>
    </section>
  );
}

export default RecommendedMovies;
