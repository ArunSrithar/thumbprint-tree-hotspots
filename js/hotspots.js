/**
 * Hotspot Creation and Management
 *
 * @description Functions for creating and managing hotspot DOM elements
 * @author Development Team
 */

// ===== DYNAMIC HOTSPOT GENERATION =====
/**
 * Creates DOM elements for each hotspot from the hotspotsData array.
 * Dynamically generates positioned divs with data attributes for interactivity.
 *
 * @function createHotspots
 * @returns {void}
 *
 * @process
 * 1. Gets the hotspots container element
 * 2. Iterates through hotspotsData array
 * 3. Creates div element with proper classes and attributes
 * 4. Sets position styling from data
 * 5. Appends to container
 *
 * @dom_structure Created elements have:
 * - class="hotspot"
 * - id="hotspot-{id}"
 * - role="button" (for accessibility)
 * - tabindex="0" (for keyboard navigation)
 * - data-message and data-author attributes
 */
function createHotspots() {
  const container = document.getElementById("hotspots-container");

  if (!container) {
    console.error("Hotspots container not found!");
    return;
  }

  // Random heart color assignment from 3 variants
  const heartColors = ["heart-1", "heart-2", "heart-3"];
  const colorPool = hotspotsData.map(
    () => heartColors[Math.floor(Math.random() * heartColors.length)],
  );

  hotspotsData.forEach((hotspot, index) => {
    const hotspotElement = document.createElement("div");

    hotspotElement.className = `hotspot ${colorPool[index]}`;
    hotspotElement.id = `hotspot-${hotspot.id}`;
    hotspotElement.setAttribute("role", "button");
    hotspotElement.setAttribute("tabindex", "0");
    hotspotElement.setAttribute("aria-label", "Team member quote");
    hotspotElement.setAttribute("data-message", hotspot.message);
    hotspotElement.setAttribute("data-author", hotspot.author);

    // Apply position styles
    hotspotElement.style.top = hotspot.position.top;
    hotspotElement.style.left = hotspot.position.left;

    container.appendChild(hotspotElement);
  });
}
