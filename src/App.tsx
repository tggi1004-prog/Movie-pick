import Header from "./components/Header";
import Footer from "./components/Footer";
import { useEffect, useState } from "react";
import type { Genre, LoadStatus, Movie } from "./types";
import GenreFilter from "./components/GenreFilter";
import MovieInfo from "./components/MovieInfo";
import Synopsis from "./components/Synopsis";
import CastList from "./components/CastList";
import ReviewList from "./components/ReviewList";
import MovieList from "./components/MovieList";
import SearchBar from "./components/SearchBar";

// App은 컴포넌트를 조립하는 역할만 담당
// const [movies, setMovies] = useState<Movie[]>([]);
//     값       값을 바꾸는 함수              처음 값
function App() {
  const [movies, setMovies] = useState<Movie[]>([]);
  const [status, setStatus] = useState<LoadStatus>("loading");
  const [keyword, setKeyword] = useState<string>("");
  const [genre, setGenre] = useState<Genre | "전체">("전체");
  const [selectedId, setSelectedId] = useState<number | null>(null);
  const [tab, setTab] = useState<"전체" | "찜">("전체");
  const [favoriteIds, setFavoriteIds] = useState<number[]>([]); // E에서 바꿔요

  function toggleFavorite(id: number) {
    setFavoriteIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id],
    );
  }

  async function loadMovies() {
    setStatus("loading");
    try {
      const res = await fetch("/api/movies.json");
      if (!res.ok) throw new Error("응답 실패");
      const data: Movie[] = await res.json();
      setMovies(data);
      setStatus("success");
    } catch {
      setStatus("error");
    }
  }

  // ======================================
  useEffect(() => {
    loadMovies();
  }, []);

  if (status === "loading") return <p>불러오는 중...</p>;
  if (status === "error") {
    return (
      <div>
        <p>영화를 불러오지 못했습니다</p>
        <button onClick={loadMovies}>다시 시도</button>
      </div>
    );
  }

  // ======================================
  if (selectedId !== null) {
    const selected = movies.find((m) => m.id === selectedId);
    if (!selected) {
      return (
        <div className="min-h-screen bg-slate-950 text-white">
          <main className="mx-auto max-w-6xl p-6">
            <p>영화를 찾을 수 없습니다</p>
            <button onClick={() => setSelectedId(null)}>← 목록으로</button>
          </main>
        </div>
      );
    }
    return (
      <div className="min-h-screen bg-slate-950 text-white">
        <Header favoriteCount={favoriteIds.length} />
        <main className="mx-auto max-w-6xl p-6">
          <button
            onClick={() => setSelectedId(null)}
            className="rounded-full bg-white/10 px-4 py-2 text-sm hover:bg-white/20"
          >
            ← 목록으로
          </button>
          <MovieInfo movie={selected} />
          <Synopsis synopsis={selected.synopsis} />
          <CastList cast={selected.cast} />
          <ReviewList reviews={selected.reviews} />
          <button onClick={() => toggleFavorite(selected.id)}>
            {favoriteIds.includes(selected.id) ? "♥ 찜 해제" : "♡ 찜하기"}
          </button>
        </main>
        <Footer />
      </div>
    );
  }

  // ======================================
  const visibleMovies = movies.filter(
    (movie) =>
      movie.title.toLowerCase().includes(keyword.toLowerCase()) &&
      (genre === "전체" || movie.genres.includes(genre)) &&
      (tab === "전체" || favoriteIds.includes(movie.id)),
  );

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <Header
        favoriteCount={favoriteIds.length}
        tab={tab}
        onTapChange={setTab}
      />
      <main className="mx-auto flex max-w-6xl flex-col gap-6 p-6">
        <SearchBar value={keyword} onChange={setKeyword} />

        <GenreFilter selected={genre} onSelect={setGenre} />
        {visibleMovies.length === 0 ? (
          <p>검색 결과가 없습니다.</p>
        ) : (
          <MovieList
            movies={visibleMovies}
            onSelect={setSelectedId}
            favoriteIds={favoriteIds}
            onToggleFavorite={toggleFavorite}
          />
        )}
      </main>
      <Footer />
    </div>
  );
}

export default App;
