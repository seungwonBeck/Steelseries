import { useEffect, useRef, useState } from 'react'
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight, Download } from 'lucide-react'
import { motion } from 'motion/react'
import { A11y, Autoplay, EffectFade, Keyboard } from 'swiper/modules'
import { Swiper, SwiperSlide } from 'swiper/react'
import 'swiper/css'
import 'swiper/css/effect-fade'
import { assetUrl } from '../utils/assetUrl'

const revealVariants = {
  hidden: { opacity: 0, y: 56 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.75, ease: [0.22, 1, 0.36, 1] },
  },
}

const staggerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.1, delayChildren: 0.08 },
  },
}

const cardVariants = {
  hidden: { opacity: 0, y: 36 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
  },
}

const revealOnScroll = {
  initial: 'hidden',
  whileInView: 'visible',
  viewport: { once: true, amount: 0.16 },
  variants: revealVariants,
}

const categoryFeatures = [
  { category: '헤드셋', title: 'HEAR EVERYTHING', image: assetUrl('products/008-arctis-nova-7-wireless-gen-2.webp'), index: '01' },
  { category: '마우스', title: 'MOVE FASTER', image: assetUrl('products/017-aerox-3-wireless-gen-2.webp'), index: '02' },
  { category: '키보드', title: 'ACT FIRST', image: assetUrl('products/033-apex-pro-tkl-gen-3-white.webp'), index: '03' },
  { category: '마우스패드', title: 'CONTROL THE FIELD', image: assetUrl('products/044-qck-performance-balance.webp'), index: '04' },
  { category: '마이크', title: 'BE HEARD', image: assetUrl('products/050-alias.webp'), index: '05' },
  { category: '스피커', title: 'FILL THE ARENA', image: assetUrl('products/053-arena-7.webp'), index: '06' },
  { category: '컨트롤러', title: 'PLAY ANYWHERE', image: assetUrl('products/055-nimbus-cloud.webp'), index: '07' },
  { category: '액세서리', title: 'COMPLETE YOUR SETUP', image: assetUrl('products/059-alias-boom-arm.webp'), index: '08' },
  { category: '번들', title: 'BUILD THE FULL LOADOUT', image: assetUrl('products/092-content-creator-bundle.webp'), index: '09' },
]

const featuredGear = [
  { id: 33, category: '키보드', name: 'Apex Pro TKL Gen 3 - White', image: assetUrl('products/033-apex-pro-tkl-gen-3-white.webp'), copy: '속도와 정밀함을 위한 차세대 래피드 트리거.' },
  { id: 17, category: '마우스', name: 'Aerox 3 Wireless Gen 2', image: assetUrl('products/017-aerox-3-wireless-gen-2.webp'), copy: '가벼운 움직임과 자유로운 무선 퍼포먼스.' },
  { id: 8, category: '헤드셋', name: 'Arctis Nova 7 Wireless Gen 2', image: assetUrl('products/008-arctis-nova-7-wireless-gen-2.webp'), copy: '모든 플랫폼을 하나로 연결하는 게임 오디오.' },
]

const heroSlides = [
  {
    label: 'PERFORMANCE GEAR / 2026',
    eyebrow: 'ENGINEERED TO WIN',
    title: 'FORGED',
    outlinedTitle: 'FOR GLORY',
    image: assetUrl('main1.jpg'),
    caption: '승리를 위한 감각은 우연이 아닙니다.\n플레이의 모든 순간을 더 빠르고 선명하게.',
    primaryLabel: '모든 제품 보기',
    secondaryLabel: '컬렉션 탐색',
    secondaryHref: '#collections',
  },
  {
    label: '04 / MADE WITH ESPORTS',
    eyebrow: 'BUILT WITH PRO PLAYERS',
    title: 'PRESSURE',
    outlinedTitle: 'MAKES LEGENDS',
    image: assetUrl('main2.png'),
    caption: '프로의 피드백에서 시작해\n모든 플레이어의 승리로 완성됩니다.',
    primaryLabel: '승리의 장비 보기',
    secondaryLabel: '컬렉션 탐색',
    secondaryHref: '#collections',
  },
  {
    label: '05 / STEELSERIES GG',
    eyebrow: 'ONE APP FOR ALL YOUR GEAR',
    title: 'ONE\nAPP.\nALL\nYOUR',
    outlinedTitle: 'GEAR',
    image: assetUrl('main5.jpg'),
    caption: '장비 설정, 게임 오디오, 순간 캡처까지.\n하드웨어의 가능성을 하나의 앱으로 완성하세요.',
    primaryLabel: 'WINDOWS / MAC 다운로드',
    primaryHref: 'https://steelseries.com/gg',
    secondaryLabel: '앱 다운로드',
    secondaryHref: 'https://steelseries.com/gg/download',
    secondaryExternal: true,
    downloadActions: true,
  },
]

