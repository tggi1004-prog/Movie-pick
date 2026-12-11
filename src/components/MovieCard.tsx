import type { Movie } from "../types";
import { getAverageRating } from "../utils/movie";

type MovieCardProps = {
  movie: Movie;
  onSelect: (id: number) => void;
  isFavorite: boolean;
  onToggleFavorite: (id: number) => void;
};

function MovieCard({
  movie,
  onSelect,
  isFavorite,
  onToggleFavorite,
}: MovieCardProps) {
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
        <div className="mt-2 flex items-center justify-between text-sm">
          <span>
            {hasReviews ? `⭐ ${getAverageRating(movie.reviews)}` : "리뷰 없음"}
          </span>
          {/* [6단계 수정] onclick → onClick (React는 대문자 C, 소문자면 클릭이 연결되지 않아요) */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              onToggleFavorite(movie.id);
            }}
            aria-label="찜하기"
            className="text-xl"
          >
            {isFavorite ? "♥" : "♡"}
          </button>
        </div>
      </div>
    </article>
  );
}

export default MovieCard;
