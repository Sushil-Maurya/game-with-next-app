"use client";

import MemoryGame from "./components/game";
import Navbar from "./components/Navbar";

export default function Home() {

  return (
    <div
    //  className="flex flex-col items-center justify-center min-h-screen bg-[var(--body-color)] transition-all"
     className="min-h-screen w-full flex flex-col font-sans transition-all"
     >
      <Navbar />
      <main className="flex-1 w-full h-full flex items-center justify-center p-8">
        
          <MemoryGame />
         
      </main>
    </div>
  );
}
