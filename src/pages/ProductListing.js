import { html, useState, useMemo } from '../preact.js';
import { categories, getProducts } from '../data/products.js';
import { ProductCard } from '../components/ProductCard.js';

export function ProductListing({ navigate }) {
  const [sortBy, setSortBy] = useState('featured');
  const [priceRange, setPriceRange] = useState('all');
  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');
  
  // Extract params from URL hash
  const getParams = () => {
    const hash = window.location.hash;
    const queryIdx = hash.indexOf('?');
    if (queryIdx === -1) return { q: '', category: 'All' };
    const params = new URLSearchParams(hash.substring(queryIdx));
    return {
      q: params.get('q') || '',
      category: params.get('category') || 'All'
    };
  };

  const { q: searchQuery, category: initialCategory } = getParams();
  const [activeCategory, setActiveCategory] = useState(initialCategory);
  const products = getProducts();

  const dynamicCategories = useMemo(() => {
    const unique = new Set(products.map(p => p.category));
    return Array.from(unique).filter(Boolean).sort();
  }, [products]);

  const filteredProducts = useMemo(() => {
    let result = products;

    // Filter by Category
    if (activeCategory !== 'All') {
      result = result.filter(p => p.category === activeCategory);
    }

    if (priceRange === 'under-2000') result = result.filter(p => p.price < 2000);
    else if (priceRange === '2000-10000') result = result.filter(p => p.price >= 2000 && p.price <= 10000);
    else if (priceRange === 'over-10000') result = result.filter(p => p.price > 10000);
    else if (priceRange === 'custom') {
      const min = parseFloat(minPrice) || 0;
      const max = parseFloat(maxPrice) || Infinity;
      result = result.filter(p => p.price >= min && p.price <= max);
    }

    // Filter by Keywords / Search
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      result = result.filter(p => 
        p.title.toLowerCase().includes(q) || 
        p.category.toLowerCase().includes(q) ||
        (p.description && p.description.toLowerCase().includes(q))
      );
    }

    // Sort
    if (sortBy === 'lowest') result = [...result].sort((a, b) => a.price - b.price);
    if (sortBy === 'highest') result = [...result].sort((a, b) => b.price - a.price);
    if (sortBy === 'rating') result = [...result].sort((a, b) => b.rating - a.rating);

    return result;
  }, [activeCategory, sortBy, priceRange, minPrice, maxPrice, products, searchQuery]);

  return html`
    <main class="container mt-8 flex gap-8" style="min-height: 80vh;">
      <!-- Sidebar Filters -->
      <aside style="width: 250px; flex-shrink: 0; display: none; margin-bottom: 2rem;">
        <div class="card" style="padding: 1.5rem; border: none; background: var(--surface-color);">
          <h3 class="font-bold text-lg mb-4">Filters</h3>
          
          <div class="mb-6">
            <h4 class="font-semibold mb-2 text-sm text-muted uppercase">Categories</h4>
            <div class="flex flex-col gap-2">
              <label class="flex items-center gap-2" style="cursor: pointer;">
                <input type="radio" value="All" checked=${activeCategory === 'All'} onChange=${() => setActiveCategory('All')} />
                All Products
              </label>
              ${dynamicCategories.map(cat => html`
                <label class="flex items-center gap-2" style="cursor: pointer;">
                  <input type="radio" value=${cat} checked=${activeCategory === cat} onChange=${() => setActiveCategory(cat)} />
                  ${cat}
                </label>
              `)}
            </div>
          </div>

          <div class="mb-6">
            <h4 class="font-semibold mb-2 text-sm text-muted uppercase">Price</h4>
            <div class="flex flex-col gap-2">
              <label class="flex items-center gap-2" style="cursor: pointer;">
                <input type="radio" value="all" checked=${priceRange === 'all'} onChange=${() => setPriceRange('all')} />
                Any Price
              </label>
              <label class="flex items-center gap-2" style="cursor: pointer;">
                <input type="radio" value="under-2000" checked=${priceRange === 'under-2000'} onChange=${() => setPriceRange('under-2000')} />
                Under ₹2,000
              </label>
              <label class="flex items-center gap-2" style="cursor: pointer;">
                <input type="radio" value="2000-10000" checked=${priceRange === '2000-10000'} onChange=${() => setPriceRange('2000-10000')} />
                ₹2,000 - ₹10,000
              </label>
              <label class="flex items-center gap-2" style="cursor: pointer;">
                <input type="radio" value="over-10000" checked=${priceRange === 'over-10000'} onChange=${() => setPriceRange('over-10000')} />
                Over ₹10,000
              </label>
              <label class="flex items-center gap-2 mt-2" style="cursor: pointer;">
                <input type="radio" value="custom" checked=${priceRange === 'custom'} onChange=${() => setPriceRange('custom')} />
                Custom Range
              </label>
              ${priceRange === 'custom' ? html`
                <div class="flex items-center gap-2 mt-2 pl-6">
                  <input type="number" placeholder="Min ₹" class="search-input w-full" value=${minPrice} onChange=${(e) => setMinPrice(e.target.value)} style="padding: 0.25rem 0.5rem; font-size: 0.9rem; max-width: 80px;" />
                  <span class="text-muted">-</span>
                  <input type="number" placeholder="Max ₹" class="search-input w-full" value=${maxPrice} onChange=${(e) => setMaxPrice(e.target.value)} style="padding: 0.25rem 0.5rem; font-size: 0.9rem; max-width: 80px;" />
                </div>
              ` : ''}
            </div>
          </div>
        </div>
      </aside>
      
      <style>
        @media (min-width: 768px) {
          aside { display: block !important; }
        }
      </style>

      <!-- Product List -->
      <div style="flex-grow: 1;">
        <div class="flex items-center justify-between mb-6">
          <h1 class="text-2xl font-bold">
            ${searchQuery ? html`Search Results for "${searchQuery}"` : 'Products'} 
            <span class="text-sm font-normal text-muted ml-2">(${filteredProducts.length} items)</span>
          </h1>
          
          <div class="flex items-center gap-2 bg-[var(--surface-color)]" style="padding: 0.5rem; border-radius: var(--border-radius); border: 1px solid var(--border-color);">
            <label class="text-sm text-muted">Sort by:</label>
            <select class="search-input" style="padding: 0.25rem; font-weight: 500;" value=${sortBy} onChange=${(e) => setSortBy(e.target.value)}>
              <option value="featured">Featured</option>
              <option value="lowest">Price: Low to High</option>
              <option value="highest">Price: High to Low</option>
              <option value="rating">Customer Rating</option>
            </select>
          </div>
        </div>

        ${filteredProducts.length === 0 ? html`
          <div class="text-center mt-12 mb-12" style="padding: 4rem; background: var(--surface-color); border-radius: var(--border-radius);">
            <i class="fa-solid fa-box-open text-4xl text-muted mb-4"></i>
            <h3 class="text-xl font-semibold">No products found</h3>
            <p class="text-muted mt-2">Try adjusting your filters or search criteria.</p>
            <button class="btn btn-outline mt-4" onClick=${() => { setActiveCategory('All'); setPriceRange('all'); navigate('/products'); }}>Clear All Filters</button>
          </div>
          
        ` : html`
          <div class="grid grid-cols-1 grid-cols-2 grid-cols-3 gap-6">
            ${filteredProducts.map(product => html`<${ProductCard} product=${product} navigate=${navigate} />`)}
          </div>
        `}
      </div>
    </main>
  `;
}
