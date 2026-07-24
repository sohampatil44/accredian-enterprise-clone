import SectionHeading from "./SectionHeading";

const testimonials = [
  {
    quote:
      "Our engineering team's delivery speed improved noticeably after the full stack cohort. The reporting made it easy to justify the investment.",
    name: "Head of L&D",
    company: "Mid-size Fintech Company",
  },
  {
    quote:
      "The program felt tailored to us, not a generic course. Instructors adapted examples to our actual product problems.",
    name: "VP Engineering",
    company: "SaaS Startup",
  },
  {
    quote:
      "Great balance of live sessions and self-paced content. Our team could learn without derailing sprint commitments.",
    name: "People Operations Lead",
    company: "E-commerce Company",
  },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="max-w-7xl mx-auto px-5 py-20">
      <SectionHeading
        eyebrow="Success Stories"
        title="What partner teams say"
      />
      <div className="grid md:grid-cols-3 gap-6">
        {testimonials.map((t) => (
          <figure
            key={t.name}
            className="bg-white border border-gray-100 rounded-xl p-6 shadow-sm"
          >
            <blockquote className="text-sm text-gray-700 mb-4">
              “{t.quote}”
            </blockquote>
            <figcaption>
              <p className="font-semibold text-gray-900 text-sm">{t.name}</p>
              <p className="text-xs text-gray-500">{t.company}</p>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
