import React from "react";
import HomePage from "../pages/HomePage";
import QueryProvider from "../providers/QueryProvider";

const App: React.FC = () => {
  return (
    <QueryProvider>
      <HomePage />
    </QueryProvider>
  )
};

export default App;