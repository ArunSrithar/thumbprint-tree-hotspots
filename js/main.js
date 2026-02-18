/**
 * Main Application Initialization
 *
 * @description Main entry point for the interactive hotspot application
 * @author Development Team
 */

// ===== APPLICATION INITIALIZATION =====
/**
 * Main initialization function that sets up the entire application.
 * Called when DOM is fully loaded to ensure all elements are available.
 *
 * @function init
 * @returns {void}
 *
 * @process
 * 1. Generate hotspot elements from data
 * 2. Attach event listeners to generated elements
 * 3. Setup global event handlers
 * 4. Application is ready for user interaction
 */
function init() {
  try {
    // Create hotspots from data
    createHotspots();

    // Setup event listeners
    setupEventHandlers();

    // Setup global event handlers
    setupGlobalEventHandlers();

    console.log("Interactive Hotspot Map initialized successfully");
  } catch (error) {
    console.error("Error initializing application:", error);
  }
}

/**
 * DOM Content Loaded event handler.
 * Ensures the page is fully loaded before initializing interactive features.
 */
document.addEventListener("DOMContentLoaded", init);
