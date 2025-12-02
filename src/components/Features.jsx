import { motion } from "framer-motion";

function Features() {
  const items = [
    { title: "Armada Terawat", desc: "Mobil & motor selalu dicek rutin." },
    { title: "Harga Transparan", desc: "Tanpa biaya tersembunyi." },
    { title: "Antar-Jemput", desc: "Gratis antar dalam kota." },
    { title: "Proses Cepat", desc: "Cukup 1 klik lewat WhatsApp." },
  ];

  return (
    <section id="layanan" className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        <h3 className="text-3xl font-bold text-center mb-12">
          Kenapa Memilih Kami?
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {["Armada Terawat", "Harga Transparan", "Antar Jemput Area Kota"].map(
            (item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.15 }}
                className="bg-gray-100 p-6 rounded-2xl shadow-sm hover:shadow-md transition"
              >
                <h4 className="text-xl font-semibold mb-2 text-blue-600">
                  {item}
                </h4>
                <p className="text-gray-600 text-sm">
                  Layanan terbaik dengan kualitas profesional untuk setiap
                  perjalanan.
                </p>
              </motion.div>
            )
          )}
        </div>
      </div>
    </section>
  );
}

export default Features;
