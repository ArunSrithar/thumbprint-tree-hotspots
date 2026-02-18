/**
 * Popover Management System
 *
 * @description Functions for managing popover display and positioning
 * @author Development Team
 */

// ===== POPOVER MANAGEMENT SYSTEM =====
/**
 * DOM element references for popover functionality.
 * These elements are reused for all hotspots to maintain performance.
 */
const popover = document.getElementById("quote-popover");
const messageElement = document.getElementById("popover-message");
const authorElement = document.getElementById("popover-author");

/**
 * Global variables for popover state management.
 * @type {number} popoverTimeout - Delay timer for hiding popover
 * @type {Element|null} currentHotspot - Currently active hotspot element
 */
let popoverTimeout;
let currentHotspot = null;

/**
 * Displays a popover with message and author information.
 * Handles intelligent positioning to avoid viewport edges.
 *
 * @function showPopover
 * @param {Element} hotspot - The hotspot element that triggered the popover
 * @param {string} message - The quote text to display
 * @param {string} author - The author name and title
 *
 * @positioning_logic
 * 1. Calculates optimal position above the hotspot
 * 2. Measures popover dimensions for edge detection
 * 3. Adjusts horizontal position if too close to screen edges
 * 4. Falls back to positioning below hotspot if no top space
 * 5. Uses setTimeout for smooth animation timing
 *
 * @accessibility Features smooth transitions and maintains focus
 */
function showPopover(hotspot, message, author) {
  if (!popover || !messageElement || !authorElement) {
    console.error("Popover elements not found!");
    return;
  }

  clearTimeout(popoverTimeout);

  messageElement.textContent = message;
  authorElement.textContent = `— ${author}`;

  // Position popover using viewport coordinates (popover is position: fixed)
  const rect = hotspot.getBoundingClientRect();
  const viewportWidth = window.innerWidth;

  let left = rect.left + rect.width / 2;
  let top = rect.top - 12; // Start above hotspot

  // Temporarily show popover to get its dimensions
  popover.style.visibility = "hidden";
  popover.classList.add("show");
  const popoverHeight = popover.offsetHeight;
  const popoverWidth = popover.offsetWidth;
  popover.classList.remove("show");
  popover.style.visibility = "visible";

  // Adjust top position based on actual height
  top = rect.top - popoverHeight - 12;

  // If popover would go off top of screen, position it below instead
  if (top < 10) {
    top = rect.bottom + 12;
  }

  // Adjust horizontal position if too close to edges
  const halfWidth = popoverWidth / 2;
  if (left - halfWidth < 10) {
    left = 10 + halfWidth;
  } else if (left + halfWidth > viewportWidth - 10) {
    left = viewportWidth - 10 - halfWidth;
  }

  popover.style.left = `${left}px`;
  popover.style.top = `${top}px`;

  // Use setTimeout to ensure positioning is applied before showing
  setTimeout(() => {
    popover.classList.add("show");
  }, 10);
  currentHotspot = hotspot;
}

/**
 * Hides the currently visible popover with a delay.
 * Uses timeout to allow users to hover between hotspot and popover.
 *
 * @function hidePopover
 * @returns {void}
 *
 * @delay 150ms - Prevents flickering during mouse movement
 */
function hidePopover() {
  if (!popover) return;

  popoverTimeout = setTimeout(() => {
    popover.classList.remove("show");
    currentHotspot = null;
  }, 150);
}
