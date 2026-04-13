import { html, useState, useMemo } from '../preact.js';
import { ProductCard } from '../components/ProductCard.js';
import { getTopPicks, getDeals, categories, getProducts } from '../data/products.js';

export function Home({ navigate }) {
  const topPicks = getTopPicks();
  const deals = getDeals(4);
  const allProducts = getProducts();

  const [showAI, setShowAI] = useState(false);
  const [aiStep, setAiStep] = useState(0);
  const [aiAnswers, setAiAnswers] = useState({ category: categories[0], priority: 'rating' });
  const [aiResult, setAiResult] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');

  const dynamicCategories = useMemo(() => {
    const unique = new Set(allProducts.map(p => p.category));
    return Array.from(unique).filter(Boolean).sort();
  }, [allProducts]);

  const handleSearch = () => {
    if (searchTerm.trim()) {
      navigate('/products?q=' + encodeURIComponent(searchTerm.trim()));
    } else {
      navigate('/products');
    }
  };

  const runAIAlgorithm = () => {
    setAiStep(2); // shows loader
    setTimeout(() => {
        let options = allProducts.filter(p => p.category === aiAnswers.category);
        if (options.length === 0) options = allProducts; // fallback
        
        if (aiAnswers.priority === 'lowest') {
            options.sort((a,b) => a.price - b.price);
        } else {
            options.sort((a,b) => b.rating - a.rating);
        }
        
        setAiResult(options[0]);
        setAiStep(3); // Result page
    }, 1500);
  };

  return html`
    <main>
      <!-- Hero Section -->
      <section style="background: linear-gradient(135deg, var(--surface-color) 0%, rgba(0,113,133,0.1) 100%); padding: 6rem 0; border-bottom: 1px solid var(--border-color);">
        <div class="container flex flex-col items-center text-center gap-6">
          <span class="badge" style="position: static; font-size: 1rem; padding: 0.5rem 1rem; border: 1px solid var(--primary-color); color: var(--primary-color);">Shop Smart. Save More. Every Time</span>
          <h1 class="text-4xl" style="max-width: 800px; font-weight: 700; line-height: 1.1;">
            Find the Best Products at the Best Price
          </h1>
          <p class="text-xl text-muted" style="max-width: 600px;">
            Expert reviews, honest comparisons, and handpicked deals to help you make the smartest buying decisions.
          </p>
          <div class="search-bar" style="max-width: 600px; margin-top: 1rem; padding: 0.5rem; background: var(--surface-color); box-shadow: var(--shadow-lg);">
            <input 
              type="text" 
              class="search-input" 
              placeholder="What are you looking for? (e.g. Laptops, Phones)" 
              style="font-size: 1.1rem; padding: 0.5rem;" 
              value=${searchTerm}
              onChange=${(e) => setSearchTerm(e.target.value)}
              onKeyDown=${(e) => e.key === 'Enter' && handleSearch()}
            />
            <button class="btn btn-primary" style="padding: 0.5rem 1.5rem;" onClick=${handleSearch}>Search</button>
          </div>
        </div>
      </section>

      <!-- Featured Categories -->
      <section class="container mt-12 mb-12">
        <h2 class="text-2xl font-bold mb-6">Shop by Category</h2>
        <div class="grid grid-cols-2" style="grid-template-columns: repeat(auto-fit, minmax(150px, 1fr)); gap: 1rem;">
          ${dynamicCategories.map(cat => html`
            <div 
              class="card flex flex-col items-center justify-center gap-2" 
              style="padding: 2rem 1rem; cursor: pointer; text-align: center; border-radius: 12px; border: 1px solid var(--border-color); background: var(--surface-color); transition: var(--transition);"
              onClick=${() => navigate('/products?category=' + encodeURIComponent(cat))}
            >
              <div style="width: 60px; height: 60px; border-radius: 50%; background: rgba(0,113,133,0.1); display: flex; align-items: center; justify-content: center; color: var(--primary-color); font-size: 1.5rem;">
                <!-- Generic icon, dynamically map based on name in real app -->
                <i class="fa-solid fa-layer-group"></i>
              </div>
              <span class="font-semibold">${cat}</span>
            </div>
          `)}
        </div>
      </section>

      <!-- Top Picks -->
      <section class="container mt-12 mb-12">
        <div class="flex items-center justify-between mb-6">
          <h2 class="text-2xl font-bold">Expert Top Picks</h2>
          <button class="btn btn-outline" onClick=${() => navigate('/products')}>View All</button>
        </div>
        <div class="grid grid-cols-1 grid-cols-2 grid-cols-3 grid-cols-4 gap-6">
          ${topPicks.map(product => html`<${ProductCard} product=${product} navigate=${navigate} />`)}
        </div>
      </section>

      <!-- CTA / AI Recommender Teaser -->
      <section style="background-color: var(--primary-color); color: white; padding: 4rem 0; margin-top: 4rem;">
        <div class="container flex flex-col items-center text-center gap-6">
          <h2 class="text-3xl font-bold" style="color: white;">Not sure what to buy?</h2>
          <p class="text-lg mb-4" style="max-width: 600px;">Try our AI Recommendation Tool. Answer 3 quick questions and get personalized product suggestions matching your budget and needs.</p>
          <button class="btn btn-primary" style="font-size: 1.1rem; padding: 1rem 2rem; box-shadow: 0 4px 15px rgba(255,153,0,0.4);" onClick=${() => { setShowAI(true); setAiStep(0); setAiResult(null); }}>
            <i class="fa-solid fa-robot"></i> Find My Perfect Product
          </button>
        </div>
      </section>

      <!-- Today's Deals -->
      <section class="container mt-12 mb-12">
        <div class="flex items-center justify-between mb-6">
          <h2 class="text-2xl font-bold flex items-center gap-2">
            <i class="fa-solid fa-fire text-secondary"></i> Today's Best Deals
          </h2>
          <button class="btn btn-outline" onClick=${() => navigate('/deals')}>View All Deals</button>
        </div>
        <div class="grid grid-cols-1 grid-cols-2 grid-cols-3 grid-cols-4 gap-6">
          ${deals.map(product => html`<${ProductCard} product=${product} navigate=${navigate} />`)}
        </div>
      </section>

      <!-- AI Modal Overlay -->
      ${showAI ? html`
        <div style="position: fixed; inset: 0; background: rgba(0,0,0,0.8); z-index: 1000; display: flex; align-items: center; justify-content: center; backdrop-filter: blur(5px);">
           <div class="card p-8" style="max-width: 500px; width: 90%; background: var(--surface-color); position: relative;">
              <button class="btn btn-outline" style="position: absolute; top: 1rem; right: 1rem; border-radius: 50%; width: 40px; height: 40px; padding: 0;" onClick=${() => setShowAI(false)}>
                <i class="fa-solid fa-times"></i>
              </button>

              ${aiStep === 0 ? html`
                <h3 class="text-2xl font-bold mb-2">Step 1: What are you looking for?</h3>
                <p class="text-muted mb-6">Select a category to help us narrow down the choices.</p>
                <select class="search-input w-full mb-6" style="border: 2px solid var(--border-color); border-radius: 8px; font-size: 1.1rem;" value=${aiAnswers.category} onChange=${(e) => setAiAnswers({...aiAnswers, category: e.target.value})}>
                   ${categories.map(cat => html`<option value=${cat}>${cat}</option>`)}
                </select>
                <button class="btn btn-primary w-full" style="width: 100%" onClick=${() => setAiStep(1)}>Next Question <i class="fa-solid fa-arrow-right ml-2"></i></button>
              ` : ''}

              ${aiStep === 1 ? html`
                <h3 class="text-2xl font-bold mb-2">Step 2: What matters most to you?</h3>
                <p class="text-muted mb-6">Tell us your top priority for this purchase.</p>
                <select class="search-input w-full mb-6" style="border: 2px solid var(--border-color); border-radius: 8px; font-size: 1.1rem;" value=${aiAnswers.priority} onChange=${(e) => setAiAnswers({...aiAnswers, priority: e.target.value})}>
                   <option value="rating">Highest Quality & Best Ratings</option>
                   <option value="lowest">Most Affordable / Lowest Price</option>
                </select>
                <div class="flex gap-4">
                  <button class="btn btn-outline" style="flex: 1" onClick=${() => setAiStep(0)}>Back</button>
                  <button class="btn btn-primary" style="flex: 2" onClick=${runAIAlgorithm}>Find My Product <i class="fa-solid fa-wand-magic-sparkles ml-2"></i></button>
                </div>
              ` : ''}

              ${aiStep === 2 ? html`
                <div class="flex flex-col items-center justify-center p-8 gap-4 text-center">
                   <div class="spinner" style="width: 60px; height: 60px; border-width: 6px;"></div>
                   <h3 class="text-xl font-bold text-primary mt-4">Analyzing Millions of Datapoints...</h3>
                   <p class="text-muted">Finding the perfect match for you in ${aiAnswers.category}!</p>
                </div>
              ` : ''}

              ${aiStep === 3 ? html`
                <div class="text-center">
                   <div style="display: inline-flex; align-items: center; gap: 0.5rem; background: rgba(0,200,83,0.1); color: #008a38; padding: 0.5rem 1rem; border-radius: 20px; font-weight: bold; margin-bottom: 1.5rem;">
                     <i class="fa-solid fa-check-circle"></i> Perfect Match Found!
                   </div>
                   ${aiResult ? html`<${ProductCard} product=${aiResult} navigate=${navigate} />` : html`<p>Sorry, no products found.</p>`}
                   <button class="btn btn-outline w-full mt-6" style="width: 100%" onClick=${() => setShowAI(false)}>Close AI Assistant</button>
                </div>
              ` : ''}
           </div>
        </div>
      ` : ''}
    </main>
  `;
}
