import { posterUrl } from "@/lib/tmdb";
import { Movie } from "@/types";
import Image from "next/image";
import Link from "next/link";

export default function MoviesRow({movies,categoryTitle}:
    {movies: Movie[]; categoryTitle:string}){
         if(!movies || movies.length === 0) return null

      return (
          <section className="mt-8">
            <h3 className="text-xl font-semibold mb-3">{categoryTitle}</h3>
            <div className="flex gap-4 overflow-x-auto pb-3 scrollbar-hidden">
                {movies.map((m) => (
                    <Link key={m.id} href={`/movie/${m.id}`} className="min-w-[160px] hover:scale-105 transition-transform">
                        <div className="relative h-40 w-36 rounded-md overflow-hidden bg-gray-800">
                            <Image src={posterUrl(m.poster_path, 'w342')} 
                            alt={m.title || m.name || 'poster'} fill sizes="(max-width:768px) 30vw,160px" priority={false}/>
                        </div>
                        <div className="mt-2 text-sm truncate w-36">
                            {m.title || m.name}
                        </div>
                    </Link>
                ))}
            </div>
          </section>
      )   
    }