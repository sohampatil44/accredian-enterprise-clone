import SectionHeading from "./SectionHeading";
import Card from "./Card";

const programs = [
  {
    icon: "📊",
    title: "Data Science & AI",
    description:
      "Applied programs covering machine learning, analytics, and GenAI, co-designed with your business goals.",
  },
  {
    icon: "🧭",
    title: "Product Management",
    description:
      "Build a strong bench of product thinkers with frameworks used by top product-led companies.",
  },
  {
    icon: "💻",
    title: "Full Stack Development",
    description:
      "Hands-on engineering tracks covering modern frontend, backend, and cloud-native practices.",
  },
  {
    icon: "📈",
    title: "Leadership & Strategy",
    description:
      "Cohort programs for managers and senior ICs to sharpen decision-making and cross-functional leadership.",
  },
];

export default function Programs() {
  return (
    <section id="programs" className="max-w-7xl mx-auto px-5 py-20">
      <SectionHeading
        eyebrow="What We Offer"
        title="Programs built for enterprise outcomes"
        subtitle="Every track is customizable — content, pacing, and assessments are tailored to your team's skill gaps."
      />
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {programs.map((p) => (
          <Card key={p.title} {...p} />
        ))}
      </div>
    </section>
  );
}
