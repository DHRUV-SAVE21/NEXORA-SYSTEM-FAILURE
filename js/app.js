/**
 * NEXORA Main Application Logic
 * Orchestrates event views, search/filtering, modals, and client-side actions.
 */

// Selected elements
const sidebar = document.getElementById('sidebar');
const menuToggle = document.getElementById('menu-toggle');
const navItems = document.querySelectorAll('.nav-item');
const sectionViews = document.querySelectorAll('.section-view');

const searchBar = document.getElementById('search-bar');
const filterCapsules = document.querySelectorAll('.filter-capsule');

const experiencesGrid = document.getElementById('experiences-grid');
const savedGrid = document.getElementById('saved-grid');
const savedEmptyState = document.getElementById('saved-empty-state');

const passesList = document.getElementById('passes-list');
const passesEmptyState = document.getElementById('passes-empty-state');

// Modal Elements
const detailsModal = document.getElementById('details-modal');
const modalCloseBtn = document.getElementById('modal-close-btn');
const modalImg = document.getElementById('modal-img');
const modalCategory = document.getElementById('modal-category');
const modalTitle = document.getElementById('modal-title');
const modalDate = document.getElementById('modal-date');
const modalLocation = document.getElementById('modal-location');
const modalDesc = document.getElementById('modal-desc');

const qtyDecrement = document.getElementById('qty-decrement');
const qtyIncrement = document.getElementById('qty-increment');
const qtyValueElement = document.getElementById('qty-value');
const modalTotalPriceElement = document.getElementById('modal-total-price');

const modalFavoriteBtn = document.getElementById('modal-favorite-btn');
const modalBookBtn = document.getElementById('modal-book-btn');

// App variables
let activeTab = 'discover';
let selectedCategory = 'All';
let currentExperience = null;

// Initialize app
document.addEventListener('DOMContentLoaded', () => {
  // Load local state
  loadStateFromLocalStorage();
  
  // Initialize navigation & listeners
  initNav();
  initSearchAndFilter();
  initModalListeners();
  
  // Initial render
  renderExperiences();
  renderSavedExperiences();
  renderBookedPasses();
});

/* ==========================================
   NAVIGATION AND LAYOUT
   ========================================== */

function initNav() {
  // Toggle sidebar on mobile
  menuToggle.addEventListener('click', (e) => {
    e.stopPropagation();
    sidebar.classList.toggle('mobile-active');
  });

  // Close mobile sidebar on clicking outside
  document.addEventListener('click', (e) => {
    if (sidebar.classList.contains('mobile-active') && !sidebar.contains(e.target)) {
      sidebar.classList.remove('mobile-active');
    }
  });

  // Tab switching click handlers
  navItems.forEach(item => {
    item.addEventListener('click', (e) => {
      e.preventDefault();
      const targetTab = item.dataset.tab;
      switchTab(targetTab);
      
      // Highlight nav item
      navItems.forEach(nav => nav.classList.remove('active'));
      item.classList.add('active');
      
      // Close sidebar drawer on mobile
      sidebar.classList.remove('mobile-active');
    });
  });
}

function switchTab(tabId) {
  activeTab = tabId;
  
  // Hide all sections, display the active one
  sectionViews.forEach(view => {
    view.classList.remove('active');
  });
  
  const activeView = document.getElementById(`${tabId}-view`);
  if (activeView) {
    activeView.classList.add('active');
  }

  // Update navbar state in case tab change was triggered programmatically
  navItems.forEach(nav => {
    if (nav.dataset.tab === tabId) {
      nav.classList.add('active');
    } else {
      nav.classList.remove('active');
    }
  });
  
  // Sync views when switching tabs
  if (tabId === 'saved') {
    renderSavedExperiences();
  } else if (tabId === 'passes') {
    renderBookedPasses();
  }
}

/* ==========================================
   SEARCH AND FILTER
   ========================================== */

