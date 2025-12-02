import { motion } from "framer-motion";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";

// IMPORT WAJIB
import "swiper/css";
import "swiper/css/autoplay";

function VehicleList() {
  const vehicles = [
    {
      name: "Toyota Avanza",
      price: "Rp 350.000/hari",
      img: "https://images.unsplash.com/photo-1542362567-b07e54358753?q=80",
    },
    {
      name: "Honda Brio",
      price: "Rp 300.000/hari",
      img: "https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?q=80",
    },
    {
      name: "Xenia 2017",
      price: "Rp 330.000/hari",
      img: "https://images.unsplash.com/photo-1555215695-3004980ad54e?q=80",
    },
    {
      name: "NMax",
      price: "Rp 120.000/hari",
      img: "https://images.unsplash.com/photo-1558981033-0f0309284409?q=80",
    },
    {
      name: "Vario 150",
      price: "Rp 110.000/hari",
      img: "https://images.unsplash.com/photo-1580310614729-ccd69652491d?q=80",
    },
  ];

  return (
    <section id="kendaraan" className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        <h3 className="text-3xl font-bold text-center mb-12">
          Daftar Kendaraan
        </h3>

        <Swiper
          modules={[Autoplay]}
          spaceBetween={20}
          slidesPerView={3}
          loop={true}
          speed={6000}
          autoplay={{
            delay: 0,
            disableOnInteraction: false,
            pauseOnMouseEnter: true,
          }}
          grabCursor={true}
          className="py-5"
        >
          {vehicles.map((v, i) => (
            <SwiperSlide key={i}>
              <motion.div
                whileHover={{ scale: 1.04 }}
                className="bg-gray-100 rounded-2xl shadow-sm hover:shadow-lg transition overflow-hidden"
              >
                <img src={v.img} className="w-full h-48 object-cover" />
                <div className="p-5">
                  <h4 className="text-xl font-semibold mb-1">{v.name}</h4>
                  <p className="text-blue-600 font-bold mb-3">{v.price}</p>
                  <a
                    href="https://wa.me/628123456789"
                    className="inline-block bg-blue-600 text-white px-4 py-2 rounded-lg text-sm hover:bg-blue-700 transition"
                  >
                    Sewa Sekarang
                  </a>
                </div>
              </motion.div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
}

export default VehicleList;
