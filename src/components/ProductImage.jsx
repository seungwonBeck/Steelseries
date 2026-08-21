const ProductImage = ({ product, className = '' }) => {
  return (
    <div className={`product-image ${className}`}>
      <img
        src={product.image}
        alt={`${product.name} 제품`}
        onError={(event) => {
          event.currentTarget.style.display = 'none'
        }}
      />
    </div>
  )
}

export default ProductImage
