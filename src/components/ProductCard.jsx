import { ArrowUpRight } from 'lucide-react'
import ProductImage from './ProductImage'

const ProductCard = ({ product, isBestSeller, onSelectProduct }) => {
  return (
    <button
      className="product-card"
      type="button"
      onClick={() => onSelectProduct(product.id)}
      aria-label={`${product.name} 상세보기`}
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
    </button>
  )
}

export default ProductCard
