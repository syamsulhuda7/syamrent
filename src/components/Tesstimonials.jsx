import { motion } from "framer-motion";

function Testimonials() {
  return (
    <section id="testimoni" className="py-20 bg-gray-50">
      <div className="max-w-6xl mx-auto px-6 text-center">
        <h3 className="text-3xl font-bold mb-12">Apa Kata Pelanggan?</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {[
            {
              name: "Budi — Tulungagung",
              text: "Mobil bersih, wangi, dan prosesnya sangat cepat. Recommended!",
            },
            {
              name: "Andi — Sumbergempol",
              text: "Motor siap pakai, performa bagus, harganya juga bersahabat.",
            },
          ].map((t, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.2 }}
              className="bg-white p-8 rounded-2xl shadow-md text-left"
            >
              <p className="text-gray-700 italic mb-4">“{t.text}”</p>
              <h4 className="text-blue-600 font-semibold">{t.name}</h4>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Testimonials;
