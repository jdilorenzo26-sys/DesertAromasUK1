import products from "../data/products.json";

export default function Featured() {
  const featured = products.filter(p => p.featured);
  return (
    <section className="px-6 py-12">
      <h3 className="text-2xl font-semibold text-[#3c3220] mb-6">Featured Products</h3>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {featured.map(p => (
          <div key={p.id} className="border rounded-xl shadow-sm p-4 bg-white hover:shadow-md transition">
            <img src={p.image} alt={p.name} className="w-full h-64 object-cover rounded-lg" />
            <h4 className="mt-4 text-lg font-medium text-[#3c3220]">{p.name}</h4>
            <p className="text-sm text-gray-600">{p.description}</p>
            <p className="mt-2 text-[#bfa14a] font-semibold">£{p.price}</p>
            <a href={p.link} target="_blank" className="mt-3 inline-block px-4 py-2 rounded-lg bg-[#bfa14a] text-white hover:opacity-90">Shop Now</a>
          </div>
        ))}
      </div>
    </section>
  );
}
