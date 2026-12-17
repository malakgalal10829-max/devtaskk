document.addEventListener('DOMContentLoaded', () => {
  const categoryItems = document.querySelectorAll('.category-item');
  const productCards = document.querySelectorAll('.product-card');
  const priceRange = document.getElementById('priceRange');
  const priceValue = document.getElementById('priceValue');
  const showingText = document.getElementById('showingText');

  let selectedCategory = 'all';
  let maxPrice = parseInt(priceRange.value, 10);
  let rafId = null;

  function updateSliderTrack() {
    const min = parseInt(priceRange.min, 10);
    const max = parseInt(priceRange.max, 10);
    const percentage = ((maxPrice - min) / (max - min)) * 100;
    priceRange.style.background = `linear-gradient(to right, #111827 ${percentage}%, #e5e7eb ${percentage}%)`;
  }

  function applyFilters() {
    let visibleCount = 0;

    productCards.forEach((card) => {
      const productCategory = card.dataset.category;
      const productPrice = parseFloat(card.dataset.price);

      const matchesCategory =
        selectedCategory === 'all' || productCategory === selectedCategory;
      const matchesPrice = productPrice <= maxPrice;

      if (matchesCategory && matchesPrice) {
        card.classList.remove('hidden');
        visibleCount++;
      } else {
        card.classList.add('hidden');
      }
    });

    showingText.textContent = `Showing ${visibleCount} product${visibleCount !== 1 ? 's' : ''}`;
    rafId = null;
  }

  function scheduleFilterUpdate() {
    if (!rafId) {
      rafId = requestAnimationFrame(applyFilters);
    }
  }

  categoryItems.forEach((item) => {
    item.addEventListener('click', () => {
      selectedCategory = item.dataset.filter;
      scheduleFilterUpdate();
    });
  });

  priceRange.addEventListener('input', (e) => {
    maxPrice = parseInt(e.target.value, 10);
    priceValue.textContent = `$${maxPrice}`;
    updateSliderTrack();
    scheduleFilterUpdate();
  });

  updateSliderTrack();
  applyFilters();
});