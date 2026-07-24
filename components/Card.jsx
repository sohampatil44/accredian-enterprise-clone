export default function Card({ icon, title, description }) {
  return (
    <div className="bg-white border border-gray-100 rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow">
      {icon && (
        <div className="w-11 h-11 rounded-lg bg-brand-50 text-brand-600 flex items-center justify-center text-xl mb-4">
          {icon}
        </div>
      )}
      <h3 className="font-semibold text-gray-900 mb-2">{title}</h3>
      <p className="text-sm text-gray-600">{description}</p>
    </div>
  );
}
