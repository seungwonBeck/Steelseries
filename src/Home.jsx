import React from 'react'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Autoplay, Pagination } from 'swiper/modules'
import 'swiper/css'
import 'swiper/css/pagination'

export default function App() {
    const pagination = {
        clickable: true,
        renderBullet: function (index, className) {
            return '<span class="' + className + '">' + (index + 1) + '</span>'
        },
    }

    return (
        <>
            <Swiper
                pagination={pagination}
                modules={[Pagination, Autoplay]}
                className="mySwiper"
                breakpoints={{
                    1024: {
                        slidesPerView: 1,
                        spaceBetween: 32
                    }
                }}
                autoplay={{ delay: 3500 }}
                loop={true}

            >
                <SwiperSlide><img src="./img/sd1.png" alt="sd1" /></SwiperSlide>
                <SwiperSlide><img src="./img/sd2.png" alt="sd2" /></SwiperSlide>
                <SwiperSlide><img src="./img/sd3.png" alt="sd3" /></SwiperSlide>
            </Swiper>
        </>
    )
}
