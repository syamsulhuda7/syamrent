import { motion } from "framer-motion";

function Hero() {
  return (
    <section className="pt-32 pb-20 px-6 max-w-6xl mx-auto flex flex-col md:flex-row items-center gap-10">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        className="flex-1"
      >
        <h2 className="text-4xl md:text-5xl font-extrabold leading-tight mb-4">
          Sewa Mobil & Motor <span className="text-blue-600">Mudah</span> dan{" "}
          <span className="text-blue-600">Cepat</span>
        </h2>
        <p className="text-gray-600 text-lg mb-6">
          Armada bersih, harga terjangkau, dan siap digunakan kapan saja. Pesan
          lewat WhatsApp hanya 1 klik.
        </p>
        <a
          href="https://wa.me/628123456789"
          className="inline-block bg-blue-600 text-white px-8 py-3 rounded-xl shadow-md hover:bg-blue-700 transition"
        >
          Sewa Sekarang
        </a>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.7, delay: 0.2 }}
        className="flex-1 flex justify-center"
      >
        <img
          src="https://images.unsplash.com/photo-1503376780353-7e6692767b70?q=80"
          className="w-full max-w-md rounded-3xl shadow-lg"
        />
      </motion.div>
    </section>
  );
}

export default Hero;
