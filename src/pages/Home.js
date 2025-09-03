import { OpenAiCodexAnimatedBackground } from '../components/ui/OpenAiCodexAnimatedBackground';

export default function Home() {
  return (
    <section id="home" className="relative min-h-[92vh] flex flex-col items-center justify-center text-white text-center px-6">
      <div className="fixed inset-0 z-0">
        <OpenAiCodexAnimatedBackground />
      </div>
      <div className="fixed inset-0 z-5 bg-black/60"></div>
      <div className="relative z-10 max-w-3xl mx-auto">
        <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight">Hi, I’m Abhishek Pitla</h1>
        <p className="mt-5 text-base sm:text-lg md:text-xl text-gray-300 leading-relaxed">
          I build intelligent systems that combine AI, automation, and clean design. 
          Explore my live projects below.
        </p>
        <a
          href="#projects"
          className="inline-block mt-10 px-6 py-3 bg-white text-black rounded-lg font-semibold shadow-lg hover:shadow-xl transition"
        >
          View Projects
        </a>
      </div>
    </section>
  );
}
