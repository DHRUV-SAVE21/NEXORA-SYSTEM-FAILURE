/**
 * NEXORA State Management
 * Manages reactive state for favorites and pass bookings.
 */

const state = {
  savedExperiences: [], // Array of experience IDs (numbers)
  bookedPasses: []      // Array of booking objects: { experienceId (number), quantity (number), bookingDate (string) }
};

const STORAGE_KEYS = {
  SAVED: 'nexora_saved_events',
  BOOKED: 'nexora_booked_passes'
};

/**
 * Load state from localStorage on application start.
 */
function loadStateFromLocalStorage() {
  try {
    const saved = localStorage.getItem(STORAGE_KEYS.SAVED);
    const booked = localStorage.getItem(STORAGE_KEYS.BOOKED);
    
    state.savedExperiences = saved ? JSON.parse(saved) : [];
    state.bookedPasses = booked ? JSON.parse(booked) : [];
  } catch (err) {
    console.error("Error reading localStorage state:", err);
    state.savedExperiences = [];
    state.bookedPasses = [];
  }
}

/**
 * Save current state back to localStorage.
 */
function saveStateToLocalStorage() {
  try {
    localStorage.setItem(STORAGE_KEYS.SAVED, JSON.stringify(state.savedExperiences));
    localStorage.setItem(STORAGE_KEYS.BOOKED, JSON.stringify(state.bookedPasses));
  } catch (err) {
    console.error("Error writing localStorage state:", err);
  }
}

/**
 * Toggle favorite status of an experience.
 */
function toggleSaveExperience(id) {
  const numId = Number(id);
  const index = state.savedExperiences.indexOf(numId);
  if (index === -1) {
    state.savedExperiences.push(numId);
  } else {
    state.savedExperiences.splice(index, 1);
  }
  saveStateToLocalStorage();
}

/**
 * Check if an experience is saved.
 */
function isSaved(id) {
  return state.savedExperiences.includes(Number(id));
}

/**
 * Add a new pass booking or increment quantity if already booked.
 */
function addBooking(id, quantity) {
  const numId = Number(id);
  const qty = Number(quantity);
  
  const existing = state.bookedPasses.find(pass => pass.experienceId === numId);
  if (existing) {
    existing.quantity += qty;
  } else {
    state.bookedPasses.push({
      experienceId: numId,
      quantity: qty,
      bookingDate: new Date().toLocaleDateString('en-IN', {
        day: '2-digit',
        month: 'short',
        year: 'numeric'
      })
    });
  }
  saveStateToLocalStorage();
}

/**
 * Cancel a booked pass.
 * NOTE: Contains intentional Hard JS Bug (Bug 5) in JavaScript state/localStorage sync.
 */
/*
ERROR 5
function cancelBooking(experienceId) {
  // INTENTIONAL BUG: experienceId is passed as a string from dataset (e.g. "1"),
  // but pass.experienceId is a number (e.g. 1).
  // The strict inequality !== checks both value and type, so "1" !== 1 evaluates to true.
  // Thus, the filter keeps ALL passes and deletes none from the state array.
  state.bookedPasses = state.bookedPasses.filter(pass => pass.experienceId !== experienceId);
  
  // Saves the unchanged array back to localStorage
  saveStateToLocalStorage();
}
*/
function cancelBooking(experienceId) {
  const numId = Number(experienceId);

  state.bookedPasses = state.bookedPasses.filter(
    pass => pass.experienceId !== numId
  );

  saveStateToLocalStorage();
}
