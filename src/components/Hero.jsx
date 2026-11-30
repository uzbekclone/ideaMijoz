import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation, Pagination } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

import banner1 from "../assets/banners/banner1.jpg";
import banner2 from "../assets/banners/banner2.jpg";
import banner3 from "../assets/banners/banner3.jpg";
import banner4 from "../assets/banners/banner4.jpg";

import side1 from "../assets/banners/side1.jpg";
import side2 from "../assets/banners/side2.jpg";

function Hero() {
  return (
    <section className="max-w-[1400px] mx-auto px-4 py-6">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Chap tomon: Katta slayder (2 ustun) */}
        <div className="lg:col-span-2 rounded-2xl overflow-hidden">
          <Swiper
            modules={[Autoplay, Navigation, Pagination]}
            navigation
            pagination={{ clickable: true }}
            autoplay={{ delay: 4000, disableOnInteraction: false }}
            loop={true}
            className="h-[250px] md:h-[400px] w-full"
          >
            {[banner1, banner2, banner3, banner4].map((banner, index) => (
              <SwiperSlide key={index}>
                <img
                  src={banner}
                  alt={`Banner ${index + 1}`}
                  className="w-full h-full object-cover"
                />
              </SwiperSlide>
            ))}
          </Swiper>
        </div>

        {/* O'ng tomon: 2 ta kichik banner (ustma-ust) */}
        {/* O'ng tomon: 2 ta kichik banner (ustma-ust) */}
<div className="lg:col-span-1 flex flex-col gap-4 h-[250px] md:h-[400px]">
  
  {/* Birinchi kichik banner */}
  <div className="rounded-2xl overflow-hidden flex-1 bg-gray-100">
    <img
      src={banner4}
      alt="Side Banner 1"
      className="w-full h-full object-cover"
    />
  </div>

  {/* Ikkinchi kichik banner */}
  <div className="rounded-2xl overflow-hidden flex-1 bg-gray-100">
    <img
      src={side2}
      alt="Side Banner 2"
      className="w-full h-full object-cover"
    />
  </div>

</div>
      </div>
    </section>
  );
}

export default Hero;