import Image from "next/image";
import { fetchMovieDetail } from "../../lib/movie";

export default async function MoviePage({ params }: any) {
  const movie = await fetchMovieDetail(params.id);
  const trailer = movie?.videos?.results?.find((v: any) => v.type === "Trailer");

  return (
    <div className="text-white bg-black min-h-screen">
      {/* Banner */}
      <div className="relative w-full h-[70vh]">
        <Image
          src={`https://image.tmdb.org/t/p/original${movie.backdrop_path}`}
          alt={movie.title}
          fill
          className="object-cover brightness-50"
        />

        <div className="absolute bottom-10 left-10 max-w-2xl">
          <h1 className="text-5xl font-bold mb-4">{movie.title}</h1>
          <p className="opacity-90">{movie.overview}</p>

          <p className="mt-4 opacity-80">
            ⭐ {movie.vote_average.toFixed(1)} | {movie.runtime} min
          </p>

          <p className="opacity-80 mt-2">
            {movie.genres?.map((g: any) => g.name).join(" • ")}
          </p>
        </div>
      </div>

      {/* Trailer */}
      {trailer && (
        <div className="px-10 mt-10">
          <h2 className="text-2xl font-semibold mb-3">Trailer</h2>
          <iframe
            className="w-full h-[400px] rounded-lg"
            src={`https://www.youtube.com/embed/${trailer.key}`}
          />
        </div>
      )}

      {/* Cast */}
      <div className="px-10 mt-12">
        <h2 className="text-2xl font-semibold mb-4">Cast</h2>
        <div className="flex gap-6 overflow-x-auto scrollbar-hide">

          {movie.credits.cast.slice(0, 20).map((actor: any) => (
            <div key={actor.id} className="min-w-[120px] text-center">
              <Image
                src={
                  actor.profile_path
                    ? `https://image.tmdb.org/t/p/w200${actor.profile_path}`
                    : "/no-avatar.png"
                }
                alt={actor.name}
                width={120}
                height={160}
                className="rounded-lg mb-2"
              />

              <p className="text-sm font-semibold">{actor.name}</p>
              <p className="text-xs opacity-70">{actor.character}</p>
            </div>
          ))}

        </div>
      </div>
    </div>
  );
}
