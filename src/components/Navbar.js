export default function Navbar() {
  return (
    <nav className="sticky top-0 z-50 backdrop-blur-md bg-black/70 text-white border-b border-white/10">
      <div className="max-w-6xl mx-auto px-6 sm:px-10 py-4 flex justify-between items-center">
        <a href="#home" className="text-lg sm:text-xl font-bold tracking-tight">Abhishek Pitla</a>
        <div className="hidden md:flex items-center gap-8 text-sm">
          <a href="#home" className="hover:text-gray-300 transition-colors">Home</a>
          <a href="#projects" className="hover:text-gray-300 transition-colors">Projects</a>
          <a href="#about" className="hover:text-gray-300 transition-colors">About</a>
          <a href="#contact" className="hover:text-gray-300 transition-colors">Contact</a>
        </div>
        <div className="md:hidden">
          <a href="#projects" className="px-3 py-1.5 bg-white text-black rounded-lg text-sm font-medium">View Projects</a>
        </div>
      </div>
    </nav>
  );
}
