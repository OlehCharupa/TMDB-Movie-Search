import React, { useState } from "react";
import Header from "../components/layout/Header";
import SearchSection from "../features/search/components/SearchSection";
import MoviesSection from "../features/movies/components/MoviesSection";
import { mockMovies } from "../data/mockData";

const HomePage: React.FC = () => {
  const [query, setQuery] = useState<string>('');

  return (
    <div className="min-h-screen bg-black bg-gradient-to-br from-[#667eea] to-[#764ba2]">
      <div className="max-w-6xl px-4 py-8 mx-auto">
        <Header />
        
        <SearchSection query={query} onChange={setQuery}/>

        <MoviesSection movies={mockMovies} total={mockMovies.length} loading={false} />
      </div>
    </div>
  );
};

export default HomePage;