// Mobile Menu Toggle
const mobileMenuBtn = document.getElementById('mobile-menu-btn');
const mobileMenu = document.getElementById('mobile-menu');

if (mobileMenuBtn && mobileMenu) {
  mobileMenuBtn.addEventListener('click', () => {
    mobileMenu.classList.toggle('hidden');
  });

  // Close mobile menu when clicking a link
  mobileMenu.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      mobileMenu.classList.add('hidden');
    });
  });
}

// Category Filter
const categoryRadios = document.querySelectorAll('input[name="category"]');
const productCards = document.querySelectorAll('.product-card');
const productCountEl = document.getElementById('product-count');

categoryRadios.forEach(radio => {
  radio.addEventListener('change', filterProducts);
});

function filterProducts() {
  const selectedCategory = document.querySelector('input[name="category"]:checked').value;
  let visibleCount = 0;

  productCards.forEach(card => {
    const cardCategory = card.dataset.category;
    
    if (selectedCategory === 'all' || cardCategory === selectedCategory) {
      card.style.display = '';
      visibleCount++;
    } else {
      card.style.display = 'none';
    }
  });

  productCountEl.textContent = visibleCount;
}

// Search Functionality
const searchInput = document.getElementById('search-input');

searchInput.addEventListener('input', (e) => {
  const searchTerm = e.target.value.toLowerCase();
  let visibleCount = 0;

  productCards.forEach(card => {
    const title = card.querySelector('h3').textContent.toLowerCase();
    const description = card.querySelector('p').textContent.toLowerCase();
    
    if (title.includes(searchTerm) || description.includes(searchTerm)) {
      card.style.display = '';
      visibleCount++;
    } else {
      card.style.display = 'none';
    }
  });

  productCountEl.textContent = visibleCount;
  
  // Reset category filter when searching
  if (searchTerm) {
    document.querySelector('input[name="category"][value="all"]').checked = true;
  }
});

// Sort Functionality
const sortSelect = document.getElementById('sort-select');

sortSelect.addEventListener('change', (e) => {
  const sortValue = e.target.value;
  const productsGrid = document.getElementById('products-grid');
  const cards = Array.from(productCards);
  
  cards.sort((a, b) => {
    switch(sortValue) {
      case 'price-low':
        return getPriceFromCard(a) - getPriceFromCard(b);
      case 'price-high':
        return getPriceFromCard(b) - getPriceFromCard(a);
      case 'popular':
        return getRatingCount(b) - getRatingCount(a);
      case 'newest':
      default:
        return 0; // Keep original order
    }
  });
  
  // Re-append sorted cards
  cards.forEach(card => productsGrid.appendChild(card));
});

function getPriceFromCard(card) {
  const priceText = card.querySelector('.gradient-text').textContent;
  return parseInt(priceText.replace(/[^0-9]/g, ''));
}

function getRatingCount(card) {
  const ratingText = card.querySelector('.text-yellow-500 + .ml-1').textContent;
  const match = ratingText.match(/\((\d+)\)/);
  return match ? parseInt(match[1]) : 0;
}

// Smooth Scrolling
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      target.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    }
  });
});