function initSearchAndFilter() {
  // Search bar keypress listener
  searchBar.addEventListener('input', () => {
    renderExperiences();
  });

  // Category filter capsules
  filterCapsules.forEach(capsule => {
    capsule.addEventListener('click', () => {
      filterCapsules.forEach(cap => cap.classList.remove('active'));
      capsule.classList.add('active');
      selectedCategory = capsule.dataset.category;
      renderExperiences();
    });
  });

  // Hero section CTA hook
  const heroCtaBtn = document.getElementById('hero-cta-btn');
  if (heroCtaBtn) {
    heroCtaBtn.addEventListener('click', () => {
      const expId = parseInt(heroCtaBtn.dataset.id, 10);
      const experience = EXPERIENCES.find(exp => exp.id === expId);
      if (experience) {
        openDetailsModal(experience);
      }
    });
  }
}

/* ==========================================
   RENDERING METHODS
   ========================================== */

/**
 * Filter and render card list in Discover Grid
 */
function renderExperiences() {
  // Reset grid
  experiencesGrid.innerHTML = '';

  const query = searchBar.value.trim().toLowerCase();

  // Filter local experience list
  const filtered = EXPERIENCES.filter(exp => {
    // Check Category Match
    // INTENTIONAL EASY JS FILTER BUG (Bug 3): Case mismatch during category filtering comparison.
    // selectedCategory stores the dataset category in camelcase/capitalized format (e.g. "Technology" or "Music"),
    // but the code converts exp.category to lowercase before comparison.
    // This causes exp.category.toLowerCase() === selectedCategory to evaluate to false for all categories except "All".
    /*
    ERROR 3
    const matchesCategory = selectedCategory === 'All' || exp.category.toLowerCase() === selectedCategory;
    */
   const matchesCategory = selectedCategory === 'All' || exp.category.toLowerCase() === selectedCategory.toLowerCase();
    // Check Search Match
    const matchesSearch = exp.title.toLowerCase().includes(query) || 
                          exp.location.toLowerCase().includes(query) ||
                          exp.category.toLowerCase().includes(query);

    return matchesCategory && matchesSearch;
  });

  if (filtered.length === 0) {
    experiencesGrid.innerHTML = `
      <div style="grid-column: 1 / -1; text-align: center; padding: 40px; color: var(--text-muted);">
        No experiences matching current criteria.
      </div>
    `;
    return;
  }

  // Populate cards
  filtered.forEach(exp => {
    const isEventSaved = isSaved(exp.id);
    const card = document.createElement('div');
    card.className = 'experience-card';
    card.innerHTML = `
      <div class="card-image-wrapper">
        <img class="card-image" src="${exp.image}" alt="${exp.title}">
        <span class="card-category">${exp.category}</span>
        <button class="btn-save ${isEventSaved ? 'saved' : ''}" data-id="${exp.id}" title="Save Experience">
          <svg viewBox="0 0 24 24"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>
        </button>
      </div>
      <div class="card-content">
        <div class="card-meta">
          <div class="card-meta-item">
            <svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
            <span>${exp.date}</span>
          </div>
          <div class="card-meta-item">
            <svg viewBox="0 0 24 24"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
            <span>${exp.location}</span>
          </div>
        </div>
        <h4 class="card-title">${exp.title}</h4>
        <div class="card-bottom">
          <span class="card-price">${exp.price}</span>
          <button class="btn-card-action btn-detail-action" data-id="${exp.id}">Details</button>
        </div>
      </div>
    `;

    // Hook card action buttons
    card.querySelector('.btn-detail-action').addEventListener('click', () => {
      openDetailsModal(exp);
    });

    card.querySelector('.btn-save').addEventListener('click', (e) => {
      e.stopPropagation();
      toggleSaveExperience(exp.id);
      renderExperiences();
      showToast(isSaved(exp.id) ? "Saved to favorites" : "Removed from favorites");
    });

    experiencesGrid.appendChild(card);
  });
}

/**
 * Filter and render saved experiences grid
 */
