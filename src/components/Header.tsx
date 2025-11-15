import Image from "next/image";
import Link from "next/link";

export default function Header(){
return(
    <header className="fixed top-0 left-0 right-0 bg-black/60 backdrop-blur z-50">
       <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-3">
           <Image src="/logo.png" alt="logo" width={40} height={40}/>
           <span className="font-bold text-white">Movies World</span>
          </Link>
          <nav className="space-x-4 hidden md:block text-white">
            <Link href="/" className="hover:underline">Home</Link>
            <Link href="/trending" className="hover:underline">Trending</Link>
            <Link href="/my-list" className="hover:underline">My List</Link>
          </nav>
       </div>
    </header>
)
}