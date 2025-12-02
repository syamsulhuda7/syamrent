function Navbar() {
  return (
    <nav className="fixed top-0 left-0 w-full bg-white/70 backdrop-blur-md shadow-sm z-50">
      <div className="max-w-6xl mx-auto px-4 py-3 flex justify-between items-center">
        <h1 className="text-2xl font-bold text-blue-600">SyamRent</h1>
        <div className="hidden md:flex gap-6 text-sm font-medium">
          <a href="#layanan" className="hover:text-blue-600">
            Layanan
          </a>
          <a href="#kendaraan" className="hover:text-blue-600">
            Kendaraan
          </a>
          <a href="#testimoni" className="hover:text-blue-600">
            Testimoni
          </a>
          <a href="#kontak" className="hover:text-blue-600">
            Kontak
          </a>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
