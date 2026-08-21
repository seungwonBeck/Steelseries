import { Menu, Search, ShoppingCart, X } from 'lucide-react'
import { assetUrl } from '../utils/assetUrl'

const Header = ({ isMenuOpen, onToggleMenu, onGoHome, onOpenProducts, onNavigateSection }) => {
  const handleNavigation = (callback) => {
    callback()
    if (isMenuOpen) onToggleMenu()
  }

  return (
    <header className="site-header">
      <div className="site-header__inner">
        <button className="brand" type="button" aria-label="메인 페이지로 이동" onClick={onGoHome}>
          <img className="brand__logo" src={assetUrl('logo.png')} alt="SteelSeries" />
        </button>

        <nav className={`site-header__nav ${isMenuOpen ? 'is-open' : ''}`} aria-label="주요 메뉴">
          <button type="button" onClick={() => handleNavigation(onOpenProducts)}>제품</button>
          <button type="button" onClick={() => handleNavigation(() => onNavigateSection('gaming'))}>게이밍</button>
          <button type="button" onClick={() => handleNavigation(() => onNavigateSection('software'))}>소프트웨어</button>
          <button type="button" onClick={() => handleNavigation(() => onNavigateSection('support'))}>지원</button>
          <button type="button" onClick={() => handleNavigation(() => onNavigateSection('about'))}>브랜드</button>
        </nav>

        <div className="site-header__actions">
          <div className="site-header__utilities">
            <button type="button" aria-label="검색">
              <span>검색</span>
              <Search size={17} strokeWidth={1.8} aria-hidden="true" />
            </button>
            <button type="button" aria-label="장바구니">
              <span>장바구니</span>
              <ShoppingCart size={18} strokeWidth={1.8} aria-hidden="true" />
            </button>
            <button className="site-header__login" type="button">로그인</button>
          </div>
          <button
            className="menu-toggle"
            type="button"
            aria-expanded={isMenuOpen}
            aria-label={isMenuOpen ? '메뉴 닫기' : '메뉴 열기'}
            onClick={onToggleMenu}
          >
            {isMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </div>
    </header>
  )
}

export default Header
