/**
 * NEXORA Helper Utilities
 * Contains general helper functions.
 */

/**
 * Format numeric value to Indian Rupee (INR) currency representation.
 */
function formatCurrency(value) {
  const amount = typeof value === 'string' ? parseFloat(value.replace(/[^\d.]/g, '')) : value;
  if (isNaN(amount)) return '₹0';
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0
  }).format(amount);
}

/**
 * Show a sleek neon-themed floating toast notification.
 */
function showToast(message, type = 'success') {
  // Check if container exists, else create it
  let container = document.getElementById('toast-container');
  if (!container) {
    container = document.createElement('div');
    container.id = 'toast-container';
    container.style.position = 'fixed';
    container.style.bottom = '24px';
    container.style.right = '24px';
    container.style.zIndex = '9999';
    container.style.display = 'flex';
    container.style.flexDirection = 'column';
    container.style.gap = '8px';
    document.body.appendChild(container);
  }

  const toast = document.createElement('div');
  toast.className = `toast toast-${type}`;
  toast.style.background = 'rgba(31, 40, 51, 0.9)';
  toast.style.color = '#ffffff';
  toast.style.borderLeft = `4px solid ${type === 'success' ? '#00e676' : '#ff3d00'}`;
  toast.style.boxShadow = '0 4px 12px rgba(0, 0, 0, 0.3), inset 0 1px 0 rgba(255, 255, 255, 0.05)';
  toast.style.padding = '12px 20px';
  toast.style.borderRadius = '4px';
  toast.style.backdropFilter = 'blur(10px)';
  toast.style.fontFamily = "'Inter', sans-serif";
  toast.style.fontSize = '14px';
  toast.style.fontWeight = '500';
  toast.style.display = 'flex';
  toast.style.alignItems = 'center';
  toast.style.justifyContent = 'space-between';
  toast.style.minWidth = '250px';
  toast.style.transform = 'translateY(20px)';
  toast.style.opacity = '0';
  toast.style.transition = 'all 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275)';

  toast.innerHTML = `
    <span>${message}</span>
    <button style="background: none; border: none; color: rgba(255, 255, 255, 0.5); cursor: pointer; font-size: 16px; margin-left: 12px;" onclick="this.parentElement.remove()">×</button>
  `;

  container.appendChild(toast);

  // Trigger animation
  setTimeout(() => {
    toast.style.transform = 'translateY(0)';
    toast.style.opacity = '1';
  }, 10);

  // Auto-remove
  setTimeout(() => {
    toast.style.transform = 'translateY(-20px)';
    toast.style.opacity = '0';
    setTimeout(() => {
      toast.remove();
    }, 300);
  }, 3500);
}
