import { fetchMovieById } from "@/lib/tmdb";
import Image from "next/image";

interface Props{
    params:{id:string}
}

export default async function MoviePage({params}:Props){
    const movie = await fetchMovieById(params.id)

    return (
        <div className="pt-24">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="relative w-full h-96 md:h-[500px] rounded-lg overflow-hidden">
                    <Image src={movie.backdrop_path ? `$
                      {process.env.NEXT_PUBLIC_IMAGE_BASE}/t/p/w/w780$
                      {movie.backdrop_path}`:'/placeholder'} alt={movie.title}
                      fill priority sizes="(max-width:768px) 100vw, 33vw"/>
                </div>
                 <div className="md:col-span-2">
                    <h1 className="text-3xl font-bold">{movie.title}</h1>
                    <p className="mt-4 text-sm leading-relaxed">{movie.overview}</p>
                    <div className="mt-6 text-sm text-gray-300">
                       <div><strong>Release:</strong>{movie.release_date}</div>
                    </div>
                    <div className="mt-2">
                        <strong>Rating:</strong>
                        {movie.vote_average}
                    </div>
                 </div>
            </div>
        </div>
    )
}