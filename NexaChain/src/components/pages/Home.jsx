import React from "react";
import Header from "../layout/Header";
import Footer from "../layout/Footer";
import "../styles/Home.css";

const Home = () => {
  return (
    <div>
      <Header />
      <main>
        <h1>This is the Home Page</h1>
      </main>
      <Footer />
    </div>
  );
};

export default Home;
