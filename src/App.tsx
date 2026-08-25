import { AboutAuthor } from "./components/AboutAuthor";
import { Contact } from "./components/Contact";
import { FeaturedBooks } from "./components/FeaturedBooks";
import { Footer } from "./components/Footer";
import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { Media } from "./components/Media";

function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <FeaturedBooks />
        <AboutAuthor />
        <Media />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

export default App;
