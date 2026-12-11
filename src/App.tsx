import Header from "./components/Header";
import Footer from "./components/Footer";
import { useEffect, useState } from "react";
import type { Genre, LoadStatus, Movie, Review, ReviewInput } from "./types";
import GenreFilter from "./components/GenreFilter";
import MovieInfo from "./components/MovieInfo";
import Synopsis from "./components/Synopsis";
import CastList from "./components/CastList";
import ReviewList from "./components/ReviewList";
import MovieList from "./components/MovieList";
import SearchBar from "./components/SearchBar";
import ReviewForm from "./components/ReviewForm";

function App() {
  const [movies, setMovies] = useState<Movie[]>([]);
  const [status, setStatus] = useState<LoadStatus>("loading");
  const [keyword, setKeyword] = useState<string>("");
  const [genre, setGenre] = useState<Genre | "전체">("전체");
  const [selectedId, setSelectedId] = useState<number | null>(null);
  const [tab, setTab] = useState<"전체" | "찜">("전체");
  const [favoriteIds, setFavoriteIds] = useState<number[]>(() => {
    const saved = localStorage.getItem("movie-pick-favorites");
    return saved ? JSON.parse(saved) : [];
  });

  function toggleFavorite(id: number) {
    setFavoriteIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id],
    );
  }

  // [6단계 추가] 탭 전환 함수: 탭을 바꾸면서 상세 화면도 닫아 목록으로 돌아가요
  function changeTab(t: "전체" | "찜") {
    setTab(t);
    setSelectedId(null);
  }
  // 7단계
  function addReview(movieId: number, input: ReviewInput) {
    const newReview: Review = {
      id: Date.now(), // 겹치지 않는 번호
      ...input, // author, rating, content
      createdAt: new Date().toISOString().slice(0, 10), // "2026-12-11"
      likes: 0,
    };
    setMovies((prev) =>
      prev.map((m) =>
        m.id === movieId ? { ...m, reviews: [...m.reviews, newReview] } : m,
      ),
    );
  }

  //===========================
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
  // 처음 한 번만: 영화 불러오기
  useEffect(() => {
    loadMovies();
  }, []);

  // 찜이 바뀔 때마다: 저장
  useEffect(() => {
    localStorage.setItem("movie-pick-favorites", JSON.stringify(favoriteIds));
  }, [favoriteIds]);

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
        {/* [6단계 수정] 상세 화면 헤더: 탭 연결 + 섹션 링크 표시(showSectionNav) */}
        <Header
          favoriteCount={favoriteIds.length}
          tab={tab}
          onTabChange={changeTab}
          showSectionNav
        />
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
          <ReviewForm onAdd={(input) => addReview(selected.id, input)} />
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
      {/* [6단계 수정] 목록 화면 헤더: 오타(onTap→onTab) 수정 + changeTab 연결 */}
      <Header
        favoriteCount={favoriteIds.length}
        tab={tab}
        onTabChange={changeTab}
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
