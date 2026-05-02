import Header from './components/Header';
import Hero from './components/Hero';
import Features from './components/Features';
import Gallery from './components/Gallery';
import Download from './components/Download';
import Snippets from './components/Snippets';
import Donate from './components/Donate';
import Credits from './components/Credits';
import Footer from './components/Footer';

function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Features />
        <Gallery />
        <Download />
        <Snippets />
        <Donate />
        <Credits />
      </main>
      <Footer />
    </>
  );
}

export default App;