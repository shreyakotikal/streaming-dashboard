import Header from "./components/Header";
import Hero from "./components/Hero";
import MovieRow from "./components/MovieRow";
import { fetchPopularMovies } from "./lib/tmdb";

export default async function Home() {
  const data = await fetchPopularMovies();
  const movies = data.results;

  return (
    <main className="bg-black min-h-screen text-white">
      <Header />
      <Hero movie={movies[0]} />

      <div className="px-6">
        <MovieRow title="Popular on StreamBox" movies={movies} />
        <MovieRow title="Trending Now" movies={movies} />
        <MovieRow title="Top Picks for You" movies={movies} />
      </div>
    </main>
  );
}