function renderSavedExperiences() {
  savedGrid.innerHTML = '';
  
  const savedList = EXPERIENCES.filter(exp => isSaved(exp.id));

  if (savedList.length === 0) {
    savedEmptyState.style.display = 'flex';
    savedGrid.style.display = 'none';
  } else {
    savedEmptyState.style.display = 'none';
    savedGrid.style.display = 'grid';

    savedList.forEach(exp => {
      const card = document.createElement('div');
      card.className = 'experience-card';
      card.innerHTML = `
        <div class="card-image-wrapper">
          <img class="card-image" src="${exp.image}" alt="${exp.title}">
          <span class="card-category">${exp.category}</span>
          <button class="btn-save saved" data-id="${exp.id}" title="Remove Experience">
            <svg viewBox="0 0 24 24"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>
          </button>
        </div>
        <div class="card-content">
          <div class="card-meta">
            <div class="card-meta-item">
              <svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
              <span>${exp.date}</span>
            </div>
          </div>
          <h4 class="card-title">${exp.title}</h4>
          <div class="card-bottom">
            <span class="card-price">${exp.price}</span>
            <button class="btn-card-action btn-detail-action" data-id="${exp.id}">Details</button>
          </div>
        </div>
      `;

      card.querySelector('.btn-detail-action').addEventListener('click', () => {
        openDetailsModal(exp);
      });

      card.querySelector('.btn-save').addEventListener('click', (e) => {
        e.stopPropagation();
        toggleSaveExperience(exp.id);
        renderSavedExperiences();
        renderExperiences(); // keep discover tab in sync
        showToast("Removed from favorites");
      });

      savedGrid.appendChild(card);
    });
  }
}

/**
 * Filter and render booked passes list
 */
function renderBookedPasses() {
  passesList.innerHTML = '';

  if (state.bookedPasses.length === 0) {
    passesEmptyState.style.display = 'flex';
    passesList.style.display = 'none';
  } else {
    passesEmptyState.style.display = 'none';
    passesList.style.display = 'flex';

    state.bookedPasses.forEach(pass => {
      const exp = EXPERIENCES.find(item => item.id === pass.experienceId);
      if (!exp) return;

      const rawPrice = parseInt(exp.price.replace(/[^\d]/g, ''), 10);
      const totalAmount = formatCurrency(rawPrice * pass.quantity);

      const passCard = document.createElement('div');
      passCard.className = 'pass-card';
      passCard.innerHTML = `
        <div class="pass-info">
          <img class="pass-image" src="${exp.image}" alt="${exp.title}">
          <div class="pass-details">
            <h4 class="pass-title">${exp.title}</h4>
            <div class="pass-meta">
              <span>Date: ${exp.date}</span>
              <span>•</span>
              <span>Location: ${exp.location}</span>
              <span>•</span>
              <span>Booked on: ${pass.bookingDate}</span>
            </div>
          </div>
        </div>
        <div class="pass-pricing">
          <div class="pass-qty">${pass.quantity} ${pass.quantity === 1 ? 'Pass' : 'Passes'}</div>
          <div class="pass-total">${totalAmount}</div>
        </div>
        <button class="btn-cancel-pass" data-id="${exp.id}">Cancel Pass</button>
      `;

      // Cancel button action listener
      passCard.querySelector('.btn-cancel-pass').addEventListener('click', (e) => {
        const passIdStr = e.target.dataset.id; // string representation from dataset, e.g. "1"
        
        // Triggers the state update function in state.js
        cancelBooking(passIdStr);

        // UI OPTIMISTIC REMOVE: Removes card directly from DOM to pretend booking was cancelled successfully
        const parentCard = e.target.closest('.pass-card');
        if (parentCard) {
          parentCard.remove();
          showToast("Booking pass cancelled successfully");
          
          // Re-evaluate empty state display locally
          const remainingCards = passesList.querySelectorAll('.pass-card');
          if (remainingCards.length === 0) {
            passesEmptyState.style.display = 'flex';
            passesList.style.display = 'none';
          }
        }
      });

      passesList.appendChild(passCard);
    });
  }
}

/* ==========================================
   DETAILS MODAL HANDLERS
   ========================================== */

