import Link from "next/link";

// inside return:
<Link href={`/movie/${movie.id}`}>
  <Image
    src={`https://image.tmdb.org/t/p/w300${movie.poster_path}`}
    alt={movie.title}
    width={150}
    height={220}
    className="rounded-lg hover:scale-105 transition"
  />
</Link>
