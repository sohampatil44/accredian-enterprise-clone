const columns = [
  {
    title: "Programs",
    links: ["Data Science & AI", "Product Management", "Full Stack Development", "Leadership & Strategy"],
  },
  {
    title: "Company",
    links: ["About Us", "Careers", "Blog", "Contact"],
  },
  {
    title: "Resources",
    links: ["Case Studies", "Webinars", "FAQs", "Support"],
  },
];

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="max-w-7xl mx-auto px-5 py-14 grid sm:grid-cols-2 md:grid-cols-4 gap-10">
        <div className="md:col-span-1">
          <p className="text-white font-bold text-lg mb-3">Accredian Enterprise</p>
          <p className="text-sm text-gray-400">
            Custom upskilling programs for teams that want measurable, job-ready outcomes.
          </p>
        </div>

        {columns.map((col) => (
          <div key={col.title}>
            <p className="text-white font-semibold text-sm mb-3">{col.title}</p>
            <ul className="space-y-2 text-sm">
              {col.links.map((link) => (
                <li key={link}>
                  <a href="#" className="hover:text-white transition-colors">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="border-t border-gray-800 py-6">
        <p className="text-center text-xs text-gray-500 px-5">
          This is an unofficial, educational partial clone built for a learning assignment and
          is not affiliated with or endorsed by Accredian. © {new Date().getFullYear()}.
        </p>
      </div>
    </footer>
  );
}
