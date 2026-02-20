export default function HeroSection() {
  return (
    <section className="bg-gradient-to-r from-red-600 to-orange-500 text-white">
      <div className="max-w-6xl mx-auto px-4 py-14">
        <h1 className="text-3xl md:text-5xl font-extrabold leading-tight">
          Detect scams before you click
        </h1>
        <p className="mt-4 max-w-2xl text-white/90 text-base md:text-lg">
          Paste a suspicious message and get an instant prediction with a confidence score.
          Built for SMS, email, WhatsApp, and social media scams.
        </p>

        <div className="mt-6 flex flex-wrap gap-3 text-sm">
          <span className="bg-white/15 px-3 py-1 rounded-full">Phishing</span>
          <span className="bg-white/15 px-3 py-1 rounded-full">Lottery scams</span>
          <span className="bg-white/15 px-3 py-1 rounded-full">Bank impersonation</span>
          <span className="bg-white/15 px-3 py-1 rounded-full">Job scams</span>
        </div>
      </div>
    </section>
  );
}