function initModalListeners() {
  // Modal Close Button
  modalCloseBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    closeDetailsModal();
  });

  // INTENTIONAL EASY HTML/JS BUG (Bug 1): Backdrop Bubbling Close
  // An event listener is added to detailsModal (backdrop wrapper).
  // However, there is no verification that e.target === e.currentTarget.
  // When a user clicks anywhere INSIDE the modal-content-box, the click bubbles up,
  // triggers this listener, and immediately calls closeDetailsModal().
  
  /*
  ERROR1
  detailsModal.addEventListener('click', () => {
    closeDetailsModal();
  });
  */

  detailsModal.addEventListener('click', (e) => {
  if (e.target === e.currentTarget) {
    closeDetailsModal();
  }
});

  // Stop propagation *only* if developer fixes it.
  // Intentionally omitting e.stopPropagation() inside modal content container.

  // Quantity controllers
  qtyDecrement.addEventListener('click', (e) => {
    e.stopPropagation(); // Stop bubbling to backdrop
    let qty = parseInt(qtyValueElement.textContent, 10);
    if (qty > 1) {
      qtyValueElement.textContent = qty - 1;
      updateModalTotalPrice();
    }
  });

  qtyIncrement.addEventListener('click', (e) => {
    e.stopPropagation(); // Stop bubbling to backdrop
    let qty = parseInt(qtyValueElement.textContent, 10);
    if (qty < 10) {
      qtyValueElement.textContent = qty + 1;
      updateModalTotalPrice();
    } else {
      showToast("Maximum of 10 passes allowed per booking", "error");
    }
  });

  // Modal actions
  modalFavoriteBtn.addEventListener('click', (e) => {
    e.stopPropagation(); // Stop bubbling to backdrop
    if (currentExperience) {
      toggleSaveExperience(currentExperience.id);
      updateModalFavoriteButtonText();
      renderExperiences();
      showToast(isSaved(currentExperience.id) ? "Saved to favorites" : "Removed from favorites");
    }
  });

  modalBookBtn.addEventListener('click', (e) => {
    e.stopPropagation(); // Stop bubbling to backdrop
    if (currentExperience) {
      const quantity = parseInt(qtyValueElement.textContent, 10);
      
      // Add booking to state and localStorage
      addBooking(currentExperience.id, quantity);
      
      closeDetailsModal();
      showToast(`Reserved ${quantity} entry ${quantity === 1 ? 'pass' : 'passes'}!`);
      
      // Update displays
      renderBookedPasses();
    }
  });
}

function openDetailsModal(experience) {
  currentExperience = experience;
  
  // Fill details
  modalImg.src = experience.image;
  modalImg.alt = experience.title;
  modalCategory.textContent = experience.category;
  modalTitle.textContent = experience.title;
  modalDate.textContent = experience.date;
  modalLocation.textContent = experience.location;
  modalDesc.textContent = experience.description;

  // Reset Quantity
  qtyValueElement.textContent = '1';
  
  // Initial total price calculation
  updateModalTotalPrice();
  
  // Set Favorite button label state
  updateModalFavoriteButtonText();

  // Show modal container
  detailsModal.classList.add('active');
  document.body.classList.add('overflow-hidden');
}

function closeDetailsModal() {
  detailsModal.classList.remove('active');
  document.body.classList.remove('overflow-hidden');
  currentExperience = null;
}

/**
 * Recalculates total price of pass based on count
 * Contains intentional Moderate JS Bug (Bug 4)
 */
function updateModalTotalPrice() {
  if (!currentExperience) return;

  const count = parseInt(qtyValueElement.textContent, 10);
  
  // INTENTIONAL MODERATE JS BUG (Bug 4): Ticket Total Price NaN calculation
  // currentExperience.price has currency character "₹" at beginning (e.g. "₹999").
  // JS's parseInt("₹999") evaluates to NaN.
  // Correct fix requires stripping non-digits: parseInt(price.replace(/[^\d]/g, ''), 10)
  /*
  ERROR 4
  const basePrice = parseInt(currentExperience.price);
  */
 const basePrice = parseInt(
  currentExperience.price.replace(/[^\d]/g, ''),
  10
);
  
  const total = basePrice * count;
  
  // Displays '₹NaN' on quantity increment/decrement action
  modalTotalPriceElement.textContent = `₹${total}`;
}

function updateModalFavoriteButtonText() {
  if (currentExperience && isSaved(currentExperience.id)) {
    modalFavoriteBtn.textContent = 'Remove Favorite';
  } else {
    modalFavoriteBtn.textContent = 'Save to Favorites';
  }
}
