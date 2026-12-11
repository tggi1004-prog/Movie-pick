import type { Movie } from "../types";
import MovieCard from "./MovieCard";

type MovieListProps = {
  movies: Movie[];
  onSelect: (id: number) => void;
  favoriteIds: number[];
  onToggleFavorite: (id: number) => void;
};

function MovieList({
  movies,
  onSelect,
  favoriteIds,
  onToggleFavorite,
}: MovieListProps) {
  return (
    // [6단계 수정] 큰 화면(lg, 1024px 이상)에서 3열 → 4열
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
      {movies.map((movie) => (
        <MovieCard
          key={movie.id}
          movie={movie}
          onSelect={onSelect}
          isFavorite={favoriteIds.includes(movie.id)}
          onToggleFavorite={onToggleFavorite}
        />
      ))}
    </div>
  );
}

export default MovieList;
