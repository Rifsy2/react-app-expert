function CategoryFilter({ categories, selectedCategory, onSelectCategory }) {
  return (
    <div className="filter-container">
      <div className="filter-title">Kategori Populer</div>
      <div className="chips-list">
        <button
          key="all"
          onClick={() => onSelectCategory('')}
          className={`chip ${selectedCategory === '' ? 'active' : ''}`}
        >
          #semua
        </button>
        {categories.map((category) => (
          <button
            key={category}
            onClick={() => onSelectCategory(category)}
            className={`chip ${selectedCategory === category ? 'active' : ''}`}
          >
            #{category}
          </button>
        ))}
      </div>
    </div>
  );
}

export default CategoryFilter;
