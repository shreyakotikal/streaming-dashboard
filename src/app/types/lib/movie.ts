const BASE = "https://api.themoviedb.org/3/movie";

export async function fetchMovieDetail(id: string) {
  const res = await fetch(`${BASE}/${id}?api_key=${process.env.TMDB_KEY}&append_to_response=videos,credits`);
  return res.json();
}
