import { ArrowUpRight } from 'lucide-react'
import { motion } from 'motion/react'
import ProductImage from './ProductImage'

const ProductCard = ({ product, isBestSeller, onSelectProduct }) => {
  return (
    <motion.button
      className="product-card"
      type="button"
      onClick={() => onSelectProduct(product.id)}
      aria-label={`${product.name} 상세보기`}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      whileHover={{ y: -7 }}
      whileTap={{ scale: 0.985 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
    >
      {isBestSeller && <span className="product-card__badge">BEST</span>}
      <ProductImage product={product} />

      <span className="product-card__meta">
        <span>{product.code} / {product.category}</span>
        <ArrowUpRight className="product-card__arrow" size={24} aria-hidden="true" />
      </span>
      <strong>{product.name}</strong>
      <span className="product-card__bottom">
        <span>{product.tagline}</span>
        <b>{product.price}</b>
      </span>
    </motion.button>
  )
}

export default ProductCard
