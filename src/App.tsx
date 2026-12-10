import Header from "./components/Header";
import Footer from "./components/Footer";
import Synopsis from "./components/Synopsis";
import MovieInfo from "./components/MovieInfo";
import CastList from "./components/CastList";
import ReviewList from "./components/ReviewList";
import RecommendedMovies from "./components/RecommendedMovies";
import { useEffect, useState } from "react";
import type { LoadStatus, Movie } from "./types";

// App은 컴포넌트를 조립하는 역할만 담당
// const [movies, setMovies] = useState<Movie[]>([]);
//     값       값을 바꾸는 함수              처음 값
function App() {
  const [movies, setMovies] = useState<Movie[]>([]);
  const [status, setStatus] = useState<LoadStatus>("loading");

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

  // ── ♻️ 기존 return을 이렇게 바꿈 ──
  const mainMovie = movies[0];
  const recommendedMovies = movies.slice(1);

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <Header />
      <main>
        <MovieInfo movie={mainMovie} />
        <Synopsis synopsis={mainMovie.synopsis} />
        <CastList cast={mainMovie.cast} />
        <ReviewList reviews={mainMovie.reviews} />
        <RecommendedMovies movies={recommendedMovies} />
      </main>
      <Footer />
    </div>
  );
}

export default App;
