import './App.css';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import BackgroundFX from './components/BackgroundFX';
import Home from './pages/Home';
import Projects from './pages/Projects';
import About from './pages/About';
import Contact from './pages/Contact';

function App() {
  return (
    <div className="relative min-h-screen bg-gradient-to-br from-gray-900 to-black">
      <BackgroundFX />
      <Navbar />
      <Home />
      <Projects />
      <About />
      <Contact />
      <Footer />
    </div>
  );
}

export default App;
