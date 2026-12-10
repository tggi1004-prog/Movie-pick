import Header from "./components/Header";
import Footer from "./components/Footer";
import Synopsis from "./components/Synopsis";
import MovieInfo from "./components/MovieInfo";
import CastList from "./components/CastList";
import ReviewList from "./components/ReviewList";
import RecommendedMovies from "./components/RecommendedMovies";
import { mainMovie, recommendedMovies } from "./data/movies";

// App은 컴포넌트를 조립하는 역할만 담당
function App() {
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
