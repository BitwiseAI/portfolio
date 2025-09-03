import './App.css';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import { OpenAiCodexAnimatedBackground } from './components/ui/OpenAiCodexAnimatedBackground';
import Home from './pages/Home';
import Projects from './pages/Projects';
import About from './pages/About';
import Contact from './pages/Contact';

function App() {
  return (
    <div className="relative min-h-screen bg-black">
      <div className="fixed inset-0 z-0">
        <OpenAiCodexAnimatedBackground />
      </div>
      <div className="fixed inset-0 z-5 bg-black/60"></div>
      <div className="relative z-10">
        <Navbar />
        <Home />
        <Projects />
        <About />
        <Contact />
        <Footer />
      </div>
    </div>
  );
}

export default App;