const HomePage = ({ onSelectCategory, onOpenProduct }) => {
  const swiperRef = useRef(null)
  const [activeSlide, setActiveSlide] = useState(0)
  const [reduceMotion, setReduceMotion] = useState(false)

  useEffect(() => {
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    const updateMotionPreference = () => setReduceMotion(motionQuery.matches)

    updateMotionPreference()
    motionQuery.addEventListener('change', updateMotionPreference)

    const handleSliderNavigation = (event) => {
      const slideIndex = { gaming: 1, software: 2 }[event.detail]
      if (slideIndex !== undefined) swiperRef.current?.slideTo(slideIndex)
    }

    window.addEventListener('home-slider:navigate', handleSliderNavigation)

    return () => {
      motionQuery.removeEventListener('change', updateMotionPreference)
      window.removeEventListener('home-slider:navigate', handleSliderNavigation)
    }
  }, [])

  return (
    <main className="home-page">
      <section className="home-hero" aria-label="SteelSeries 주요 콘텐츠 슬라이더">
        <span className="home-slider-anchor" id="gaming" aria-hidden="true" />
        <span className="home-slider-anchor" id="software" aria-hidden="true" />

        <Swiper
          className="home-hero__swiper"
          modules={[A11y, Autoplay, EffectFade, Keyboard]}
          effect="fade"
          fadeEffect={{ crossFade: true }}
          speed={900}
          rewind
          grabCursor={!reduceMotion}
          keyboard={{ enabled: true }}
          autoplay={reduceMotion ? false : {
            delay: 6500,
            disableOnInteraction: false,
            pauseOnMouseEnter: true,
          }}
          onSwiper={(swiper) => { swiperRef.current = swiper }}
          onSlideChange={(swiper) => setActiveSlide(swiper.realIndex)}
        >
          {heroSlides.map((slide, index) => (
            <SwiperSlide key={slide.label}>
              <article className={`home-hero__slide home-hero__slide--${index + 1}`}>
                <img className="home-hero__image" src={slide.image} alt="" />
                <div className="home-hero__veil" aria-hidden="true" />

                <div className="home-hero__topline">
                  <span>{slide.label}</span>
                  <span>{String(index + 1).padStart(2, '0')} / {String(heroSlides.length).padStart(2, '0')} — SEOUL</span>
                </div>

                <div className="home-hero__content">
                  <p>{slide.eyebrow}</p>
                  <h1 id={index === 0 ? 'home-hero-title' : undefined}>
                    {slide.title}
                    <span>{slide.outlinedTitle}<span className="home-hero__dot">.</span></span>
                  </h1>
                </div>

                <div className="home-hero__bottom">
                  <div className="home-hero__actions">
                    {slide.primaryHref ? (
                      <a href={slide.primaryHref} target="_blank" rel="noreferrer">
                        {slide.primaryLabel}
                        {slide.downloadActions
                          ? <Download size={19} aria-hidden="true" />
                          : <ArrowUpRight size={20} aria-hidden="true" />}
                      </a>
                    ) : (
                      <button type="button" onClick={() => onSelectCategory('전체')}>
                        {slide.primaryLabel}
                        <ArrowUpRight size={20} aria-hidden="true" />
                      </button>
                    )}
                    <a
                      href={slide.secondaryHref}
                      target={slide.secondaryExternal ? '_blank' : undefined}
                      rel={slide.secondaryExternal ? 'noreferrer' : undefined}
                    >
                      {slide.secondaryLabel}
                      {slide.downloadActions
                        ? <Download size={18} aria-hidden="true" />
                        : <ArrowDown size={18} aria-hidden="true" />}
                    </a>
                  </div>

                  <p className="home-hero__caption">
                    {slide.caption.split('\n').map((line) => <span key={line}>{line}</span>)}
                  </p>
                </div>
              </article>
            </SwiperSlide>
          ))}
        </Swiper>

        <div className="home-hero__slider-ui">
          <button type="button" aria-label="이전 슬라이드" onClick={() => swiperRef.current?.slidePrev()}>
            <ArrowLeft size={17} aria-hidden="true" />
          </button>
          <div className="home-hero__pagination" aria-label="슬라이드 선택">
            {heroSlides.map((slide, index) => (
              <button
                type="button"
                className={index === activeSlide ? 'is-active' : ''}
                aria-label={`${index + 1}번 슬라이드: ${slide.label}`}
                aria-current={index === activeSlide ? 'true' : undefined}
                onClick={() => swiperRef.current?.slideTo(index)}
                key={slide.label}
              >
                <span>{String(index + 1).padStart(2, '0')}</span>
              </button>
            ))}
          </div>
          <button type="button" aria-label="다음 슬라이드" onClick={() => swiperRef.current?.slideNext()}>
            <ArrowRight size={17} aria-hidden="true" />
          </button>
        </div>
      </section>

      <motion.section className="home-featured" aria-labelledby="featured-title" {...revealOnScroll}>
        <div className="home-featured__heading">
          <button className="home-featured__more" type="button" onClick={() => onSelectCategory('전체')}>
            MORE <span>더 보기</span>
            <ArrowUpRight size={18} aria-hidden="true" />
          </button>
          <h2 id="featured-title">THE WINNING<br />SETUP<span>.</span></h2>
        </div>

        <motion.div
          className="home-featured__grid"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          variants={staggerVariants}
        >
          {featuredGear.map((product, index) => (
            <motion.button
              type="button"
              className="home-feature-card"
              key={product.name}
              onClick={() => onOpenProduct(product.id)}
              variants={cardVariants}
              whileHover={{ y: -8 }}
              whileTap={{ scale: 0.985 }}
            >
              <div className="home-feature-card__image">
                <img src={product.image} alt="" />
                <span>0{index + 1}</span>
              </div>
              <div className="home-feature-card__copy">
                <span>{product.category}</span>
                <ArrowUpRight size={20} aria-hidden="true" />
                <strong>{product.name}</strong>
                <p>{product.copy}</p>
              </div>
            </motion.button>
          ))}
        </motion.div>
      </motion.section>

      <motion.section className="home-collections" id="collections" aria-labelledby="collection-title" {...revealOnScroll}>
        <div className="home-section-heading">
          <p className="home-section-label">SHOP BY CATEGORY</p>
          <h2 id="collection-title">FIND YOUR<br />ADVANTAGE<span>.</span></h2>
          <p>플레이 스타일에 맞는 장비부터 시작하세요.</p>
        </div>

        <motion.div
          className="home-category-grid"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.12 }}
          variants={staggerVariants}
        >
          {categoryFeatures.map((item) => (
            <motion.button
              type="button"
              className="home-category-card"
              key={item.category}
              onClick={() => onSelectCategory(item.category)}
              variants={cardVariants}
              whileHover={{ y: -8 }}
              whileTap={{ scale: 0.985 }}
            >
              <img src={item.image} alt="" />
              <span className="home-category-card__shade" aria-hidden="true" />
              <span className="home-category-card__meta">
                <span>{item.index} / {item.category}</span>
                <ArrowUpRight size={22} aria-hidden="true" />
              </span>
              <strong>{item.title}</strong>
            </motion.button>
          ))}
        </motion.div>
      </motion.section>

      <motion.section className="home-intro" id="about" aria-labelledby="home-intro-title" {...revealOnScroll}>
        <p className="home-section-label">OUR STANDARD</p>
        <div className="home-intro__copy">
          <h2 id="home-intro-title">GOOD IS<br />NOT ENOUGH<span>.</span></h2>
          <div>
            <p>
              게임을 바꾸는 것은 작은 차이입니다. 더 빠른 입력, 더 정확한 움직임,
              더 선명한 사운드를 하나의 퍼포먼스로 설계합니다.
            </p>
            <span>BUILT FOR THE ONES WHO REFUSE TO SETTLE.</span>
          </div>
        </div>
        <div className="home-intro__metrics" aria-label="브랜드 핵심 가치">
          <div><strong>01</strong><span>PRECISION<br />정밀한 컨트롤</span></div>
          <div><strong>02</strong><span>SPEED<br />즉각적인 반응</span></div>
          <div><strong>03</strong><span>IMMERSION<br />깊이 있는 몰입</span></div>
        </div>
      </motion.section>

      <motion.section className="home-support" id="support" aria-labelledby="support-title" {...revealOnScroll}>
        <div className="home-support__heading">
          <p className="home-section-label">PLAYER SUPPORT</p>
          <h2 id="support-title">STAY IN<br />THE GAME<span>.</span></h2>
        </div>
        <div className="home-support__links">
          <a href="https://support.steelseries.com/" target="_blank" rel="noreferrer">
            <span>01</span><strong>고객 지원</strong><ArrowUpRight aria-hidden="true" />
          </a>
          <a href="https://support.steelseries.com/" target="_blank" rel="noreferrer">
            <span>02</span><strong>제품 정보 가이드</strong><ArrowUpRight aria-hidden="true" />
          </a>
          <a href="https://steelseries.com/gg" target="_blank" rel="noreferrer">
            <span>03</span><strong>드라이버 및 소프트웨어</strong><ArrowUpRight aria-hidden="true" />
          </a>
        </div>
      </motion.section>
    </main>
  )
}

export default HomePage
