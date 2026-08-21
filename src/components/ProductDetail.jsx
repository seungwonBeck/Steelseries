import { ArrowLeft, ArrowUpRight } from 'lucide-react'
import ProductImage from './ProductImage'

const ProductDetail = ({ product, onBack }) => {
  if (!product) return null

  return (
    <main className="detail-page">
      <div className="detail-page__topline">
        <button className="back-button" type="button" onClick={onBack}>
          <ArrowLeft size={20} aria-hidden="true" />
          BACK TO PRODUCTS
        </button>
        <span>{product.code} / {product.category}</span>
      </div>

      <div className="detail-layout">
        <ProductImage product={product} className="detail-image" />

        <div className="detail-copy">
          <p className="detail-copy__eyebrow">ENGINEERED FOR GLORY</p>
          <h1>{product.name}</h1>
          <p className="detail-copy__tagline">{product.tagline}</p>
          <p className="detail-copy__description">{product.description}</p>

          <div className="detail-specs">
            {product.specs.map((spec, index) => (
              <div key={spec}>
                <span>0{index + 1}</span>
                <strong>{spec}</strong>
              </div>
            ))}
          </div>

          <div className="detail-buy">
            <div>
              <span>ESTIMATED KR PRICE</span>
              <strong>{product.price}</strong>
            </div>
            <button type="button" aria-label="장바구니 기능 예시">
              ADD TO SETUP
              <ArrowUpRight size={19} aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </main>
  )
}

export default ProductDetail
