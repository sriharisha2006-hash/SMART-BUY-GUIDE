import { html, Component, useState, useEffect } from './preact.js';
import { createRoot } from 'react-dom/client';

// Layout & Components
import { Header } from './components/Header.js';
import { Footer } from './components/Footer.js';

// Pages
import { Home } from './pages/Home.js';
import { ProductListing } from './pages/ProductListing.js';
import { ProductDetail } from './pages/ProductDetail.js';
import { Comparison } from './pages/Comparison.js';
import { Deals } from './pages/Deals.js';
import { Blog } from './pages/Blog.js';
import { Admin } from './pages/Admin.js';
import { subscribeToProducts } from './data/products.js';

function App() {
  const [currentPath, setCurrentPath] = useState(window.location.hash.slice(1) || '/');
  const [dataVersion, setDataVersion] = useState(0);

  useEffect(() => {
    // Listen for live database changes!
    const unsubscribe = subscribeToProducts((latestProducts) => {
      setDataVersion(Date.now());
    });
    const onHashChange = () => {
      setCurrentPath(window.location.hash.slice(1) || '/');
      window.scrollTo(0, 0);
    };
    window.addEventListener('hashchange', onHashChange);
    return () => {
      window.removeEventListener('hashchange', onHashChange);
      unsubscribe();
    };
  }, []);

  const navigate = (path) => {
    window.location.hash = path;
  };

  const renderCurrentPage = () => {
    if (currentPath === '/') return html`<${Home} navigate=${navigate} currentPath=${currentPath} />`;
    if (currentPath.startsWith('/products')) return html`<${ProductListing} key=${currentPath} navigate=${navigate} currentPath=${currentPath} />`;
    if (currentPath.startsWith('/product/')) return html`<${ProductDetail} navigate=${navigate} currentPath=${currentPath} />`;
    if (currentPath === '/comparison') return html`<${Comparison} navigate=${navigate} currentPath=${currentPath} />`;
    if (currentPath === '/deals') return html`<${Deals} navigate=${navigate} currentPath=${currentPath} />`;
    if (currentPath === '/blog') return html`<${Blog} navigate=${navigate} currentPath=${currentPath} />`;
    if (currentPath === '/admin') return html`<${Admin} navigate=${navigate} currentPath=${currentPath} />`;
    
    // 404
    return html`
      <div class="container text-center mt-12 mb-12" style="min-height: 50vh; display: flex; flex-direction: column; justify-content: center; align-items: center;">
        <h2 class="text-4xl text-primary font-bold">404 - Page Not Found</h2>
        <p class="text-xl text-muted mt-4">The page you're looking for doesn't exist or has been moved.</p>
        <button class="btn btn-primary mt-8" onClick=${() => navigate('/')}>Return to Homepage</button>
      </div>
    `;
  };

  return html`
    <div style="display: flex; flex-direction: column; min-height: 100vh;">
      <${Header} currentRoute=${currentPath} navigate=${navigate} />
      <div style="flex-grow: 1;">
        ${dataVersion === 0 ? html`
          <div class="loader"><div class="spinner"></div></div>
        ` : renderCurrentPage()}
      </div>
      <${Footer} />
      
      <!-- Secret Admin Floating Button -->
      <a href="#/admin" title="Admin Portal" class="admin-fab" style=${{ position: 'fixed', bottom: '2rem', right: '2rem', width: '50px', height: '50px', backgroundColor: 'var(--primary-color)', color: 'white', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: 'var(--shadow-lg)', zIndex: 100, opacity: 0.6, transition: 'var(--transition)' }} onMouseEnter=${(e) => e.currentTarget.style.opacity = 1} onMouseLeave=${(e) => e.currentTarget.style.opacity = 0.6}>
        <i class="fa-solid fa-user-shield"></i>
      </a>
    </div>
  `;
}

const root = createRoot(document.getElementById('app'));
root.render(html`<${App} />`);
