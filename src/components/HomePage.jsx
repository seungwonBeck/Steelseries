import { ArrowDown, ArrowRight, ArrowUpRight } from 'lucide-react'

// 임시 이미지입니다. 실제 메인 이미지가 준비되면 이 배열의 경로만 교체하면 됩니다.
const categoryFeatures = [
  { category: '헤드셋', title: 'HEAR EVERYTHING', image: '/Project_steelseries_img/m9.webp', index: '01' },
  { category: '마우스', title: 'MOVE FASTER', image: '/Project_steelseries_img/m1.webp', index: '02' },
  { category: '키보드', title: 'ACT FIRST', image: '/Project_steelseries_img/m4.webp', index: '03' },
  { category: '마이크', title: 'BE HEARD', image: '/Project_steelseries_img/m7.webp', index: '04' },
  { category: '기타', title: 'COMPLETE THE SETUP', image: '/Project_steelseries_img/m11.webp', index: '05' },
]

const featuredGear = [
  { id: 4, category: '키보드', name: 'APEX PRO TKL GEN 3', image: '/Project_steelseries_img/m4.webp', copy: '속도와 정밀함을 위한 차세대 래피드 트리거.' },
  { id: 2, category: '마우스', name: 'AEROX 3 WIRELESS', image: '/Project_steelseries_img/m2.webp', copy: '가벼운 움직임과 자유로운 무선 퍼포먼스.' },
  { id: 10, category: '헤드셋', name: 'ARCTIS NOVA 7', image: '/Project_steelseries_img/m10.webp', copy: '모든 플랫폼을 하나로 연결하는 게임 오디오.' },
]

const HomePage = ({ onSelectCategory, onOpenProduct }) => (
  <main className="home-page">
    <section className="home-hero" aria-labelledby="home-hero-title">
      <img className="home-hero__image" src="/Project_steelseries_img/main1.jpg" alt="" />
      <div className="home-hero__veil" aria-hidden="true" />

      <div className="home-hero__topline">
        <span>PERFORMANCE GEAR / 2026</span>
        <span>SEOUL — KR</span>
      </div>

      <div className="home-hero__content">
        <p>ENGINEERED TO WIN</p>
        <h1 id="home-hero-title">
          FORGED
          <span>FOR GLORY<span className="home-hero__dot">.</span></span>
        </h1>
      </div>

      <div className="home-hero__bottom">
        <div className="home-hero__actions">
          <button type="button" onClick={() => onSelectCategory('전체')}>
            모든 제품 보기
            <ArrowUpRight size={20} aria-hidden="true" />
          </button>
          <a href="#collections">
            컬렉션 탐색
            <ArrowDown size={18} aria-hidden="true" />
          </a>
        </div>

        <p className="home-hero__caption">
          승리를 위한 감각은 우연이 아닙니다.<br />
          플레이의 모든 순간을 더 빠르고 선명하게.
        </p>
      </div>
    </section>

    <section className="home-intro" id="about" aria-labelledby="home-intro-title">
      <p className="home-section-label">01 / OUR STANDARD</p>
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
    </section>

    <section className="home-collections" id="collections" aria-labelledby="collection-title">
      <div className="home-section-heading">
        <p className="home-section-label">02 / SHOP BY CATEGORY</p>
        <h2 id="collection-title">FIND YOUR<br />ADVANTAGE<span>.</span></h2>
        <p>플레이 스타일에 맞는 장비부터 시작하세요.</p>
      </div>

      <div className="home-category-grid">
        {categoryFeatures.map((item) => (
          <button type="button" className="home-category-card" key={item.category} onClick={() => onSelectCategory(item.category)}>
            <img src={item.image} alt="" />
            <span className="home-category-card__shade" aria-hidden="true" />
            <span className="home-category-card__meta">
              <span>{item.index} / {item.category}</span>
              <ArrowUpRight size={22} aria-hidden="true" />
            </span>
            <strong>{item.title}</strong>
          </button>
        ))}
      </div>
    </section>

    <section className="home-featured" aria-labelledby="featured-title">
      <div className="home-featured__heading">
        <p className="home-section-label">03 / FEATURED GEAR</p>
        <h2 id="featured-title">THE WINNING<br />SETUP<span>.</span></h2>
      </div>

      <div className="home-featured__grid">
        {featuredGear.map((product, index) => (
          <button type="button" className="home-feature-card" key={product.name} onClick={() => onOpenProduct(product.id)}>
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
          </button>
        ))}
      </div>
    </section>

    <section className="home-gaming" id="gaming" aria-labelledby="gaming-title">
      <img src="/Project_steelseries_img/main4.jpg" alt="" />
      <div className="home-gaming__overlay" aria-hidden="true" />
      <div className="home-gaming__content">
        <p className="home-section-label">04 / MADE WITH ESPORTS</p>
        <h2 id="gaming-title">PRESSURE<br />MAKES LEGENDS<span>.</span></h2>
        <p>프로의 피드백에서 시작해 모든 플레이어의 승리로 완성됩니다.</p>
        <a href="#collections">승리의 장비 보기 <ArrowRight size={20} aria-hidden="true" /></a>
      </div>
      <span className="home-gaming__sidecopy">FROM THE ARENA TO YOUR SETUP</span>
    </section>

    <section className="home-software" id="software" aria-labelledby="software-title">
      <div className="home-software__copy">
        <p className="home-section-label">05 / STEELSERIES GG</p>
        <h2 id="software-title">ONE APP.<br />ALL YOUR GEAR<span>.</span></h2>
        <p>
          장비 설정, 게임 오디오, 순간 캡처를 하나의 앱에서 관리하세요.
          하드웨어의 가능성을 소프트웨어로 완성합니다.
        </p>
        <a href="https://steelseries.com/gg" target="_blank" rel="noreferrer">
          GG 소프트웨어 알아보기
          <ArrowUpRight size={20} aria-hidden="true" />
        </a>
      </div>
      <div className="home-software__visual">
        <img src="/Project_steelseries_img/main5.jpg" alt="" />
        <span>SONAR / MOMENTS / ENGINE</span>
      </div>
    </section>

    <section className="home-support" id="support" aria-labelledby="support-title">
      <div className="home-support__heading">
        <p className="home-section-label">06 / PLAYER SUPPORT</p>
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
    </section>
  </main>
)

export default HomePage
