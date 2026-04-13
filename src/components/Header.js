import { html, useState, useEffect } from '../preact.js';

export function Header({ currentRoute, navigate }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [theme, setTheme] = useState(localStorage.getItem('theme') || 'light');
  
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(theme === 'light' ? 'dark' : 'light');
  };

  const [searchTerm, setSearchTerm] = useState('');
  const handleSearch = (e) => {
    if (e) e.preventDefault();
    if (searchTerm.trim()) {
      navigate('/products?q=' + encodeURIComponent(searchTerm.trim()));
      setIsMenuOpen(false);
    }
  };

  const navItem = (path, label) => html`
    <li>
      <a 
        class="nav-link ${currentRoute === path ? 'active' : ''}" 
        href="#${path}"
        onClick=${(e) => { e.preventDefault(); navigate(path); setIsMenuOpen(false); }}
      >
        ${label}
      </a>
    </li>
  `;

  return html`
    <header class="header">
      <div class="container flex items-center justify-between">
        <!-- Logo -->
        <div class="flex items-center gap-2">
          <i class="fa-solid fa-cart-shopping text-secondary text-2xl"></i>
          <a href="#/" onClick=${(e) => { e.preventDefault(); navigate('/'); }} style=${{ fontSize: '1.5rem', fontWeight: '700', fontFamily: 'var(--font-family-heading)', display: 'flex' }}>
            Smart<span class="text-primary">Buy</span><span class="text-secondary">Guide</span>
          </a>
        </div>

        <!-- Desktop Navigation -->
        <nav class="nav-links" style="display: none;">
          <ul class="flex items-center gap-6">
            ${navItem('/', 'Home')}
            ${navItem('/products', 'Products')}
            ${navItem('/comparison', 'Compare')}
            ${navItem('/deals', 'Deals')}
            ${navItem('/blog', 'Blog')}
          </ul>
        </nav>
        
        <style>
          @media (min-width: 768px) {
            .nav-links { display: flex !important; }
          }
        </style>

        <!-- Search Bar, Theme Toggle & Mobile Menu -->
        <div class="flex items-center gap-4">
          <form class="search-bar" style="display: none;" onSubmit=${handleSearch}>
            <input 
              type="text" 
              class="search-input" 
              placeholder="Search for products, brands..." 
              value=${searchTerm}
              onChange=${(e) => setSearchTerm(e.target.value)}
            />
            <button class="search-btn" type="submit"><i class="fa-solid fa-search"></i></button>
          </form>
          <style>
            @media (min-width: 1024px) {
              .search-bar { display: flex !important; }
            }
          </style>
          
          <button class="btn btn-outline" style="padding: 0.5rem; border-radius: 50%; width: 40px; height: 40px; border: none; background: var(--surface-color); box-shadow: var(--shadow-sm);" onClick=${toggleTheme} title="Toggle Dark/Light Mode">
            <i class="fa-solid ${theme === 'dark' ? 'fa-sun text-secondary' : 'fa-moon text-primary'}"></i>
          </button>
          
          <button class="menu-toggle" onClick=${() => setIsMenuOpen(!isMenuOpen)}>
            <i class="fa-solid ${isMenuOpen ? 'fa-times' : 'fa-bars'}"></i>
          </button>
        </div>
      </div>
      
      <!-- Mobile Navigation -->
      <div class="nav-menu-overlay ${isMenuOpen ? 'open' : ''}" onClick=${() => setIsMenuOpen(false)}></div>
      <nav class="nav-menu ${isMenuOpen ? 'open' : ''}">
        <div class="flex items-center justify-between mb-8">
          <span class="font-bold text-xl">Menu</span>
          <button class="btn btn-outline" style="padding: 0.5rem; border: none;" onClick=${() => setIsMenuOpen(false)}>
            <i class="fa-solid fa-times"></i>
          </button>
        </div>
        
        <form class="search-bar" style="max-width: 100%; margin-bottom: 2rem;" onSubmit=${handleSearch}>
          <input 
            type="text" 
            class="search-input" 
            placeholder="Search..." 
            value=${searchTerm}
            onChange=${(e) => setSearchTerm(e.target.value)}
          />
          <button class="search-btn" type="submit"><i class="fa-solid fa-search"></i></button>
        </form>
        <ul class="flex flex-col gap-6" style="font-size: 1.25rem;">
          ${navItem('/', 'Home')}
          ${navItem('/products', 'Products')}
          ${navItem('/comparison', 'Compare')}
          ${navItem('/deals', 'Deals')}
          ${navItem('/blog', 'Blog')}
        </ul>
      </nav>
    </header>
  `;
}
