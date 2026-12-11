import Header from "./components/Header";
import Footer from "./components/Footer";
import { useEffect, useState } from "react";
import type { Genre, LoadStatus, Movie } from "./types";
import MovieList from "./components/MovieList";
import SearchBar from "./components/SearchBar";
import GenreFilter from "./components/GenreFilter";

// App은 컴포넌트를 조립하는 역할만 담당
// const [movies, setMovies] = useState<Movie[]>([]);
//     값       값을 바꾸는 함수              처음 값
function App() {
  const [movies, setMovies] = useState<Movie[]>([]);
  const [status, setStatus] = useState<LoadStatus>("loading");
  const [keyword, setKeyword] = useState<string>("");
  const [genre, setGenre] = useState<Genre | "전체">("전체");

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

  const visibleMovies = movies.filter(
    (movie) =>
      movie.title.toLowerCase().includes(keyword.toLowerCase()) &&
      (genre === "전체" || movie.genres.includes(genre)),
  );

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <Header />
      <main className="mx-auto max-w-6x1 p-6">
        <SearchBar value={keyword} onChange={setKeyword} />
        <GenreFilter selected={genre} onSelect={setGenre} />
        {visibleMovies.length === 0 ? (
          <p>검색 결과가 없습니다.</p>
        ) : (
          <MovieList movies={visibleMovies} />
        )}
      </main>
      <Footer />
    </div>
  );
}

export default App;
