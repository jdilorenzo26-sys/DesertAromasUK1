export default function Navbar() {
  return (
    <nav className="w-full px-6 py-4 flex justify-between items-center bg-white shadow-sm">
      <h1 className="text-2xl font-semibold tracking-wide text-[#bfa14a]">Desert Aromas</h1>
      <div className="space-x-6 text-lg">
        <a href="/" className="hover:text-[#bfa14a]">Home</a>
        <a href="/collections" className="hover:text-[#bfa14a]">Collections</a>
        <a href="/contact" className="hover:text-[#bfa14a]">Contact</a>
      </div>
    </nav>
  );
}
