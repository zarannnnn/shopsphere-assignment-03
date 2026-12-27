import { useEffect, useMemo, useState } from "react";
import { ArrowRight, RefreshCw, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";
import FilterBar from "../components/FilterBar";
import ProductCard from "../components/ProductCard";
import { getCategories, getProducts } from "../services/api";

export default function HomePage() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");
  const [status, setStatus] = useState("loading");
  const [error, setError] = useState("");

  const loadStore = async () => {
    setStatus("loading");
    setError("");
    try {
      const controller = new AbortController();
      const [productData, categoryData] = await Promise.all([
        getProducts(controller.signal),
        getCategories(controller.signal)
      ]);
      setProducts(productData);
      setCategories(categoryData);
      setStatus("success");
    } catch (requestError) {
      setError(requestError.message || "Something went wrong.");
      setStatus("error");
    }
  };

  useEffect(() => {
    loadStore();
  }, []);

  const filteredProducts = useMemo(() => {
    const query = search.trim().toLowerCase();
    return products.filter((product) => {
      const matchesCategory = category === "all" || product.category === category;
      const searchable = `${product.title} ${product.description} ${product.brand ?? ""}`.toLowerCase();
      return matchesCategory && searchable.includes(query);
    });
  }, [products, search, category]);

  const clearFilters = () => {
    setSearch("");
    setCategory("all");
  };

  return (
    <>
      <section className="hero">
        <div className="container hero-content">
          <div className="hero-copy">
            <span className="eyebrow"><Sparkles size={15} /> YOUR EVERYDAY MARKETPLACE</span>
            <h1>Find your next<br /><span>favourite thing.</span></h1>
            <p>Thoughtfully selected essentials, standout finds, and everyday favourites — all in one place.</p>
            <a href="#catalog" className="button hero-button">Explore collection <ArrowRight size={17} /></a>
          </div>
          <div className="hero-art" aria-hidden="true">
            <div className="hero-orbit orbit-one" />
            <div className="hero-orbit orbit-two" />
            <div className="hero-bag">S</div>
            <span className="float-tag tag-one">New finds</span>
            <span className="float-tag tag-two">Good things only</span>
          </div>
        </div>
      </section>

      <section className="container catalog-section" id="catalog">
        <div className="section-heading">
          <div>
            <span className="eyebrow">THE COLLECTION</span>
            <h2>Explore products</h2>
            <p>Find something you'll love.</p>
          </div>
          {status === "success" && <span className="result-count">{filteredProducts.length} products</span>}
        </div>
        <FilterBar
          search={search}
          onSearchChange={setSearch}
          category={category}
          onCategoryChange={setCategory}
          categories={categories}
          onClear={clearFilters}
        />
        {status === "loading" && <div className="state-card"><span className="loader" /><h3>Finding good things...</h3><p>Loading the latest products.</p></div>}
        {status === "error" && <div className="state-card error-state"><h3>We couldn't load the store</h3><p>{error}</p><button className="button" onClick={loadStore}><RefreshCw size={16} /> Try again</button></div>}
        {status === "success" && filteredProducts.length === 0 && <div className="state-card"><h3>No products found</h3><p>Try another search term or clear your filters.</p><button className="button button-light" onClick={clearFilters}>Clear filters</button></div>}
        {status === "success" && filteredProducts.length > 0 && (
          <div className="product-grid">
            {filteredProducts.map((product) => <ProductCard product={product} key={product.id} />)}
          </div>
        )}
      </section>
      <section className="container promo-strip">
        <div><span className="eyebrow">A LITTLE EXTRA</span><h2>Good finds. Great feeling.</h2><p>Your next favourite is just a click away.</p></div>
        <Link to="/cart" className="text-link">View your bag <ArrowRight size={17} /></Link>
      </section>
    </>
  );
}