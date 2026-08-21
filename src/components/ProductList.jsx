import ProductCard from './ProductCard'

const ProductList = ({ products, onSelectProduct }) => {
  const categories = [...new Set(products.map((product) => product.category))]

  const productRows = categories.flatMap((category) => {
    const categoryProducts = products
      .filter((product) => product.category === category)
      .sort((a, b) => Number(Boolean(b.bestSeller)) - Number(Boolean(a.bestSeller)))

    const rows = []

    for (let index = 0; index < categoryProducts.length; index += 3) {
      const rowProducts = categoryProducts.slice(index, index + 3)

      while (rowProducts.length < 3) {
        rowProducts.push(null)
      }

      rows.push({
        key: `${category}-${index / 3}`,
        category,
        products: rowProducts,
      })
    }

    return rows
  })

  return (
    <section className="product-section" aria-labelledby="product-list-title">
      <div className="section-heading">
        <p id="product-list-title">SELECTED EQUIPMENT</p>
        <span>{String(products.length).padStart(2, '0')} ITEMS</span>
      </div>

      <div className="product-grid">
        {productRows.map((row) => (
          <div className="product-row" key={row.key} aria-label={`${row.category} 상품`}>
            {row.products.map((product, index) => (
              product ? (
                <ProductCard
                  key={product.id}
                  product={product}
                  isBestSeller={product.bestSeller}
                  onSelectProduct={onSelectProduct}
                />
              ) : (
                <div
                  className="product-card product-card--empty"
                  key={`${row.key}-empty-${index}`}
                  aria-hidden="true"
                />
              )
            ))}
          </div>
        ))}
      </div>
    </section>
  )
}

export default ProductList
