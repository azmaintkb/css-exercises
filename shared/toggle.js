/**
 * Shared toggle utility for CSS animation exercises.
 * Provides reusable class-toggling behavior used by:
 * - advanced-html-css/animation/02-pop-up
 * - advanced-html-css/animation/03-dropdown-menu
 *
 * Include this script before the exercise's script in the HTML.
 */

/**
 * Toggle a CSS class on one or more elements.
 * @param {string} className - The class to toggle
 * @param {...Element} elements - DOM elements to toggle the class on
 */
function toggleClass(className, ...elements) {
  elements.forEach(function (el) {
    el.classList.toggle(className);
  });
}

/**
 * Remove a CSS class from one or more elements.
 * @param {string} className - The class to remove
 * @param {...Element} elements - DOM elements to remove the class from
 */
function removeClass(className, ...elements) {
  elements.forEach(function (el) {
    el.classList.remove(className);
  });
}

/**
 * Set up a click-outside-to-close behavior.
 * @param {Element} container - The container to check against
 * @param {Function} closeCallback - Function to call when clicking outside
 */
function onClickOutside(container, closeCallback) {
  window.addEventListener("click", function (e) {
    if (!container.contains(e.target)) {
      closeCallback();
    }
  });
}
