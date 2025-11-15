import MoviesRow from "@/components/MoviesRow";
import { posterUrl, searchPopular } from "@/lib/tmdb";


export default async function Home() {
   const popular = await searchPopular()
  const movies = popular.results



const topMovies = movies[0]
const trending = movies.slice(1,10)
const topMostMovies = movies.slice(0,10)
const moreMovies = movies.slice(10,20)


  return (
    <div className="pt-20">
       {topMovies && (
         <div className="relative h-[60vh] rounded-lg overflow-hidden mb-8">
           <img src={posterUrl(topMovies.backdrop_path, 'w780')}
           alt={topMovies.title} className="object-cover w-full h-full"/>
           <div className="absolute bottom-6 left-6 max-w-xl">
             <h1 className="text-4xl font-bold text-white">{topMovies.title || topMovies.name}</h1>
             <p className="mt-2 text-sm line-clamp-3 max-w-lg text-white">{topMovies.overview}</p>
             <button className="mt-2 text-sm border gap-6 max-w-lg text-white" >View More</button>
            </div>
          </div>
       )}

       <MoviesRow movies={trending} categoryTitle="Trending Now"/>
       <MoviesRow movies={topMostMovies} categoryTitle="Top Most Movies"/>
       <MoviesRow movies={moreMovies} categoryTitle="More to watch"/>
    </div>
  );
}
