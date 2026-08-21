const CategoryNav = ({ categories, selectedCategory, productCount, onSelectCategory, isOpen }) => {
  return (
    <nav className={`category-nav ${isOpen ? 'is-open' : ''}`} aria-label="제품 카테고리">
      {categories.map((category, index) => (
        <button
          type="button"
          key={category}
          className={category === selectedCategory ? 'is-active' : ''}
          onClick={() => onSelectCategory(category)}
        >
          <span className="category-nav__number">0{index + 1}</span>
          <span>{category}</span>
          <span className="category-nav__count">
            {category === selectedCategory ? productCount : '↗'}
          </span>
        </button>
      ))}
    </nav>
  )
}

export default CategoryNav
