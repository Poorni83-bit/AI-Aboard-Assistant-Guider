export default function Card({ title, description }) {
  return (
    <div className="bg-cardBg text-softWhite rounded-2xl p-6 shadow-lg hover:shadow-glow transition duration-300">
      <h2 className="text-lg font-bold mb-2">{title}</h2>
      <p className="text-sm">{description}</p>
    </div>
  );
}