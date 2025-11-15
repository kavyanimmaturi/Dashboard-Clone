import { Movie, TMDBListResponse } from "@/types";

const API_Key = process.env.TMDB_API_KEY
const BASE = 'https://api.themoviedb.org/3'

if(!API_Key) {
    throw new Error("TMDB_API_KEY missing in .env.local")
}

export async function searchPopular():
Promise<TMDBListResponse> {
    const res = await fetch(`${BASE}/movie/popular?api_key=${API_Key}&language=en-US&page=1`,{next: {revalidate: 60 * 10}})
    if (!res.ok) throw new Error("Failed to fetch popular movies")
        return res.json()
}

export async function fetchMovieById(id:string | number):
Promise<Movie> {
    const res = await fetch(`${BASE}/movie/${id}?api_key=${API_Key}&language=en-US&page=1`,{next: {revalidate: 60 * 10}})
    if(!res.ok) throw new Error("Failed to fetch movie details")
        return res.json()
}

export function posterUrl(path:string | null | undefined, size='w500'){
    if(!path) return "null"
    return `${process.env.NEXT_PUBLIC_IMAGE_BASE}/t/p/${size}${path}`
}