const partners = ["Nexora", "Vertexa", "Cloudbay", "Finlytic", "Brightscale", "Orbiton"];

export default function Partners() {
  return (
    <section id="partners" className="bg-gray-50 py-16">
      <div className="max-w-7xl mx-auto px-5">
        <p className="text-center text-sm text-gray-500 font-medium mb-8">
          Trusted by teams at growing companies
        </p>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-6">
          {partners.map((name) => (
            <div
              key={name}
              className="h-16 bg-white border border-gray-100 rounded-lg flex items-center justify-center text-gray-400 font-semibold text-sm"
            >
              {name}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
