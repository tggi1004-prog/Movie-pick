import type { Movie } from "../types";
import { getAverageRating } from "../utils/movie";

type MovieCardProps = {
  movie: Movie;
  onSelect: (id: number) => void;
};

function MovieCard({ movie, onSelect }: MovieCardProps) {
  const hasReviews = movie.reviews.length > 0; // 리뷰가 1개 이상이면 true

  return (
    <article
      onClick={() => onSelect(movie.id)}
      className="cursor-pointer overflow-hidden rounded-2xl bg-slate-900"
    >
      <img
        src={movie.posterUrl}
        alt={movie.title}
        className="aspect-[3/2] w-full object-cover"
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
