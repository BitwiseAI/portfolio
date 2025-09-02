export default function Contact() {
  return (
    <section id="contact" className="bg-black text-white py-20 px-6 text-center border-t border-white/10">
      <h2 className="text-3xl md:text-4xl font-bold mb-4">Get in Touch</h2>
      <p className="text-gray-400 mb-8">Let’s collaborate or discuss opportunities.</p>
      <a
        href="mailto:your-email@example.com"
        className="px-6 py-3 bg-white text-black rounded-lg font-semibold shadow hover:shadow-md"
      >
        Contact Me
      </a>
    </section>
  );
}
