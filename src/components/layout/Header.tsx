import type React from "react";

const Header: React.FC = () => {
  return (
    <header className="mb-12 text-center">
      <h1 className="mb-2 text-3xl sm:text-5xl font-bold text-white [text-shadow:_0_2px_10px_rgba(0,0,0,0.3)]">
        TMDB Movie Search
      </h1>
      <p className="text-xl text-white/90">
        Find your favorite movies with powerful search and autocomplete
      </p>
    </header>
  )
}

export default Header;