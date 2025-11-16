import React from "react";
import Header from "./components/layout/Header";
import Footer from "./components/layout/Footer";
import RoutesPage from "./routes";

const App = () => {
  return (
    <>
      <Header />

      <main className="pt-20 min-h-screen bg-gray-50">
        <RoutesPage />
      </main>

      <Footer />
    </>
  );
};

export default App;
