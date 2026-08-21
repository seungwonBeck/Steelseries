import { ArrowUp, ArrowUpRight } from 'lucide-react'
import { assetUrl } from '../utils/assetUrl'

const footerGroups = [
  {
    title: '제품',
    items: [
      { label: '헤드셋', category: '헤드셋' },
      { label: '마우스', category: '마우스' },
      { label: '키보드', category: '키보드' },
      { label: '마우스패드', category: '마우스패드' },
      { label: '마이크', category: '마이크' },
      { label: '스피커', category: '스피커' },
      { label: '컨트롤러', category: '컨트롤러' },
      { label: '액세서리', category: '액세서리' },
      { label: '번들', category: '번들' },
      { label: '모든 제품', category: '전체' },
    ],
  },
  {
    title: '게이밍',
    items: [
      { label: 'e스포츠', section: 'gaming' },
      { label: '제휴 프로그램', section: 'gaming' },
      { label: '게임 경품 이벤트', section: 'gaming' },
    ],
  },
  {
    title: '드라이버 및 지원',
    items: [
      { label: '소프트웨어', section: 'software' },
      { label: '지원', href: 'https://support.steelseries.com/' },
      { label: '제품 정보 가이드', href: 'https://support.steelseries.com/' },
      { label: '개인정보 처리방침', href: 'https://steelseries.com/policies/privacy' },
      { label: '이용 약관', href: 'https://steelseries.com/policies' },
      { label: '기타 정책', href: 'https://steelseries.com/policies' },
    ],
  },
  {
    title: 'SteelSeries',
    items: [
      { label: '블로그', section: 'about' },
      { label: '테크 블로그', section: 'about' },
      { label: '개발자', section: 'about' },
      { label: '회사 소개', section: 'about' },
      { label: '채용 정보', section: 'about' },
      { label: '보도 자료', section: 'about' },
      { label: '지속가능성', section: 'about' },
      { label: '학생 할인', section: 'about' },
    ],
  },
]

const Footer = ({ onSelectCategory, onNavigateSection }) => {
  const handleCategoryClick = (category) => {
    onSelectCategory(category)

    window.requestAnimationFrame(() => {
      document.querySelector('.product-section')?.scrollIntoView({ behavior: 'smooth' })
    })
  }

  const renderFooterItem = (item) => {
    if (item.href) {
      return (
        <a href={item.href} target="_blank" rel="noreferrer" key={item.label}>
          {item.label}
          <ArrowUpRight size={15} aria-hidden="true" />
        </a>
      )
    }

    return (
      <button
        type="button"
        key={item.label}
        onClick={() => item.category ? handleCategoryClick(item.category) : onNavigateSection(item.section)}
      >
        {item.label}
        <span aria-hidden="true">↗</span>
      </button>
    )
  }

  return (
    <footer className="site-footer">
      <div className="site-footer__utility">
        <span>SEOUL / KR</span>
        <span>PERFORMANCE GEAR ARCHIVE</span>
        <button
          className="site-footer__top-button"
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        >
          BACK TO TOP
          <ArrowUp size={16} aria-hidden="true" />
        </button>
      </div>

      <div className="site-footer__main">
        <div className="site-footer__statement">
          <p className="site-footer__eyebrow">ENGINEERED TO WIN / SINCE 2001</p>
          <h2>
            FOR
            <span>GLORY<span className="site-footer__dot">.</span></span>
          </h2>
          <p className="site-footer__description">
            승리를 향한 플레이어를 위해 선별한 퍼포먼스 기어 컬렉션.
          </p>
        </div>

        <nav className="site-footer__nav" aria-label="푸터 메뉴">
          {footerGroups.map((group) => (
            <div className="site-footer__link-group" key={group.title}>
              <p>{group.title}</p>
              <div>{group.items.map(renderFooterItem)}</div>
            </div>
          ))}
        </nav>
      </div>

      <div className="site-footer__bottom">
        <button
          className="site-footer__brand"
          type="button"
          aria-label="페이지 맨 위로 이동"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        >
          <img src={assetUrl('logo.png')} alt="SteelSeries" />
        </button>
      </div>
    </footer>
  )
}

export default Footer
