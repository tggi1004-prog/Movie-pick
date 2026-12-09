import type { Movie } from "../types";
import { formatDate, formatRuntime, getAverageRating } from "../utils/movie";

type MovieInfoProps = {
  movie: Movie;
};

function MovieInfo({ movie }: MovieInfoProps) {
  const average = getAverageRating(movie.reviews);

  return (
    <section className="mx-auto grid max-w-6xl gap-8 px-4 py-10 md:grid-cols-[280px_1fr] md:gap-12 md:px-8 md:py-16">
      {/* 포스터 */}
      <img
        src={movie.posterUrl}
        alt={`${movie.title} 포스터`}
        className="mx-auto aspect-[2/3] w-56 rounded-2xl object-cover shadow-2xl shadow-orange-900/40 md:w-full"
      />

      {/* 기본 정보 */}
      <div className="flex flex-col justify-center text-center md:text-left">
        <span className="mx-auto w-fit rounded-full bg-emerald-500/15 px-3 py-1 text-xs font-semibold text-emerald-400 md:mx-0">
          {movie.status}
        </span>
        <h1 className="mt-4 text-4xl font-extrabold md:text-5xl">
          {movie.title}
        </h1>
        <p className="mt-2 text-slate-400">{movie.englishTitle}</p>
        <p className="mt-4 text-lg text-amber-300">“{movie.tagline}”</p>

        <div className="mt-6 flex flex-wrap justify-center gap-2 md:justify-start">
          {movie.genres.map((genre) => (
            <span
              key={genre}
              className="rounded-md bg-white/10 px-3 py-1 text-sm"
            >
              {genre}
            </span>
          ))}
        </div>

        <dl className="mt-8 grid grid-cols-2 gap-4 text-sm sm:grid-cols-4">
          <div className="rounded-xl bg-white/5 p-4">
            <dt className="text-slate-400">개봉일</dt>
            <dd className="mt-1 font-semibold">
              {formatDate(movie.releaseDate)}
            </dd>
          </div>
          <div className="rounded-xl bg-white/5 p-4">
            <dt className="text-slate-400">러닝타임</dt>
            <dd className="mt-1 font-semibold">
              {formatRuntime(movie.runtime)}
            </dd>
          </div>
          <div className="rounded-xl bg-white/5 p-4">
            <dt className="text-slate-400">관람등급</dt>
            <dd className="mt-1 font-semibold">{movie.ageRating}</dd>
          </div>
          <div className="rounded-xl bg-white/5 p-4">
            <dt className="text-slate-400">평점</dt>
            <dd className="mt-1 font-semibold text-amber-400">
              ★ {average.toFixed(1)}
            </dd>
          </div>
        </dl>

        <p className="mt-6 text-sm text-slate-400">
          감독{" "}
          <span className="font-semibold text-slate-200">{movie.director}</span>
        </p>
      </div>
    </section>
  );
}

export default MovieInfo;
