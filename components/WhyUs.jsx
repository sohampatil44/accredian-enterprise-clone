import SectionHeading from "./SectionHeading";

const points = [
  {
    title: "Industry-aligned curriculum",
    description:
      "Content built with practitioners and updated as tools and best practices evolve.",
  },
  {
    title: "Dedicated success manager",
    description:
      "A single point of contact to track progress, resolve blockers, and report ROI to stakeholders.",
  },
  {
    title: "Flexible delivery",
    description:
      "Live cohorts, self-paced modules, or a blended format — whatever fits your team's schedule.",
  },
  {
    title: "Outcome reporting",
    description:
      "Dashboards and assessments so L&D leaders can show measurable skill improvement.",
  },
];

export default function WhyUs() {
  return (
    <section id="why-us" className="bg-gray-50 py-20">
      <div className="max-w-7xl mx-auto px-5">
        <SectionHeading
          eyebrow="Why Partner With Us"
          title="Learning that shows up in performance, not just certificates"
        />
        <div className="grid sm:grid-cols-2 gap-8">
          {points.map((point, i) => (
            <div key={point.title} className="flex gap-4">
              <div className="w-9 h-9 shrink-0 rounded-full bg-brand-600 text-white text-sm font-bold flex items-center justify-center">
                {i + 1}
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 mb-1">{point.title}</h3>
                <p className="text-sm text-gray-600">{point.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
