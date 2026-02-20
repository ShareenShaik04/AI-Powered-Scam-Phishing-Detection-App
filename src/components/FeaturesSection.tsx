const features = [
  {
    title: "Instant Analysis",
    desc: "Get a result in seconds with clear signals and a confidence score.",
  },
  {
    title: "Explainable Output",
    desc: "Shows the patterns detected (urgency, links, OTP requests, etc.).",
  },
  {
    title: "Strengthen fraud detection",
    desc: "Enhance your ability to identify and block fraudulent activities with cutting-edge tools designed for maximum accuracy.",
  },
];

export default function FeaturesSection() {
  return (
    <section className="py-14">
      <div className="max-w-6xl mx-auto px-4">
        <h2 className="text-2xl md:text-3xl font-bold text-gray-900 text-center">
          How it helps
        </h2>
       

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {features.map((f) => (
            <div key={f.title} className="bg-white border rounded-2xl p-6 shadow-sm">
              <h3 className="font-semibold text-lg text-gray-900">{f.title}</h3>
              <p className="mt-2 text-sm text-gray-600">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
