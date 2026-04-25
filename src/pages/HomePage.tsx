import React from "react";
import Header from "../components/layout/Header";

const HomePage: React.FC = () => {
  return (
    <div className="min-h-screen bg-black bg-gradient-to-br from-[#667eea] to-[#764ba2]">
      <div className="max-w-6xl px-4 py-8 mx-auto">
        <Header />
      </div>
    </div>
  );
};

export default HomePage;