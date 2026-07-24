export default function Hero() {
  return (
    <section id="top" className="bg-gradient-to-b from-brand-50 to-white">
      <div className="max-w-7xl mx-auto px-5 py-16 md:py-24 grid md:grid-cols-2 gap-10 items-center">
        <div>
          <span className="inline-block bg-brand-100 text-brand-700 text-xs font-semibold px-3 py-1 rounded-full mb-4">
            For Enterprises &amp; Institutions
          </span>
          <h1 className="text-3xl md:text-5xl font-extrabold leading-tight text-gray-900">
            Upskill your workforce with{" "}
            <span className="text-brand-600">industry-ready</span> learning
            programs
          </h1>
          <p className="mt-5 text-gray-600 text-base md:text-lg">
            Partner with us to design custom upskilling journeys in data
            science, product management, and emerging tech — built for teams
            that want measurable outcomes.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row gap-4">
            <a
              href="#contact"
              className="text-center bg-brand-600 hover:bg-brand-700 text-white font-semibold px-6 py-3 rounded-lg transition-colors"
            >
              Request a Demo
            </a>
            <a
              href="#programs"
              className="text-center border border-gray-300 hover:border-brand-600 hover:text-brand-600 font-semibold px-6 py-3 rounded-lg transition-colors"
            >
              Explore Programs
            </a>
          </div>

          <div className="mt-10 flex gap-8">
            <div>
              <p className="text-2xl font-bold text-gray-900">500+</p>
              <p className="text-sm text-gray-500">Enterprise Partners</p>
            </div>
            <div>
              <p className="text-2xl font-bold text-gray-900">50k+</p>
              <p className="text-sm text-gray-500">Learners Upskilled</p>
            </div>
            <div>
              <p className="text-2xl font-bold text-gray-900">4.7/5</p>
              <p className="text-sm text-gray-500">Average Rating</p>
            </div>
          </div>
        </div>

        <div className="relative">
          <div className="aspect-square md:aspect-[4/3] rounded-2xl bg-gradient-to-br from-brand-500 to-brand-700 shadow-xl flex items-center justify-center p-8">
            <div className="w-full h-full rounded-xl bg-white/10 border border-white/20 flex items-center justify-center text-white text-center px-6">
              <p className="font-semibold text-lg">
                Custom cohort-based learning, delivered with your L&amp;D team.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
