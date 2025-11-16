import Image from "next/image";
import { Movie } from "../types/movies";

interface Props {
  movie: Movie;
}

export default function Hero({ movie }: Props) {
  return (
    <div className="relative w-full h-[70vh] text-white mb-10">
      <Image
        src={`https://image.tmdb.org/t/p/original${movie.backdrop_path}`}
        alt={movie.title}
        fill
        className="object-cover brightness-50"
        priority
      />

      <div className="absolute bottom-20 left-10 max-w-xl">
        <h1 className="text-5xl font-bold mb-4">{movie.title}</h1>
        <p className="text-lg opacity-90 mb-6 line-clamp-3">
          {movie.overview}
        </p>

        <button className="px-6 py-3 bg-white text-black rounded-lg font-semibold">
          ▶ Play
        </button>
      </div>
    </div>
  );
}
