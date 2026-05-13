import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Categories from "../components/Categories";

const Home = () => {
  return (
    <main className="bg-black text-white overflow-hidden">
      <Navbar />
      <Hero />
      <Categories />
    </main>
  );
};

export default Home;
