import { ArrowLeft, ArrowUpRight } from 'lucide-react'
import { motion } from 'motion/react'
import ProductImage from './ProductImage'

const ProductDetail = ({ product, onBack }) => {
  if (!product) return null

  return (
    <motion.main
      className="detail-page"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.4 }}
    >
      <motion.div
        className="detail-page__topline"
        initial={{ opacity: 0, y: -18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      >
        <button className="back-button" type="button" onClick={onBack}>
          <ArrowLeft size={20} aria-hidden="true" />
          BACK TO PRODUCTS
        </button>
        <span>{product.code} / {product.category}</span>
      </motion.div>

      <div className="detail-layout">
        <ProductImage product={product} className="detail-image" />

        <motion.div
          className="detail-copy"
          initial={{ opacity: 0, x: 42 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="detail-copy__eyebrow">ENGINEERED FOR GLORY</p>
          <h1>{product.name}</h1>
          <p className="detail-copy__tagline">{product.tagline}</p>
          <p className="detail-copy__description">{product.description}</p>
          <a
            className="detail-source-link"
            href={product.sourceUrl}
            target="_blank"
            rel="noreferrer"
          >
            공식 제품 페이지
            <ArrowUpRight size={17} aria-hidden="true" />
          </a>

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
              <span>KRW CONVERTED PRICE</span>
              <strong>{product.price}</strong>
            </div>
            <button type="button" aria-label="장바구니 기능 예시">
              ADD TO SETUP
              <ArrowUpRight size={19} aria-hidden="true" />
            </button>
          </div>
        </motion.div>
      </div>
    </motion.main>
  )
}

export default ProductDetail
