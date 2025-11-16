import { MovieAPIResponse } from "@/app/types/movies";

const BASE_URL = "https://api.themoviedb.org/3";

export async function fetchPopularMovies(): Promise<MovieAPIResponse> {
  const res = await fetch(
    `${BASE_URL}/movie/popular?api_key=${process.env.TMDB_API_KEY}`
  );

  if (!res.ok) {
    throw new Error("Failed to fetch movies");
  }

  return res.json();
}
