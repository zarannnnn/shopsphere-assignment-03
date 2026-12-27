import { Search, SlidersHorizontal, X } from "lucide-react";

export default function FilterBar({ search, onSearchChange, category, onCategoryChange, categories, onClear }) {
  const hasFilters = search || category !== "all";

  return (
    <section className="filter-bar" aria-label="Product filters">
      <label className="search-field">
        <Search size={19} />
        <input
          type="search"
          value={search}
          onChange={(event) => onSearchChange(event.target.value)}
          placeholder="Search products, brands, and more..."
          aria-label="Search products"
        />
      </label>
      <label className="category-field">
        <SlidersHorizontal size={18} />
        <select value={category} onChange={(event) => onCategoryChange(event.target.value)} aria-label="Filter by category">
          <option value="all">All categories</option>
          {categories.map((item) => (
            <option value={item} key={item}>{item.replaceAll("-", " ")}</option>
          ))}
        </select>
      </label>
      {hasFilters && <button className="clear-button" onClick={onClear}><X size={15} /> Clear</button>}
    </section>
  );
}