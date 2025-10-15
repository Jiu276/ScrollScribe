// Header Component
function createHeader() {
  // Detect if we're in a subdirectory (pages folder)
  const isInSubdir = window.location.pathname.includes('/pages/');
  const prefix = isInSubdir ? '../' : '';

  return `
    <header class="header">
      <nav class="nav-container">
        <a href="${prefix}index.html" class="logo">
          <div class="logo-icon">SS</div>
          ScrollScribe
        </a>
        <ul class="nav-menu" id="navMenu">
          <li><a href="${prefix}index.html" class="nav-link">Home</a></li>
          <li><a href="${prefix}pages/blog.html" class="nav-link">Blog</a></li>
          <li><a href="${prefix}pages/products.html" class="nav-link">Products</a></li>
          <li><a href="${prefix}pages/about.html" class="nav-link">About</a></li>
          <li><a href="${prefix}pages/contact.html" class="nav-link">Contact</a></li>
        </ul>
        <div class="mobile-toggle" id="mobileToggle">
          <span></span>
          <span></span>
          <span></span>
        </div>
      </nav>
    </header>
  `;
}

// Footer Component
function createFooter() {
  // Detect if we're in a subdirectory (pages folder)
  const isInSubdir = window.location.pathname.includes('/pages/');
  const prefix = isInSubdir ? '../' : '';

  return `
    <footer class="footer">
      <div class="footer-content">
        <div class="footer-section">
          <h3>ScrollScribe</h3>
          <p>Your source for insightful articles, product recommendations, and platform reviews. Stay informed and make better decisions.</p>
          <div class="social-links">
            <a href="https://facebook.com" target="_blank" class="social-icon" title="Facebook">
              <svg width="20" height="20" fill="currentColor" viewBox="0 0 24 24">
                <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
              </svg>
            </a>
            <a href="https://twitter.com" target="_blank" class="social-icon" title="Twitter">
              <svg width="20" height="20" fill="currentColor" viewBox="0 0 24 24">
                <path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z"/>
              </svg>
            </a>
            <a href="https://instagram.com" target="_blank" class="social-icon" title="Instagram">
              <svg width="20" height="20" fill="currentColor" viewBox="0 0 24 24">
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
                <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>
              </svg>
            </a>
            <a href="https://linkedin.com" target="_blank" class="social-icon" title="LinkedIn">
              <svg width="20" height="20" fill="currentColor" viewBox="0 0 24 24">
                <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/>
                <rect x="2" y="9" width="4" height="12"/>
                <circle cx="4" cy="4" r="2"/>
              </svg>
            </a>
            <a href="https://youtube.com" target="_blank" class="social-icon" title="YouTube">
              <svg width="20" height="20" fill="currentColor" viewBox="0 0 24 24">
                <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z"/>
                <polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02"/>
              </svg>
            </a>
          </div>
        </div>
        <div class="footer-section">
          <h3>Quick Links</h3>
          <p><a href="${prefix}index.html">Home</a></p>
          <p><a href="${prefix}pages/blog.html">Blog</a></p>
          <p><a href="${prefix}pages/products.html">Products</a></p>
          <p><a href="${prefix}pages/about.html">About Us</a></p>
          <p><a href="${prefix}pages/contact.html">Contact</a></p>
        </div>
        <div class="footer-section">
          <h3>Categories</h3>
          <p><a href="${prefix}pages/blog.html?category=Product Recommendations">Product Recommendations</a></p>
          <p><a href="${prefix}pages/blog.html?category=Platform Recommendations">Platform Recommendations</a></p>
          <p><a href="${prefix}pages/blog.html?category=Reviews">Reviews</a></p>
          <p><a href="${prefix}pages/blog.html?category=Guides">Guides</a></p>
        </div>
        <div class="footer-section">
          <h3>Newsletter</h3>
          <p>Subscribe to get the latest articles and product recommendations delivered to your inbox.</p>
          <div style="margin-top: 1rem;">
            <input type="email" placeholder="Your email" style="padding: 0.6rem; border-radius: 4px; border: none; width: 100%; margin-bottom: 0.5rem;">
            <button class="cta-button" style="width: 100%; padding: 0.6rem;">Subscribe</button>
          </div>
        </div>
      </div>
      <div class="footer-bottom">
        <p>&copy; 2025 ScrollScribe. All rights reserved. | Designed with passion for quality content.</p>
      </div>
    </footer>
  `;
}

// Back to Top Button Component
function createBackToTopButton() {
  return `
    <button class="back-to-top" id="backToTop" title="Back to top">
      <svg width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
        <polyline points="18 15 12 9 6 15"/>
      </svg>
    </button>
  `;
}

// Initialize components on page load
document.addEventListener('DOMContentLoaded', function() {
  // Insert header
  const headerPlaceholder = document.getElementById('header');
  if (headerPlaceholder) {
    headerPlaceholder.innerHTML = createHeader();
  }

  // Insert footer
  const footerPlaceholder = document.getElementById('footer');
  if (footerPlaceholder) {
    footerPlaceholder.innerHTML = createFooter();
  }

  // Insert back to top button
  const backToTopPlaceholder = document.getElementById('backToTop');
  if (!backToTopPlaceholder) {
    document.body.insertAdjacentHTML('beforeend', createBackToTopButton());
  }

  // Highlight active nav link
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  const navLinks = document.querySelectorAll('.nav-link');
  navLinks.forEach(link => {
    const linkPage = link.getAttribute('href').split('/').pop();
    if (linkPage === currentPage) {
      link.classList.add('active');
    }
  });

  // Mobile menu toggle
  const mobileToggle = document.getElementById('mobileToggle');
  const navMenu = document.getElementById('navMenu');

  if (mobileToggle && navMenu) {
    mobileToggle.addEventListener('click', function() {
      navMenu.classList.toggle('active');
    });

    // Close menu when clicking outside
    document.addEventListener('click', function(event) {
      if (!event.target.closest('.nav-container')) {
        navMenu.classList.remove('active');
      }
    });
  }

  // Back to top button functionality
  const backToTopBtn = document.querySelector('.back-to-top');

  if (backToTopBtn) {
    window.addEventListener('scroll', function() {
      if (window.pageYOffset > 300) {
        backToTopBtn.classList.add('show');
      } else {
        backToTopBtn.classList.remove('show');
      }
    });

    backToTopBtn.addEventListener('click', function() {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    });
  }

  // Smooth scroll for anchor links
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      const href = this.getAttribute('href');
      if (href !== '#' && document.querySelector(href)) {
        e.preventDefault();
        document.querySelector(href).scrollIntoView({
          behavior: 'smooth'
        });
      }
    });
  });

  // Add fade-in animation to elements on scroll
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  };

  const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('fade-in');
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  // Observe article cards and product cards
  document.querySelectorAll('.article-card, .product-card').forEach(card => {
    observer.observe(card);
  });
});
