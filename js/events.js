/**
 * Event Handling System
 *
 * @description Event listeners for hotspot interactions and global handlers
 * @author Development Team
 */

// ===== EVENT HANDLER SETUP =====
/**
 * Attaches event listeners to all dynamically created hotspots.
 * Supports both mouse and keyboard interactions for accessibility.
 *
 * @function setupEventHandlers
 * @returns {void}
 *
 * @events_handled
 * - mouseenter: Show popover on hover
 * - mouseleave: Hide popover when leaving
 * - focus: Show popover on keyboard focus (Tab navigation)
 * - blur: Hide popover when losing focus
 * - click: Prevent default behavior (no page navigation)
 *
 * @accessibility Ensures keyboard users get the same experience
 */
function setupEventHandlers() {
  const hotspots = document.querySelectorAll(".hotspot");

  hotspots.forEach((hotspot) => {
    hotspot.addEventListener("mouseenter", () => {
      const message = hotspot.dataset.message;
      const author = hotspot.dataset.author;
      showPopover(hotspot, message, author);
    });

    hotspot.addEventListener("mouseleave", hidePopover);

    // Keyboard support
    hotspot.addEventListener("focus", () => {
      const message = hotspot.dataset.message;
      const author = hotspot.dataset.author;
      showPopover(hotspot, message, author);
    });

    hotspot.addEventListener("blur", hidePopover);

    hotspot.addEventListener("click", (e) => {
      e.preventDefault();
    });
  });
}

// ===== GLOBAL EVENT HANDLERS =====
/**
 * Sets up global event handlers that aren't specific to individual hotspots.
 * Includes popover interaction, window resize handling, and keyboard shortcuts.
 */
function setupGlobalEventHandlers() {
  if (!popover) {
    console.error("Popover element not found for global handlers!");
    return;
  }

  // ===== POPOVER INTERACTION HANDLERS =====
  /**
   * Popover hover handlers - Keep popover visible when user hovers over it.
   * This allows users to interact with the popover content if needed.
   */
  popover.addEventListener("mouseenter", () => {
    clearTimeout(popoverTimeout);
  });

  popover.addEventListener("mouseleave", hidePopover);

  // ===== WINDOW RESIZE HANDLER =====
  /**
   * Window resize handler - Repositions active popover on viewport changes.
   * Uses debouncing to prevent excessive recalculations during resize.
   *
   * @debounce_delay 100ms - Balances responsiveness with performance
   */
  let resizeTimeout;
  window.addEventListener("resize", () => {
    clearTimeout(resizeTimeout);
    resizeTimeout = setTimeout(() => {
      if (currentHotspot) {
        const message = currentHotspot.dataset.message;
        const author = currentHotspot.dataset.author;
        showPopover(currentHotspot, message, author);
      }
    }, 100);
  });

  // ===== KEYBOARD NAVIGATION HANDLER =====
  /**
   * Keyboard navigation handler - Supports Escape key to close popovers.
   * Provides accessible way to dismiss popovers without mouse.
   *
   * @key_bindings
   * - Escape: Close active popover and return focus to hotspot
   */
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && currentHotspot) {
      hidePopover();
      currentHotspot.blur();
    }
  });

  // For clicks relative to the entire viewport
  document.body.addEventListener("click", (event) => {
    const position = getClickPercentage(event);
    var message = `position: { top: "${position.top}%", left: "${position.left}%" },`;
    navigator.clipboard.writeText(message);
    console.log(message);
  });
}

function getClickPercentage(event, container = document.body) {
  const rect = container.getBoundingClientRect();
  const x = event.clientX - rect.left;
  const y = event.clientY - rect.top;

  const leftPercent = (x / rect.width) * 100;
  const topPercent = (y / rect.height) * 100;

  return {
    left: parseFloat(leftPercent.toFixed(2)),
    top: parseFloat(topPercent.toFixed(2)),
  };
}
