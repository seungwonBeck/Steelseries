import { useEffect, useState } from 'react'
import CategoryNav from './components/CategoryNav'
import Footer from './components/Footer'
import Header from './components/Header'
import HomePage from './components/HomePage'
import ProductDetail from './components/ProductDetail'
import ProductList from './components/ProductList'
import { products } from './data/products'
import { assetUrl } from './utils/assetUrl'
import './ProjectSteelSeries.css'

const heroImages = [
  assetUrl('main1.jpg'),
  assetUrl('main2.jpg'),
  assetUrl('main3.jpg'),
  assetUrl('main4.jpg'),
  assetUrl('main5.jpg'),
]

const App = () => {
  const [state, setState] = useState({
    view: 'home',
    category: '전체',
    selectedProductId: null,
    isMenuOpen: false,
  })
  const [activeHeroImage, setActiveHeroImage] = useState(0)

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (prefersReducedMotion) return undefined

    const imageTimer = window.setInterval(() => {
      setActiveHeroImage((prev) => (prev + 1) % heroImages.length)
    }, 5000)

    return () => window.clearInterval(imageTimer)
  }, [])

  const selectedProduct = products.find((product) => product.id === state.selectedProductId)

  const filteredProducts = state.category === '전체'
    ? products
    : products.filter((product) => product.category === state.category)

  const categories = ['전체', ...new Set(products.map((product) => product.category))]

  const handleSelectCategory = (category) => {
    setState((prev) => ({
      ...prev,
      view: 'catalog',
      category,
      selectedProductId: null,
      isMenuOpen: false,
    }))
  }

  const handleSelectProduct = (selectedProductId) => {
    setState((prev) => ({ ...prev, view: 'catalog', selectedProductId }))
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handleGoHome = () => {
    setState({ view: 'home', category: '전체', selectedProductId: null, isMenuOpen: false })
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handleNavigateSection = (sectionId) => {
    setState((prev) => ({ ...prev, view: 'home', selectedProductId: null, isMenuOpen: false }))

    window.setTimeout(() => {
      document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' })
      window.dispatchEvent(new CustomEvent('home-slider:navigate', { detail: sectionId }))
    }, 0)
  }

  return (
    <div className="steel-app">
      <Header
        isMenuOpen={state.isMenuOpen}
        onToggleMenu={() => setState((prev) => ({ ...prev, isMenuOpen: !prev.isMenuOpen }))}
        onGoHome={handleGoHome}
        onOpenProducts={() => handleSelectCategory('전체')}
        onNavigateSection={handleNavigateSection}
      />

      {state.view === 'home' ? (
        <HomePage onSelectCategory={handleSelectCategory} onOpenProduct={handleSelectProduct} />
      ) : !state.selectedProductId ? (
        <main>
          <section className="hero">
            <div className="hero__slideshow" aria-hidden="true">
              {heroImages.map((image, index) => (
                <img
                  className={`hero__slide ${index === activeHeroImage ? 'is-active' : ''}`}
                  src={image}
                  alt=""
                  key={image}
                />
              ))}
            </div>

            <div className="hero__kicker">
              <span>STEELSERIES COLLECTION</span>
              <span>SEOUL / KR</span>
            </div>
            <h1>
              GEAR FOR
              <span>GLORY<span className="hero__dot">.</span></span>
            </h1>
            <div className="hero__footer">
              <p>
                승리를 향한 모든 순간, 최고의 장비와 함께.<br />
                한계를 넘어 플레이의 영광을 차지하세요.
              </p>
              <p className="hero__category">CURRENT / {state.category.toUpperCase()}</p>
            </div>
          </section>

          <CategoryNav
            categories={categories}
            selectedCategory={state.category}
            productCount={filteredProducts.length}
            onSelectCategory={handleSelectCategory}
            isOpen={state.isMenuOpen}
          />

          <ProductList products={filteredProducts} onSelectProduct={handleSelectProduct} />
        </main>
      ) : (
        <ProductDetail product={selectedProduct} onBack={() => handleSelectProduct(null)} />
      )}

      <Footer onSelectCategory={handleSelectCategory} onNavigateSection={handleNavigateSection} />
    </div>
  )
}

export default App
