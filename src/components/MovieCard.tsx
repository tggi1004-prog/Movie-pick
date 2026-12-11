import type { Movie } from "../types";
import { getAverageRating } from "../utils/movie";

type MovieCardProps = {
  movie: Movie;
};

function MovieCard({ movie }: MovieCardProps) {
  const hasReviews = movie.reviews.length > 0; // 리뷰가 1개 이상이면 true

  return (
    <article className="overflow-hidden rounded-2xl bg-slate-900">
      <img
        src={movie.posterUrl}
        alt={movie.title}
        className="aspect-[2/3] w-full object-cover"
      />
      <div className="p-4">
        <h3 className="font-bold">{movie.title}</h3>
        <p className="text-sm text-slate-400">{movie.genres.join(" · ")}</p>
        <p className="mt-2 text-sm">
          {hasReviews ? `⭐ ${getAverageRating(movie.reviews)}` : "리뷰 없음"}
        </p>
      </div>
    </article>
  );
}

export default MovieCard;
